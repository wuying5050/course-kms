const axios = require('axios');
const config = require('../config');
const NodeCache = require('node-cache');
const FileService = require('./file.service');

const aiCache = new NodeCache({ stdTTL: 86400 });

const MODE_PROMPTS = {
  summary: '请按照"总-分-总"的结构生成中文摘要：先用一段话总体概括核心内容；然后分点列出关键要点，每个要点用实心圆点"•"标记；最后用一段话总结归纳。整体不超过300字',
  keypoints: '请提取5-8个关键要点，每个要点用实心圆点"•"标记，并用一句话概括',
  outline: '请生成层级大纲结构，使用Markdown标题格式(# ## ###)',
  quiz: '请根据文档内容生成测试题。每道题的答案必须以【答案】开头标记。格式要求：选择题列出A/B/C/D选项后用【答案】标明正确选项；简答题用【答案】给出参考答案要点；判断题用【答案】标明对错并给出解析；填空题用【答案】给出参考答案。每道题之间用空行分隔'
};

class AIService {
  async callAI(prompt, content) {
    if (!config.ai.apiKey || config.ai.apiKey.startsWith('sk-your-')) {
      throw this.createError('AI_CONFIG_MISSING', '请先配置AI API Key (在server/.env中设置DEEPSEEK_API_KEY)', 500);
    }

    const startTime = Date.now();

    try {
      const response = await axios.post(
        `${config.ai.baseUrl}/chat/completions`,
        {
          model: config.ai.model,
          messages: [
            {
              role: 'system',
              content: '你是一个专业的学术文档助手。请根据用户提供的文档内容进行分析。回答要准确、简洁、有条理。'
            },
            {
              role: 'user',
              content: `${prompt}\n\n文档内容：\n${content}`
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${config.ai.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 60000
        }
      );

      const processingTime = ((Date.now() - startTime) / 1000).toFixed(1) + 's';

      if (response.data?.choices?.[0]?.message?.content) {
        return {
          text: response.data.choices[0].message.content,
          meta: {
            model: config.ai.model,
            processingTime,
            tokensUsed: response.data.usage?.total_tokens || 0
          }
        };
      }

      throw this.createError('AI_RESPONSE_ERROR', 'AI返回数据格式异常', 502);
    } catch (error) {
      if (error.code === 'ECONNABORTED') {
        throw this.createError('AI_TIMEOUT', 'AI服务请求超时，请稍后重试', 504);
      }
      if (error.response?.status === 429) {
        throw this.createError('AI_QUOTA_EXCEEDED', 'API调用次数已达上限，请稍后重试', 429);
      }
      if (error.response?.status === 401) {
        throw this.createError('AI_AUTH_ERROR', 'API Key无效，请检查配置', 401);
      }
      if (error.statusCode) throw error;
      throw this.createError('AI_SERVICE_ERROR', `AI服务异常: ${error.message}`, 502);
    }
  }

  async summarize(fileId, mode = 'summary', language = 'zh') {
    const cacheKey = `summarize_${fileId}_${mode}_${language}`;
    const cached = aiCache.get(cacheKey);
    if (cached) return { ...cached, meta: { ...cached.meta, cached: true } };

    const file = await FileService.getById(fileId);
    const content = await FileService.extractText(file.path, file.mimetype);

    if (!content || content.trim().length === 0) {
      throw this.createError('EMPTY_CONTENT', '文件内容为空，无法总结', 400);
    }

    const truncatedContent = content.substring(0, 30000);
    const modePrompt = MODE_PROMPTS[mode] || MODE_PROMPTS.summary;
    const langPrompt = language === 'en' ? 'Please respond in English.' : '请用中文回答。';
    const prompt = `${modePrompt}\n${langPrompt}`;

    const result = await this.callAI(prompt, truncatedContent);

    const response = {
      result: result.text,
      meta: {
        ...result.meta,
        fileType: file.mimetype,
        fileSize: file.size,
        contentLength: content.length,
        cached: false
      }
    };

    aiCache.set(cacheKey, response);
    return response;
  }

  async summarizeText(text, mode = 'summary', language = 'zh', customPrompt = null) {
    if (!text || text.trim().length === 0) {
      throw this.createError('EMPTY_TEXT', '内容为空，无法总结', 400);
    }

    const cacheKey = `summarize_text_${Buffer.from(text).toString('base64').substring(0, 32)}_${mode}_${language}${customPrompt ? '_custom' : ''}`;
    const cached = aiCache.get(cacheKey);
    if (cached) return { ...cached, meta: { ...cached.meta, cached: true } };

    const truncatedText = text.substring(0, 30000);
    const modePrompt = customPrompt || MODE_PROMPTS[mode] || MODE_PROMPTS.summary;
    const langPrompt = language === 'en' ? 'Please respond in English.' : '请用中文回答。';
    const prompt = `${modePrompt}\n${langPrompt}`;

    const result = await this.callAI(prompt, truncatedText);

    const response = {
      result: result.text,
      meta: {
        ...result.meta,
        contentLength: text.length,
        cached: false
      }
    };

    aiCache.set(cacheKey, response);
    return response;
  }

  async translate(text, sourceLang = 'auto', targetLang = 'zh', keepTerms = true) {
    const cacheKey = `translate_${Buffer.from(text).toString('base64').substring(0, 32)}_${sourceLang}_${targetLang}`;
    const cached = aiCache.get(cacheKey);
    if (cached) return { ...cached, meta: { ...cached.meta, cached: true } };

    if (!text || text.trim().length === 0) {
      throw this.createError('EMPTY_TEXT', '翻译内容为空', 400);
    }

    const truncatedText = text.substring(0, 20000);
    const keepTermsInstruction = keepTerms
      ? '注意：对于学术术语、专有名词、公式等，请保留原文并在括号中给出翻译。'
      : '';

    const langMap = { zh: '中文', en: '英文', ja: '日文', ko: '韩文', fr: '法文', de: '德文' };
    const targetLangName = langMap[targetLang] || targetLang;

    const prompt = `请将以下内容翻译为${targetLangName}。${keepTermsInstruction}\n请直接输出翻译结果，不要额外解释。`;

    const result = await this.callAI(prompt, truncatedText);

    const response = {
      translatedText: result.text,
      meta: {
        ...result.meta,
        sourceLength: text.length,
        cached: false
      }
    };

    aiCache.set(cacheKey, response);
    return response;
  }

  async ocr(fileId) {
    const file = await FileService.getById(fileId);
    if (!file.mimetype.startsWith('image/')) {
      throw this.createError('INVALID_FILE_TYPE', 'OCR仅支持图片文件', 400);
    }

    const prompt = '请识别并提取图片中的所有文字内容。保持原文格式，如果有多种语言请分别标注。';
    const result = await this.callAI(prompt, '[用户上传了一张图片，请识别其中的文字]');

    return {
      text: result.text,
      meta: result.meta
    };
  }

  async fetchUrl(url) {
    try {
      const response = await axios.get(url, {
        timeout: 15000,
        headers: { 'User-Agent': 'Mozilla/5.0 CourseKMS/1.0' }
      });

      const html = response.data;
      const text = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 30000);

      if (!text || text.length < 50) {
        throw this.createError('URL_EMPTY_CONTENT', '网页内容为空或过少', 400);
      }

      const prompt = '请对以下网页内容进行分析，生成摘要和关键要点。';
      const result = await this.callAI(prompt, text);

      return {
        summary: result.text,
        meta: {
          ...result.meta,
          url,
          contentLength: text.length
        }
      };
    } catch (error) {
      if (error.statusCode) throw error;
      throw this.createError('URL_FETCH_ERROR', `无法获取网页内容: ${error.message}`, 400);
    }
  }

  async generateAnki(fileId, cardCount = 10) {
    const file = await FileService.getById(fileId);
    const content = await FileService.extractText(file.path, file.mimetype);

    if (!content || content.trim().length === 0) {
      throw this.createError('EMPTY_CONTENT', '文件内容为空', 400);
    }

    const truncatedContent = content.substring(0, 30000);
    const prompt = `请根据以下文档内容，生成${cardCount}个Anki闪卡。每张卡片包含正面(问题)和背面(答案)。
请以JSON数组格式输出，格式为: [{"front": "问题", "back": "答案"}, ...]
只输出JSON，不要其他内容。`;

    const result = await this.callAI(prompt, truncatedContent);

    try {
      let cards;
      const jsonMatch = result.text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        cards = JSON.parse(jsonMatch[0]);
      } else {
        cards = [{ front: '生成结果', back: result.text }];
      }
      return {
        cards,
        meta: result.meta
      };
    } catch (e) {
      return {
        cards: [{ front: '生成结果', back: result.text }],
        meta: result.meta
      };
    }
  }

  createError(code, message, statusCode) {
    const err = new Error(message);
    err.code = code;
    err.statusCode = statusCode;
    return err;
  }
}

module.exports = new AIService();
