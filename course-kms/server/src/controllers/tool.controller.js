const AIService = require('../services/ai.service');
const FileService = require('../services/file.service');
const { success, error } = require('../utils/apiResponse');

class ToolController {
  async summarize(req, res, next) {
    try {
      const { fileId, mode = 'summary', language = 'zh' } = req.body;
      if (!fileId) {
        return error(res, 'MISSING_FILE_ID', '请提供文件ID', 400);
      }
      const result = await AIService.summarize(fileId, mode, language);
      return success(res, result, '总结完成');
    } catch (err) {
      next(err);
    }
  }

  async summarizeText(req, res, next) {
    try {
      const { text, mode = 'summary', language = 'zh', customPrompt = null } = req.body;
      if (!text) {
        return error(res, 'MISSING_TEXT', '请提供文本内容', 400);
      }
      const result = await AIService.summarizeText(text, mode, language, customPrompt);
      return success(res, result, '总结完成');
    } catch (err) {
      next(err);
    }
  }

  async translate(req, res, next) {
    try {
      const { text, sourceLang = 'auto', targetLang = 'zh', keepTerms = true } = req.body;
      if (!text) {
        return error(res, 'MISSING_TEXT', '请提供翻译内容', 400);
      }
      const result = await AIService.translate(text, sourceLang, targetLang, keepTerms);
      return success(res, result, '翻译完成');
    } catch (err) {
      next(err);
    }
  }

  async ocr(req, res, next) {
    try {
      if (!req.file) {
        return error(res, 'NO_FILE', '请上传图片', 400);
      }
      const fileRecord = await FileService.upload(req.file, 'tool-file');
      const result = await AIService.ocr(fileRecord._id);
      return success(res, result, 'OCR识别完成');
    } catch (err) {
      next(err);
    }
  }

  async fetchUrl(req, res, next) {
    try {
      const { url } = req.body;
      if (!url) {
        return error(res, 'MISSING_URL', '请提供URL地址', 400);
      }
      const result = await AIService.fetchUrl(url);
      return success(res, result, 'URL分析完成');
    } catch (err) {
      next(err);
    }
  }

  async generateAnki(req, res, next) {
    try {
      const { fileId, cardCount = 10 } = req.body;
      if (!fileId) {
        return error(res, 'MISSING_FILE_ID', '请提供文件ID', 400);
      }
      const result = await AIService.generateAnki(fileId, cardCount);
      return success(res, result, 'Anki卡片生成完成');
    } catch (err) {
      next(err);
    }
  }

  async transcribe(req, res, next) {
    try {
      if (!req.file) {
        return error(res, 'NO_FILE', '请上传音频文件', 400);
      }
      const fileRecord = await FileService.upload(req.file, 'tool-file');
      const prompt = '请将以下音频内容转写为文字。如果音频中有多个说话者，请标注说话者。';
      const result = await AIService.callAI(prompt, '[用户上传了一段音频，请转写为文字]');
      return success(res, {
        text: result.text,
        meta: { ...result.meta, fileId: fileRecord._id }
      }, '转录完成');
    } catch (err) {
      next(err);
    }
  }

  async videoExtract(req, res, next) {
    try {
      const { url, fileId, extractMode = 'summary' } = req.body;
      if (!url && !fileId) {
        return error(res, 'MISSING_INPUT', '请提供视频链接或上传文件', 400);
      }

      let content = '';
      if (url) {
        const urlResult = await AIService.fetchUrl(url);
        content = urlResult.summary;
      }

      const prompt = extractMode === 'keyframes'
        ? '请提取视频的关键帧描述和要点。'
        : '请对视频内容进行总结，提取关键要点。';

      const result = await AIService.callAI(prompt, content || url || '');
      return success(res, { result: result.text, meta: result.meta }, '视频提炼完成');
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ToolController();
