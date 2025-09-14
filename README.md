# 北师大版八年级数学AI刷题工具

[![Deploy to GitHub Pages](https://github.com/your-username/math-practice-app/actions/workflows/deploy.yml/badge.svg)](https://github.com/your-username/math-practice-app/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🌐 在线访问

**直接访问:** [https://your-username.github.io/math-practice-app/](https://your-username.github.io/math-practice-app/)

## 📖 项目简介

这是一个专为北师大版八年级数学设计的智能化刷题工具，采用HTML5+JavaScript技术开发，无需安装，直接在浏览器中运行。项目已部署到GitHub Pages，所有人都可以免费访问使用。

## ✨ 主要功能

### ✅ 核心功能
- **智能刷题**: 根据知识点智能推荐题目
- **错题管理**: 自动收集错题，支持错题重练
- **收藏功能**: 收藏重点难点题目
- **学习统计**: 详细的学习数据统计和分析
- **自定义题库**: 支持导入外部JSON格式题库
- **数据导入导出**: 完整的学习数据备份和恢复
- **题库管理**: 可视化的题库管理界面

### ✅ 特色功能
- **图片支持**: 题目可包含Base64编码的图片
- **多种题型**: 支持选择题、填空题、解答题
- **难度分级**: 简单、中等、困难三个级别
- **知识点覆盖**: 勾股定理、实数、函数等核心知识点
- **响应式设计**: 适配各种设备屏幕
- **数据持久化**: 使用localStorage保存学习数据

## 🚀 快速开始

### 1. 直接在线使用
访问 [GitHub Pages部署地址](https://your-username.github.io/math-practice-app/) 即可开始使用。

### 2. 本地运行
```bash
# 克隆仓库
git clone https://github.com/your-username/math-practice-app.git

# 进入目录
cd math-practice-app

# 安装依赖
npm install

# 启动本地服务器
npm start
```

### 3. 下载使用
1. 下载所有文件到同一目录
2. 双击 `index.html` 文件
3. 在浏览器中开始使用

## 📁 文件结构

```
├── index.html              # 主应用文件 (GitHub Pages入口)
├── user_data_manager.js    # 用户数据管理模块
├── math_practice_app_final.html  # 完整功能版本
├── package.json            # 项目配置
├── README.md               # 项目说明
├── 题库格式说明.md          # 题库格式详细说明
├── 用户操作指南.md          # 详细用户操作指南
└── .github/
    └── workflows/
        └── deploy.yml      # GitHub Actions自动部署配置
```

## 🎯 使用方法

### 基本使用流程
1. **选择知识点**: 在主页面选择要练习的知识点
2. **开始练习**: 点击"开始练习"进入答题界面
3. **答题提交**: 选择答案后点击"提交答案"
4. **查看解析**: 系统会显示正确答案和详细解析
5. **错题复习**: 答错的题目会自动加入错题本

### 高级功能
- **题库导入**: 支持自定义JSON格式题库导入
- **数据备份**: 定期导出用户数据防止丢失
- **批量管理**: 可视化管理和清理题库

详细使用方法请参考 [用户操作指南.md](用户操作指南.md)

## 📋 题库格式

工具支持导入自定义题库，格式要求详见 [题库格式说明.md](题库格式说明.md)

### 简要格式示例
```json
{
  "metadata": {
    "title": "题库标题",
    "description": "题库描述"
  },
  "problems": [
    {
      "id": "题目ID",
      "type": "choice|fill|solve",
      "difficulty": "low|medium|high",
      "knowledgePoint": "知识点",
      "content": "题目内容",
      "options": ["选项1", "选项2"],
      "correctAnswer": "答案",
      "explanation": "解析"
    }
  ]
}
```

## 🌐 GitHub Pages部署

本项目已配置GitHub Actions自动部署到GitHub Pages：

1. **自动部署**: 每次推送到`main`分支都会自动部署
2. **免费托管**: GitHub Pages提供免费静态网站托管
3. **全球访问**: 全球用户都可以快速访问
4. **HTTPS支持**: 自动提供HTTPS安全连接

### 部署配置
- **源分支**: `main`
- **部署目录**: `/` (根目录)
- **自定义域名**: 支持（可选）

## 🛠️ 开发说明

### 技术栈
- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **数据存储**: localStorage
- **部署**: GitHub Pages
- **CI/CD**: GitHub Actions

### 浏览器要求
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### 必需功能
- LocalStorage支持
- ES6语法支持
- File API支持

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进功能！

### 主要改进方向
- 更多题型支持
- 更丰富的统计功能
- 云端同步功能
- 移动端优化

### 开发步骤
1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开Pull Request

## 📝 许可证

本项目采用MIT许可证 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- 北京师范大学数学教材编写组
- GitHub Pages提供免费托管服务
- 所有贡献者和测试用户
- 开源社区的支持

## 📞 支持

如遇到问题，请：
1. 查看 [用户操作指南.md](用户操作指南.md)
2. 检查 [题库格式说明.md](题库格式说明.md)
3. 在GitHub提交Issue

---

**⭐ 如果这个项目对您有帮助，请给我们一个Star！**

**🔗 项目地址**: [https://github.com/your-username/math-practice-app](https://github.com/your-username/math-practice-app)

**🌐 在线访问**: [https://your-username.github.io/math-practice-app/](https://your-username.github.io/math-practice-app/)