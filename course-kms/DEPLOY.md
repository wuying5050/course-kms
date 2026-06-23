# Course KMS - 项目部署指南

## 📋 快速启动清单

### ✅ 已完成的项目文件

```
course-kms/
├── README.md          ✅ 已创建 (完整的中文项目说明)
├── .gitignore         ✅ 已创建 (Git忽略配置)
└── LICENSE            ✅ 已创建 (MIT开源许可证)
└── index.html         ⏳ 需要复制 (主应用文件)
```

---

## 🚀 步骤1: 复制主应用文件

### 方法A: 手动复制（推荐）

1. **打开文件管理器**
   ```
   导航到: D:\TraeTeam\test0420\
   ```

2. **找到源文件**
   ```
   course-helper-demo.html
   ```

3. **复制到项目目录**
   ```
   目标: D:\TraeTeam\test0420\course-kms\
   
   操作: 复制 → 粘贴
   ```

4. **重命名文件**
   ```
   从: course-helper-demo.html
   改为: index.html
   ```

### 方法B: 命令行复制

打开 **CMD** 或 **PowerShell**，执行：

```bash
# 进入目录
cd D:\TraeTeam\test0420

# 复制文件
copy course-helper-demo.html course-kms\index.html

# 验证
dir course-kms
```

---

## 🚀 步骤2: 初始化 Git 仓库

```bash
# 进入项目目录
cd D:\TraeTeam\test0420\course-kms

# 初始化Git仓库
git init

# 查看状态（应该看到4个文件）
git status
```

**预期输出**：
```
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        LICENSE
        README.md
        index.html
```

---

## 🚀 步骤3: 配置 Git 用户信息

（如果尚未配置过）

```bash
# 设置用户名
git config user.name "你的名字"

# 设置邮箱
git config user.email "your-email@example.com"

# 验证配置
git config --list | grep user
```

---

## 🚀 步骤4: 添加文件并提交

```bash
# 添加所有文件到暂存区
git add .

# 再次查看状态（文件应该是绿色）
git status

# 创建初始提交
git commit -m "feat: 初始版本 - Course KMS v1.0.0

核心功能:
- 用户登录认证系统
- 笔记本与笔记管理（支持标签、附件）
- 每日待办清单
- 资源库管理
- 6大作业工具模块（文件总结/翻译/转录等）
- 高级学习工具（洞察/PPT/Anki/知识图谱）
- 英短蓝白猫咪吉祥物（动态动画）

技术栈:
- HTML5 + CSS3 + JavaScript (ES6+)
- 单文件架构，零依赖安装
- 响应式设计，流畅动画

界面优化:
- 紧凑表单设计
- 自适应按钮宽度
- 优雅的视觉体验"
```

**预期输出**：
```
[main (root-commit) abc1234] feat: 初始版本 - Course KMS v1.0.0
 4 files changed, XXXXX insertions(+)
 create mode 100644 .gitignore
 create mode 100644 LICENSE
 create mode 100644 README.md
 create mode 100644 index.html
```

---

## 🚀 步骤5: 创建 GitHub 仓库

### 方法A: 通过 GitHub 网页创建（推荐）

1. **访问 GitHub**
   ```
   https://github.com/new
   ```

2. **填写仓库信息**

| 字段 | 填写内容 |
|------|----------|
| **Repository name** | `course-kms` |
| **Description** | `课程知识管理系统 - Course Knowledge Management System` |
| **Visibility** | ☑️ Public （公开）或 ☐ Private （私有）|
| **☐ Initialize with...** | ❌ 不要勾选（我们已有代码）|

3. **点击 "Create repository"**

4. **复制远程仓库地址**
   ```
   https://github.com/YOUR_USERNAME/course-kms.git
   ```

### 方法B: 使用 GitHub CLI（如果已安装）

```bash
# 创建仓库
gh repo create course-kms \
  --public \
  --description="课程知识管理系统 - Course KMS" \
  --source=. \
  --push
```

> 如果没有安装 GitHub CLI，请使用方法A

---

## 🚀 步骤6: 关联远程仓库并推送

### 替换 YOUR_USERNAME 为你的GitHub用户名！

```bash
# 添加远程仓库地址
git remote add origin https://github.com/YOUR_USERNAME/course-kms.git

# 验证远程仓库
git remote -v

# 推送代码到GitHub
git push -u origin main
```

**如果遇到错误**：

#### 错误1: 远程仓库已存在
```bash
# 先删除旧的remote
git remote remove origin

# 再重新添加
git remote add origin https://github.com/YOUR_USERNAME/course-kms.git
```

#### 错误2: 认证失败
```bash
# Windows: 使用 Credential Manager 或 Personal Access Token
# macOS: 使用 Keychain Access
# Linux: 使用 SSH Keys 或 PAT

# 推荐: 使用 GitHub CLI 登录
gh auth login
```

#### 错误3: 分支名称问题
```bash
# GitHub默认分支可能是main或master
# 查看当前分支
git branch

# 重命名分支（如果需要）
git branch -M main

# 再推送
git push -u origin main
```

---

## 🎉 步骤7: 验证成功！

### 访问你的GitHub仓库

```
https://github.com/YOUR_USERNAME/course-kms
```

你应该能看到：

✅ **README.md** 自动渲染  
✅ **4个文件** 完整显示  
✅ **License** 显示MIT徽章  
✅ **代码统计** 文件大小和行数  

---

## 🔧 可选配置

### 添加 .gitattributes（处理换行符）

在项目根目录创建 `.gitattributes` 文件：

```bash
# 在 course-kms 目录下创建
echo "* text=auto eol=lf" > .gitattributes
git add .gitattributes
git commit -m "chore: 添加.gitattributes统一换行符"
git push
```

### 创建开发分支

```bash
# 创建develop分支
git checkout -b develop
git push -u origin develop
```

### 添加标签（标记版本）

```bash
# 创建v1.0.0标签
git tag -a v1.0.0 -m "Course KMS v1.0.0 - 初始发布版"
git push origin v1.0.0
```

---

## 📊 项目统计（提交后）

推送成功后，GitHub会显示：

| 统计项 | 预估值 |
|--------|--------|
| **总文件数** | 4个 |
| **代码行数** | ~5500+ 行 |
| **主要语言** | HTML (95%), CSS (3%), JavaScript (2%) |
| **仓库大小** | ~500KB |
| **首次提交** | 1 commit |

---

## 🌐 后续操作

### 启用GitHub Pages（可选）

如果想在线预览你的KMS系统：

1. 进入仓库 **Settings** 页面
2. 左侧选择 **Pages**
3. Source 选择 **Deploy from a branch**
4. Branch 选择 **main**, 目录选择 **/(root)**
5. 点击 **Save**

几分钟后访问：
```
https://YOUR_USERNAME.github.io/course-kms/
```

### 添加项目徽章（可选）

在README.md顶部添加：

```markdown
![GitHub last commit](https://img.shields.io/github/last-commit/YOUR_USERNAME/course-kms)
![GitHub issues](https://img.shields.io/github/issues/YOUR_USERNAME/course-kms)
![GitHub license](https://img.shields.io/github/license/YOUR_USERNAME/course-kms)
```

---

## ❓ 常见问题

<details>
<summary><strong>❓ 忘记GitHub密码怎么办？</strong></summary>

<br>

**解决方案**:

1. 使用Personal Access Token (PAT)代替密码
2. 访问: Settings → Developer settings → Personal access tokens
3. 生成token，权限勾选 `repo`
4. 推送时用token作为密码

</details>

<details>
<summary><strong>❓ 推送速度慢怎么办？</strong></summary>

<br>

**原因**: 首次推送包含完整历史记录

**解决**:
- 耐心等待（取决于网络速度）
- 或使用 `git push --verbose` 查看进度
- 未来增量推送会很快

</details>

<details>
<summary><strong>❓ 如何更新代码？</strong></summary>

<br>

```bash
# 修改文件后

# 1. 查看更改
git status

# 2. 添加修改的文件
git add .

# 3. 提交更改
git commit -m "fix: 修复某个bug"

# 4. 推送到GitHub
git push
```

</details>

---

## 📞 需要帮助？

如果遇到问题：

1. **检查Git是否安装**
   ```bash
   git --version
   ```

2. **检查网络连接**
   ```bash
   ping github.com
   ```

3. **查看详细日志**
   ```bash
   git push -v
   ```

4. **查阅官方文档**
   - [GitHub Docs](https://docs.github.com/)
   - [Git Documentation](https://git-scm.com/doc)

---

## ✨ 下一步建议

完成上传后，你可以：

- ⭐ 给自己的仓库点个 Star
- 🔗 分享给同学和朋友
- 📝 发布到社交媒体
- 🐛 开启 Issues 接收反馈
- 📖 编写更详细的 Wiki 文档
- 🎨 定制主题和样式
- 🔌 开发插件扩展功能

---

**祝你在开源社区玩得开心！🎉**

如有问题，欢迎提 Issue 或联系维护者！
