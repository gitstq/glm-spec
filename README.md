<div align="center">
  <img src="https://img.shields.io/badge/GLM--5.1-Powered-brightgreen?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnptLTEgMTcuOTNjLTQuMjgtLjQ5LTcuNjMtMy44Ni04LjEzLTguMTNoOC4xM3Y4LjEzem0wLTEwLjY2SDIuODdjLjUtNC4yNyAzLjg1LTcuNjQgOC4xMy04LjEzdjguMTN6bTIgMHYtOC4xM2M0LjI4LjQ5IDcuNjMgMy44NiA4LjEzIDguMTNoLTguMTN6IiBmaWxsPSJ3aGl0ZSIvPjwvc3ZnPg==" alt="GLM-5.1 Powered"/>
  <img src="https://img.shields.io/badge/Spec--Driven-Development-blue?style=for-the-badge" alt="Spec-Driven"/>
  <img src="https://img.shields.io/badge/TypeScript-CLI-orange?style=for-the-badge" alt="TypeScript CLI"/>
  <br/>
  <img src="https://img.shields.io/github/stars/gitstq/glm-spec?style=social" alt="Stars"/>
  <img src="https://img.shields.io/github/license/gitstq/glm-spec?style=social" alt="License"/>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-green?logo=node.js&logoColor=white" alt="Node.js"/>
</div>

<h1 align="center">🚀 GLM-Spec</h1>
<h3 align="center">GLM-5.1 Spec-Driven Development CLI Toolkit</h3>
<p align="center"><b>Write specifications. Generate code. Ship faster.</b></p>

<p align="center">
  <a href="#-quick-start">Quick Start</a> •
  <a href="#-features">Features</a> •
  <a href="#-installation">Installation</a> •
  <a href="#-usage">Usage</a> •
  <a href="#-design-philosophy">Design</a> •
  <a href="#-contributing">Contributing</a>
</p>

<p align="center">
  <a href="README.zh-CN.md">🇨🇳 简体中文</a> •
  <a href="README.zh-TW.md">🇭🇰 繁體中文</a> •
  <a href="README.md">🇬🇧 English</a>
</p>

---

## 🎉 Introduction

**GLM-Spec** is a lightweight CLI toolkit that brings **Spec-Driven Development (SDD)** to your terminal, powered by the **GLM-5.1** model — Zhipu AI's flagship model with world-class coding capabilities (SWE-Bench Pro #1 at 58.4%).

### Why GLM-Spec?

Tired of AI agents jumping straight into coding without understanding what you actually need? **GLM-Spec enforces a structured workflow**:

1. 📋 **Write a specification** — Describe what you want in YAML or Markdown
2. 🧠 **AI plans** — GLM-5.1 analyzes your spec and creates an implementation plan
3. 🔨 **AI generates** — Production-quality code with proper error handling
4. 🔍 **AI reviews** — Automated code review against your specification

### 🌟 Key Differentiators

- **🧠 Powered by GLM-5.1** — Leverages the #1 ranked model on SWE-Bench Pro with 200K context window and 8-hour long-horizon task capability
- **📝 Spec-First Workflow** — Inspired by the latest Spec-Driven Development methodology trending on GitHub (github/spec-kit, obra/superpowers)
- **⚡ Zero Dependency Core** — Lightweight CLI written in TypeScript, installs globally in seconds
- **🌐 Multi-Language Support** — Generate code in JavaScript, TypeScript, Python, Rust, Go, and more
- **💬 Thinking Mode** — See GLM-5.1's reasoning process in real-time as it plans and codes

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🚀 **`init`** | Scaffold a new project with spec template |
| 🧠 **`plan`** | Generate implementation plan from your spec |
| 🔨 **`generate`** | Generate production-ready code using GLM-5.1 |
| 🔍 **`review`** | Review code against specification for completeness |
| ⚙️ **`configure`** | Set up GLM-5.1 API key and preferences |
| 💭 **Thinking Mode** | Watch GLM-5.1 reason through problems step by step |
| 📊 **Token Tracking** | See exactly how many tokens each operation uses |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **GLM-5.1 API key** from [BigModel Platform](https://bigmodel.cn)

### Installation

```bash
# Install globally via npm
npm install -g glm-spec

# Or run directly with npx
npx glm-spec --help
```

### Setup

```bash
# Configure your GLM-5.1 API key
glm-spec configure

# You'll be prompted to enter:
# 1. Your API key from https://bigmodel.cn
# 2. Model name (default: glm-5.1)
```

### Your First Project

```bash
# 1. Create a new project with spec template
glm-spec init my-api-service

# 2. Edit the spec file
vim my-api-service/spec.yaml

# 3. Generate implementation plan
glm-spec plan my-api-service/spec.yaml

# 4. Generate code
glm-spec generate my-api-service/spec.yaml

# 5. Review the generated code
glm-spec review my-api-service/spec.yaml -s ./my-api-service
```

---

## 📖 Detailed Usage Guide

### Spec File Format

GLM-Spec supports both **YAML** and **Markdown** spec formats:

**YAML (recommended):**
```yaml
project:
  name: my-api
  description: A RESTful API service
  language: javascript
  framework: express

features:
  - name: User Authentication
    description: JWT-based authentication
    acceptance_criteria:
      - Users can register with email and password
      - Protected routes require valid JWT
```

**Markdown:**
```markdown
# Project: my-api
# Description: A RESTful API service
## Language: javascript
## Framework: express

## Feature: User Authentication
- JWT-based authentication system
- Users can register with email and password
```

### Command Reference

```bash
# Initialize a new project
glm-spec init <project-name> [options]
  -l, --language <lang>    Programming language (default: javascript)
  -f, --framework <fw>     Framework to use

# Generate implementation plan
glm-spec plan <spec-file> [options]
  --no-thinking            Disable thinking mode

# Generate code from spec
glm-spec generate <spec-file> [options]
  -o, --output <dir>       Output directory (default: current dir)
  --no-thinking            Disable thinking mode

# Review code against spec
glm-spec review <spec-file> [options]
  -s, --source <dir>       Source code directory (default: current dir)
  --no-thinking            Disable thinking mode

# Configure API credentials
glm-spec configure [options]
  -k, --api-key <key>      Set API key directly
  -m, --model <model>      Set model name
  -s, --show               Show current config
  -c, --clear              Clear config
```

### Example: Building a Hello API

```bash
# Use the built-in example
glm-spec generate examples/hello-api/spec.yaml

# This will:
# 1. Load the spec for a simple hello world API
# 2. GLM-5.1 analyzes and plans the implementation
# 3. Generate complete Express.js code with tests
# 4. Show token usage statistics
```

---

## 💡 Design Philosophy & Roadmap

### Design Principles

1. **Spec-First, Code Second** — Great code starts with clear specifications. GLM-Spec puts specification at the center of the development workflow.

2. **Human in the Loop** — AI generates, but humans decide. GLM-Spec provides structured outputs that you can review, modify, and approve.

3. **Quality Over Quantity** — We prioritize well-structured, tested, production-ready code over generating as much code as possible.

4. **Transparency** — See every step of the AI's reasoning process with thinking mode, so you can validate the approach.

### Technology Choices

- **GLM-5.1** — Chosen for its #1 SWE-Bench Pro ranking, 200K context window, and industry-leading long-horizon task capability (8-hour autonomous work)
- **TypeScript** — Type safety, excellent CLI ecosystem (Commander.js), and cross-platform compatibility
- **ES Modules** — Modern JavaScript, tree-shakeable, future-proof

### Roadmap

| Version | Features |
|---------|----------|
| v1.0.0 | ✅ Core CLI: init, plan, generate, review |
| v1.1.0 | 🔄 File output to disk, multi-file generation |
| v1.2.0 | 📅 Interactive spec builder (TUI) |
| v1.3.0 | 🔧 Plugin system for custom code generators |
| v2.0.0 | 🎯 Full CI/CD integration, GitHub Actions support |

---

## 📦 Packaging & Deployment

### Global Installation

```bash
npm install -g glm-spec
```

### Build from Source

```bash
# Clone the repository
git clone https://github.com/gitstq/glm-spec.git
cd glm-spec

# Install dependencies
npm install

# Build TypeScript
npm run build

# Link globally for development
npm link
```

### Environment Variables

```bash
# Alternative to `glm-spec configure`
export GLM_SPEC_API_KEY=your-api-key

# Or use .env file
echo "GLM_SPEC_API_KEY=your-api-key" > .env
```

### Supported Platforms

- ✅ **Linux** (x64, arm64)
- ✅ **macOS** (Intel, Apple Silicon)
- ✅ **Windows** (x64, via Node.js)

---

## 🤝 Contributing

We welcome contributions! Here's how to help:

1. 🍴 **Fork** the repository
2. 🌿 **Create a branch**: `git checkout -b feature/your-feature`
3. 💻 **Make your changes**
4. ✅ **Run tests**: `npm run lint`
5. 📝 **Commit**: `git commit -m "feat: add your feature"`
6. 🚀 **Push**: `git push origin feature/your-feature`
7. 🔄 **Open a Pull Request**

### Reporting Issues

Found a bug or have a suggestion? [Open an issue](https://github.com/gitstq/glm-spec/issues) with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ and 🧠 GLM-5.1
  <br/>
  <a href="https://github.com/gitstq/glm-spec">GitHub</a> •
  <a href="https://bigmodel.cn">GLM-5.1 Platform</a>
</p>