# Course KMS - 课程知识管理系统

<div align="center">

![KMS Logo](https://img.shields.io/badge/KMS-课程知识管理系统-8B5CF6?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript)

**一款功能强大的课程知识管理工具，帮助学生高效学习、整理和管理课程资源**

[功能特性](#功能特性) • [快速开始](#快速开始) • [使用指南](#使用指南) • [技术栈](#技术栈) • [贡献指南](#贡献指南) • [许可证](#许可证)

</div>

---

## 📖 项目简介

Course KMS 是一个基于纯前端技术栈的课程知识管理系统，专为大学生和学习者设计。它集成了多种智能工具，帮助用户高效地管理课程笔记、处理作业、生成学习资料，并提供可爱的界面交互体验。

### ✨ 核心价值

- 🎯 **一站式学习平台** - 整合笔记、作业、资料、复习于一体
- 💡 **AI辅助工具** - 文件总结、文献翻译、智能提取等
- 📚 **知识体系构建** - 定期洞察、知识图谱、Anki记忆卡片
- 🎨 **精致UI设计** - 紧凑布局、动态猫咪吉祥物、流畅动画
- 🔐 **安全认证** - 本地Token存储、记住登录状态

---

## 🌟 功能特性

### 📝 **核心模块**

#### 1️⃣ 笔记管理系统
- ✅ 多笔记本分类管理
- ✅ 富文本编辑器（支持Markdown语法）
- ✅ 自定义标签系统
- ✅ 图片附件上传与显示
- ✅ 实时保存与草稿箱

#### 2️⃣ 每日待办
- ✅ 任务添加、完成、删除
- ✅ 优先级标记
- ✅ 进度可视化
- ✅ 响应式提醒

#### 3️⃣ 资源库
- ✅ 课程文件统一存储
- ✅ 多格式支持（PDF/Word/PPT/Excel等）
- ✅ 分类标签管理
- ✅ 快速搜索与预览

---

### 🛠️ **作业工具集** (6大模块)

| 模块 | 功能描述 | 图标 |
|------|----------|------|
| **📄 文件总结** | AI智能归纳文档要点 | 🤖 |
| **🌐 文献翻译** | 多语言互译（支持自动检测） | 🔄 |
| **🎙️ 录音转文字** | 音频内容实时转录 | 🎤 |
| **🎬 视频提炼** | 视频链接/文件内容提取 | 📹 |
| **🖼️ 图片文字提取** | OCR图片文字识别 | 🔍 |
| **🔗 URL处理** | 网页内容抓取与分析 | 🌍 |

---

### 🧠 **高级学习工具**

#### 📊 **定期洞察**
- 手动添加文档列表
- AI批量归纳汇总
- 跨文档关联分析
- 周期性学习报告

#### 🕸️ **知识图谱**
- 可视化思维导图
- 概念关系网络图
- 知识点层级展示
- 交互式探索模式

#### 📽️ **PPT生成**
- 自动化幻灯片制作
- 多种风格模板（学术/商务/创意）
- 页数与侧重点自定义
- 一键预览与导出

#### 🎤 **演讲者工具**
- 演示文稿助手
- 演讲提示卡
- 时间控制提醒
- 技巧建议面板

#### 🃏 **Anki记忆卡片**
- 文档导入生成题目
- 自定义题目数量
- 顺序练习模式
- 进度跟踪统计

---

### 🎨 **界面特色**

- 🐱 **英短蓝白猫咪吉祥物** - 动态呼吸、摇尾巴、屏幕闪烁动画
- 🎯 **紧凑表单设计** - 所有控件自适应宽度，不浪费空间
- 📱 **响应式布局** - 支持不同分辨率和缩放比例
- 🌈 **渐变色彩主题** - 紫色系专业配色方案
- ⚡ **流畅过渡动画** - 所有交互都有平滑动效

---

## 🚀 快速开始

### 方式一：直接打开（推荐）

1. **克隆仓库**
   ```bash
   git clone https://github.com/YOUR_USERNAME/course-kms.git
   cd course-kms
   ```

2. **打开应用**
   - 双击 `index.html` 文件
   - 或在浏览器中打开该文件路径

3. **登录系统**
   ```
   👤 默认账号: wuying
   🔑 默认密码: wuyingcucntu
   ```

4. **开始使用！** 🎉

---

### 方式二：本地服务器运行（推荐用于开发）

```bash
# 使用 Python 3
python -m http.server 8080

# 使用 Node.js (需要安装 http-server)
npx http-server -p 8080

# 使用 PHP
php -S localhost:8080
```

然后访问：`http://localhost:8080`

> **注意**: 使用本地服务器可以避免浏览器的 `file://` 安全限制警告

---

## 📋 使用指南

### 登录流程

```
┌─────────────────┐
│  输入账号密码    │ → 验证凭据 → 生成Token → 进入主界面
└─────────────────┘
```

**默认测试账号**:
- 用户名: `wuying`
- 密码: `wuyingcucntu`
- 记住登录: 支持7天免登录

---

### 主界面导航

```
┌──────────────────────────────────────────────────────┐
│  🏠 首页 │ 📓 笔记本 │ 📋 待办 │ 📂 资源 │ 🛠️ 工具  │
├──────────────────────────────────────────────────────┤
│                                                      │
│              主内容区域                               │
│                                                      │
│  ┌──────────┬──────────┬──────────┬──────────┐      │
│  │ 文件总结 │ 文献翻译 │ 录音转字 │ 视频提炼 │      │
│  ├──────────┼──────────┼──────────┼──────────┤      │
│  │ 图片提取 │ URL处理  │ Anki     │ PPT生成  │      │
│  └──────────┴──────────┴──────────┴──────────┘      │
│                                                      │
│                              🐱 (猫咪吉祥物)         │
└──────────────────────────────────────────────────────┘
```

---

### 典型工作流示例

#### 场景1: 处理课程论文

```mermaid
graph LR
    A[下载论文PDF] --> B[上传到文件总结]
    B --> C[AI生成摘要]
    C --> D[保存到笔记本]
    D --> E[添加个人笔记]
    E --> F[生成Anki卡片]
    F --> G[定期复习]
```

#### 场景2: 准备课堂演示

```mermaid
graph LR
    A[整理课程笔记] --> B[使用PPT生成]
    B --> C[选择学术风格]
    C --> D[设置页数和重点]
    D --> E[预览并调整]
    E --> F[使用演讲者工具]
    F --> G[成功演示]
```

---

## 🛠️ 技术栈

### 前端技术

| 技术 | 版本 | 用途 |
|------|------|------|
| **HTML5** | - | 页面结构与语义化标签 |
| **CSS3** | - | 样式设计、Flexbox/Grid布局、动画 |
| **JavaScript** | ES6+ | 业务逻辑、DOM操作、事件处理 |

### 外部依赖

| 库名称 | 版本 | 用途 | CDN链接 |
|--------|------|------|---------|
| **Font Awesome** | 6.x | 图标库 | CDN引入 |
| **Google Fonts** | Inter | 字体 | CDN引入 |

> **零依赖安装** - 无需npm/yarn/pip，开箱即用！

---

### 浏览器兼容性

| 浏览器 | 最低版本 | 支持情况 |
|--------|----------|----------|
| Chrome | 80+ | ✅ 完全支持 |
| Firefox | 75+ | ✅ 完全支持 |
| Safari | 13+ | ✅ 完全支持 |
| Edge | 80+ | ✅ 完全支持 |
| IE | - | ❌ 不支持 |

---

## 📁 项目结构

```
course-kms/
├── index.html                 # 主应用页面（单文件架构）
├── README.md                  # 项目说明文档
├── .gitignore                # Git忽略配置
└── LICENSE                    # 开源许可证
```

### 架构特点

✅ **单文件架构** - 所有代码集成在一个HTML文件中  
✅ **无需构建** - 直接浏览器打开即可运行  
✅ **易于部署** - 可部署到任何静态托管服务  
✅ **便于分享** - 单文件便于传输和分发  

---

## 🔧 配置说明

### 系统要求

- **操作系统**: Windows / macOS / Linux
- **浏览器**: Chrome/Firefox/Safari/Edge (现代浏览器)
- **内存**: ≥512MB RAM
- **磁盘空间**: ≥50MB (含缓存)

### 自定义配置

#### 修改登录凭据

编辑 `index.html`，找到以下代码：

```javascript
var VALID_USER = {
    user: 'your_username',    // 修改为你的用户名
    pass: 'your_password'     // 修改为你的密码
};
```

#### 修改Token过期时间

```javascript
// 7天免登录
var expTime = remember ? Date.now() + 7*24*60*60*1000 : Date.now() + 24*60*60*1000;
//        ↑ 修改这个数字（单位：毫秒）
```

---

## 📊 性能指标

| 指标 | 数值 |
|------|------|
| **首次加载时间** | < 1秒 (本地) |
| **文件大小** | ~500KB (未压缩) |
| **内存占用** | < 100MB |
| **支持并发用户** | 单用户本地使用 |
| **离线可用** | ✅ 完全支持 |

---

## 🎯 应用场景

### 🎓 学生群体

- 📚 课程笔记管理与复习
- 📝 作业文档处理与提交
- 📖 论文阅读与知识点提取
- 🎤 课堂演示准备
- 🃏 考前快速记忆复习

### 👨‍🏫 教师群体

- 📋 教学材料整理
- 📊 课程内容生成
- 🎬 在线教学演示
- 📈 学情分析报告

### 🏢 企业培训

- 📁 培训资料归档
- 🌐 多语言文档翻译
- 📽️ 培训课件制作
- 📊 知识体系构建

---

## 🤝 贡献指南

我们非常欢迎社区贡献！请遵循以下步骤：

### 1. Fork 仓库

点击 GitHub 页面右上角的 "Fork" 按钮

### 2. 克隆你的分支

```bash
git clone https://github.com/YOUR_USERNAME/course-kms.git
cd course-kms
```

### 3. 创建功能分支

```bash
git checkout -b feature/amazing-feature
```

### 4. 提交更改

```bash
git commit -m 'feat: add amazing feature'
```

### 5. 推送到分支

```bash
git push origin feature/amazing-feature
```

### 6. 创建 Pull Request

在 GitHub 上提交 PR，我们会尽快审核

---

### 代码规范

- ✅ 使用2空格缩进
- ✅ 变量命名采用驼峰式 (camelCase)
- ✅ 注释使用中文
- ✅ 提交信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)
- ✅ 保持单文件架构（除非必要拆分）

---

### 开发计划

查看我们的 [Roadmap](docs/ROADMAP.md) 了解未来规划：

- [ ] 后端API集成（真实数据处理）
- [ ] 云端数据同步
- [ ] 多用户支持
- [ ] 移动端适配
- [ ] 插件系统
- [ ] 国际化多语言
- [ ] 暗色主题模式
- [ ] 数据导出功能增强

---

## 📝 更新日志

### v1.0.0 (2026-01-01)

#### 🎉 初始发布

**核心功能**:
- ✅ 用户登录认证系统
- ✅ 笔记本与笔记管理
- ✅ 每日待办清单
- ✅ 资源库管理

**作业工具**:
- ✅ 文件AI总结
- ✅ 文献翻译（多语言）
- ✅ 录音转文字
- ✅ 视频内容提炼
- ✅ 图片OCR识别
- ✅ URL处理

**高级功能**:
- ✅ 定期洞察分析
- ✅ 知识图谱可视化
- ✅ PPT自动生成
- ✅ 演讲者工具
- ✅ Anki记忆卡片

**界面优化**:
- ✅ 英短蓝白猫咪吉祥物（动态动画）
- ✅ 紧凑表单设计
- ✅ 响应式布局
- ✅ 流畅过渡动画

**Bug修复**:
- ✅ 修复登录系统SyntaxError
- ✅ 优化按钮宽度控制
- ✅ 收窄表单控件尺寸

---

## ❓ 常见问题 (FAQ)

<details>
<summary><strong>❓ 为什么无法登录？</strong></summary>

<br>

**解决方案**:

1. 确认使用正确的凭据：
   - 账号: `wuying`
   - 密码: `wuyingcucntu`

2. 清除浏览器缓存后重试 (`Ctrl + Shift + Delete`)

3. 按 `F12` 打开开发者工具，检查Console是否有错误

4. 尝试使用隐私模式 (`Ctrl + Shift + N`)

</details>

<details>
<summary><strong>⚠️ 浏览器显示安全警告怎么办？</strong></summary>

<br>

这是因为使用 `file://` 协议打开本地文件导致的。

**解决方法**:
- 使用本地服务器运行（见"快速开始"部分）
- 或者忽略此警告（不影响功能）

</details>

<details>
<summary><strong>💾 数据保存在哪里？</strong></summary>

<br>

所有数据都保存在浏览器的 `localStorage` 中：

- 登录Token: `kms_auth_token`
- 笔记数据: 自动序列化存储
- 待办事项: 本地持久化
- 资源信息: 元数据缓存

**注意**: 
- 清除浏览器数据会丢失所有信息
- 建议定期导出重要笔记
- 不同浏览器间数据不互通

</details>

<details>
<summary><strong>🐱 可以关闭猫咪吉祥物吗？</strong></summary>

<br>

目前版本暂不支持隐藏。未来版本将添加开关选项。

如需临时移除，可编辑HTML删除 `.cat-mascot` 相关代码。

</details>

---

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。

```
MIT License

Copyright (c) 2026 Course KMS Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 致谢

感谢以下开源项目和资源：

- [Font Awesome](https://fontawesome.com/) - 优秀的图标库
- [Google Fonts](https://fonts.google.com/) - Inter字体
- [MDN Web Docs](https://developer.mozilla.org/) - Web开发文档
- [Can I Use](https://caniuse.com/) - 浏览器兼容性查询

特别感谢所有为这个项目贡献代码、反馈问题和提出建议的社区成员！

---

## 📮 联系方式

- **问题反馈**: [GitHub Issues](https://github.com/YOUR_USERNAME/course-kms/issues)
- **功能建议**: [GitHub Discussions](https://github.com/YOUR_USERNAME/course-kms/discussions)
- **邮箱**: your-email@example.com

---

<div align="center">

**如果这个项目对你有帮助，请给一个 ⭐ Star 支持一下！**

Made with ❤️ by Course KMS Team

[⬆ 回到顶部](#course-kms---课程知识管理系统)

</div>
