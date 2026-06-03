<div align="center">
  <img src="https://img.shields.io/badge/GLM--5.1-驱动-brightgreen?style=for-the-badge" alt="GLM-5.1 驱动"/>
  <img src="https://img.shields.io/badge/规范驱动-开发-blue?style=for-the-badge" alt="规范驱动开发"/>
  <img src="https://img.shields.io/badge/TypeScript-CLI-橙色?style=for-the-badge" alt="TypeScript CLI"/>
  <br/>
  <img src="https://img.shields.io/github/stars/gitstq/glm-spec?style=social" alt="Stars"/>
  <img src="https://img.shields.io/github/license/gitstq/glm-spec?style=social" alt="License"/>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-green?logo=node.js&logoColor=white" alt="Node.js"/>
</div>

<h1 align="center">🚀 GLM-Spec</h1>
<h3 align="center">GLM-5.1 规范驱动开发 CLI 工具包</h3>
<p align="center"><b>编写规范 → 生成代码 → 更快交付</b></p>

<p align="center">
  <a href="#-快速开始">快速开始</a> •
  <a href="#-核心特性">核心特性</a> •
  <a href="#-安装">安装</a> •
  <a href="#-使用指南">使用指南</a> •
  <a href="#-设计理念">设计理念</a> •
  <a href="#-贡献指南">贡献指南</a>
</p>

<p align="center">
  <a href="README.zh-CN.md">🇨🇳 简体中文</a> •
  <a href="README.zh-TW.md">🇭🇰 繁體中文</a> •
  <a href="README.md">🇬🇧 English</a>
</p>

---

## 🎉 项目介绍

**GLM-Spec** 是一款轻量级 CLI 工具包，将**规范驱动开发（Spec-Driven Development）**引入您的终端，由 **GLM-5.1** 模型强力驱动——智谱 AI 旗舰模型，SWE-Bench Pro 全球排名第一（58.4%）。

### 为什么选择 GLM-Spec？

厌倦了 AI 助手不先理解需求就直接写代码？**GLM-Spec 强制执行结构化工作流**：

1. 📋 **编写规范** — 用 YAML 或 Markdown 描述你想要的
2. 🧠 **AI 规划** — GLM-5.1 分析规范并生成实现计划
3. 🔨 **AI 生成** — 生产级质量的代码，包含完善的错误处理
4. 🔍 **AI 审查** —— 自动审查代码是否满足规范要求

### 🌟 差异化亮点

- **🧠 由 GLM-5.1 驱动** — 利用 SWE-Bench Pro 排名第一的模型，支持 200K 上下文窗口和 8 小时长程任务能力
- **📝 规范优先工作流** — 受 GitHub 最新规范驱动开发方法论启发（github/spec-kit、obra/superpowers）
- **⚡ 零依赖核心** — 用 TypeScript 编写的轻量级 CLI，秒级全局安装
- **🌐 多语言支持** — 生成 JavaScript、TypeScript、Python、Rust、Go 等多种语言的代码
- **💬 思考模式** — 实时查看 GLM-5.1 的推理过程

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🚀 **`init`** | 使用规范模板快速初始化新项目 |
| 🧠 **`plan`** | 根据规范生成实现计划 |
| 🔨 **`generate`** | 使用 GLM-5.1 生成生产级代码 |
| 🔍 **`review`** | 审查代码是否满足规范要求 |
| ⚙️ **`configure`** | 配置 GLM-5.1 API 密钥和偏好设置 |
| 💭 **思考模式** | 实时观察 GLM-5.1 的逐步推理 |
| 📊 **Token 追踪** | 精确查看每次操作使用的 Token 数量 |

---

## 🚀 快速开始

### 前置要求

- **Node.js** >= 18.0.0
- **GLM-5.1 API 密钥** 来自 [智谱AI开放平台](https://bigmodel.cn)

### 安装

```bash
# 全局安装
npm install -g glm-spec

# 或者使用 npx 直接运行
npx glm-spec --help

# 或者从源码构建
git clone https://github.com/gitstq/glm-spec.git
cd glm-spec
npm install
npm run build
npm link
```

### 配置

```bash
# 配置你的 GLM-5.1 API 密钥
glm-spec configure
```

### 创建第一个项目

```bash
# 1. 创建新项目并生成规范模板
glm-spec init my-api-service

# 2. 编辑规范文件
vim my-api-service/spec.yaml

# 3. 生成实现计划
glm-spec plan my-api-service/spec.yaml

# 4. 生成代码
glm-spec generate my-api-service/spec.yaml

# 5. 审查生成的代码
glm-spec review my-api-service/spec.yaml -s ./my-api-service
```

---

## 📖 详细使用指南

### 规范文件格式

GLM-Spec 同时支持 **YAML** 和 **Markdown** 两种规范格式：

**YAML（推荐）：**
```yaml
project:
  name: my-api
  description: 一个 RESTful API 服务
  language: javascript
  framework: express

features:
  - name: 用户认证
    description: 基于 JWT 的认证系统
    acceptance_criteria:
      - 用户可以使用邮箱和密码注册
      - 受保护的路由需要有效的 JWT
```

**Markdown：**
```markdown
# Project: my-api
# Description: 一个 RESTful API 服务
## Language: javascript
## Framework: express

## Feature: 用户认证
- 基于 JWT 的认证系统
- 用户可以使用邮箱和密码注册
```

### 命令参考

```bash
# 初始化项目
glm-spec init <project-name> [options]
  -l, --language <lang>    编程语言（默认: javascript）
  -f, --framework <fw>     使用的框架

# 生成实现计划
glm-spec plan <spec-file> [options]
  --no-thinking            禁用思考模式

# 从规范生成代码
glm-spec generate <spec-file> [options]
  -o, --output <dir>       输出目录（默认: 当前目录）
  --no-thinking            禁用思考模式

# 审查代码
glm-spec review <spec-file> [options]
  -s, --source <dir>       源代码目录（默认: 当前目录）
  --no-thinking            禁用思考模式

# 配置
glm-spec configure [options]
  -k, --api-key <key>      直接设置 API 密钥
  -m, --model <model>      设置模型名称
  -s, --show               显示当前配置
  -c, --clear              清除配置
```

### 示例：构建 Hello API

```bash
# 使用内置示例
glm-spec generate examples/hello-api/spec.yaml

# 这将：
# 1. 加载简单的 Hello World API 规范
# 2. GLM-5.1 分析并规划实现
# 3. 生成完整的 Express.js 代码和测试
# 4. 显示 Token 使用统计
```

---

## 💡 设计理念与路线规划

### 设计原则

1. **规范优先，代码其次** — 优秀的代码始于清晰的规范。GLM-Spec 将规范置于开发工作流的中心。

2. **人在回路中** — AI 生成，人类决策。GLM-Spec 提供结构化的输出，供您审查、修改和批准。

3. **质量重于数量** — 我们优先考虑结构良好、经过测试、可投入生产的代码。

4. **透明可追溯** — 通过思考模式查看 AI 推理的每一步，确保方法可验证。

### 技术选型理由

- **GLM-5.1** — SWE-Bench Pro 全球第一，200K 上下文窗口，业界领先的 8 小时长程任务能力
- **TypeScript** — 类型安全、优秀的 CLI 生态（Commander.js）、跨平台兼容
- **ES Modules** — 现代化 JavaScript，可 tree-shaking，面向未来

### 迭代计划

| 版本 | 功能 |
|------|------|
| v1.0.0 | ✅ 核心 CLI：init、plan、generate、review |
| v1.1.0 | 🔄 文件输出到磁盘，多文件生成 |
| v1.2.0 | 📅 交互式规范构建器（TUI） |
| v1.3.0 | 🔧 自定义代码生成器插件系统 |
| v2.0.0 | 🎯 完整的 CI/CD 集成，GitHub Actions 支持 |

---

## 📦 打包与部署指南

### 全局安装

```bash
npm install -g glm-spec
```

### 环境变量

```bash
# 替代 configure 命令
export GLM_SPEC_API_KEY=your-api-key

# 或使用 .env 文件
echo "GLM_SPEC_API_KEY=your-api-key" > .env
```

### 兼容环境

- ✅ **Linux**（x64、arm64）
- ✅ **macOS**（Intel、Apple Silicon）
- ✅ **Windows**（x64，通过 Node.js）

---

## 🤝 贡献指南

欢迎贡献！以下是参与方式：

1. 🍴 **Fork** 本仓库
2. 🌿 **创建分支**：`git checkout -b feature/your-feature`
3. 💻 **修改代码**
4. ✅ **运行测试**：`npm run lint`
5. 📝 **提交**：`git commit -m "feat: 添加新功能"`
6. 🚀 **推送**：`git push origin feature/your-feature`
7. 🔄 **发起 Pull Request**

### 反馈问题

发现 Bug 或有建议？[提交 Issue](https://github.com/gitstq/glm-spec/issues)，请包含：
- 问题的清晰描述
- 复现步骤
- 期望与实际行为
- 环境信息（操作系统、Node 版本）

---

## 📄 开源协议

本项目采用 **MIT 许可证** —— 详见 [LICENSE](LICENSE) 文件。

---

<p align="center">
  用 ❤️ 和 🧠 GLM-5.1 打造
  <br/>
  <a href="https://github.com/gitstq/glm-spec">GitHub</a> •
  <a href="https://bigmodel.cn">GLM-5.1 平台</a>
</p>