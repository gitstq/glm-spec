<div align="center">
  <img src="https://img.shields.io/badge/GLM--5.1-驅動-brightgreen?style=for-the-badge" alt="GLM-5.1 驅動"/>
  <img src="https://img.shields.io/badge/規範驅動-開發-blue?style=for-the-badge" alt="規範驅動開發"/>
  <img src="https://img.shields.io/badge/TypeScript-CLI-orange?style=for-the-badge" alt="TypeScript CLI"/>
  <br/>
  <img src="https://img.shields.io/github/stars/gitstq/glm-spec?style=social" alt="Stars"/>
  <img src="https://img.shields.io/github/license/gitstq/glm-spec?style=social" alt="License"/>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-green?logo=node.js&logoColor=white" alt="Node.js"/>
</div>

<h1 align="center">🚀 GLM-Spec</h1>
<h3 align="center">GLM-5.1 規範驅動開發 CLI 工具包</h3>
<p align="center"><b>編寫規範 → 生成程式碼 → 更快交付</b></p>

<p align="center">
  <a href="#-快速開始">快速開始</a> •
  <a href="#-核心特性">核心特性</a> •
  <a href="#-安裝">安裝</a> •
  <a href="#-使用指南">使用指南</a> •
  <a href="#-設計理念">設計理念</a> •
  <a href="#-貢獻指南">貢獻指南</a>
</p>

<p align="center">
  <a href="README.zh-CN.md">🇨🇳 简体中文</a> •
  <a href="README.zh-TW.md">🇭🇰 繁體中文</a> •
  <a href="README.md">🇬🇧 English</a>
</p>

---

## 🎉 專案介紹

**GLM-Spec** 是一款輕量級 CLI 工具包，將**規範驅動開發（Spec-Driven Development）**引入您的終端，由 **GLM-5.1** 模型強力驅動——智譜 AI 旗艦模型，SWE-Bench Pro 全球排名第一（58.4%）。

### 為什麼選擇 GLM-Spec？

厭倦了 AI 助手不先理解需求就直接寫程式碼？**GLM-Spec 強制執行結構化工作流程**：

1. 📋 **編寫規範** — 用 YAML 或 Markdown 描述你想要的
2. 🧠 **AI 規劃** — GLM-5.1 分析規範並產生實作計劃
3. 🔨 **AI 生成** — 生產級品質的程式碼，包含完善的錯誤處理
4. 🔍 **AI 審查** — 自動審查程式碼是否滿足規範要求

### 🌟 差異化亮點

- **🧠 由 GLM-5.1 驅動** — 利用 SWE-Bench Pro 排名第一的模型，支援 200K 上下文視窗和 8 小時長程任務能力
- **📝 規範優先工作流程** — 受 GitHub 最新規範驅動開發方法論啟發（github/spec-kit、obra/superpowers）
- **⚡ 零依賴核心** — 用 TypeScript 編寫的輕量級 CLI，秒級全域安裝
- **🌐 多語言支援** — 生成 JavaScript、TypeScript、Python、Rust、Go 等多種語言的程式碼
- **💬 思考模式** — 即時查看 GLM-5.1 的推理過程

---

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 🚀 **`init`** | 使用規範模板快速初始化新專案 |
| 🧠 **`plan`** | 根據規範生成實作計劃 |
| 🔨 **`generate`** | 使用 GLM-5.1 生成生產級程式碼 |
| 🔍 **`review`** | 審查程式碼是否滿足規範要求 |
| ⚙️ **`configure`** | 配置 GLM-5.1 API 金鑰和偏好設定 |
| 💭 **思考模式** | 即時觀察 GLM-5.1 的逐步推理 |
| 📊 **Token 追蹤** | 精確查看每次操作使用的 Token 數量 |

---

## 🚀 快速開始

### 前置要求

- **Node.js** >= 18.0.0
- **GLM-5.1 API 金鑰** 來自 [智譜AI開放平台](https://bigmodel.cn)

### 安裝

```bash
# 全域安裝
npm install -g glm-spec

# 或者使用 npx 直接執行
npx glm-spec --help

# 或者從原始碼建構
git clone https://github.com/gitstq/glm-spec.git
cd glm-spec
npm install
npm run build
npm link
```

### 配置

```bash
# 配置你的 GLM-5.1 API 金鑰
glm-spec configure
```

### 建立第一個專案

```bash
# 1. 建立新專案並生成規範模板
glm-spec init my-api-service

# 2. 編輯規範檔案
vim my-api-service/spec.yaml

# 3. 生成實作計劃
glm-spec plan my-api-service/spec.yaml

# 4. 生成程式碼
glm-spec generate my-api-service/spec.yaml

# 5. 審查生成的程式碼
glm-spec review my-api-service/spec.yaml -s ./my-api-service
```

---

## 📖 詳細使用指南

### 規範檔案格式

GLM-Spec 同時支援 **YAML** 和 **Markdown** 兩種規範格式：

**YAML（推薦）：**
```yaml
project:
  name: my-api
  description: 一個 RESTful API 服務
  language: javascript
  framework: express

features:
  - name: 使用者認證
    description: 基於 JWT 的認證系統
    acceptance_criteria:
      - 使用者可以使用信箱和密碼註冊
      - 受保護的路由需要有效的 JWT
```

**Markdown：**
```markdown
# Project: my-api
# Description: 一個 RESTful API 服務
## Language: javascript
## Framework: express

## Feature: 使用者認證
- 基於 JWT 的認證系統
- 使用者可以使用信箱和密碼註冊
```

### 命令參考

```bash
# 初始化專案
glm-spec init <project-name> [options]
  -l, --language <lang>    程式語言（預設: javascript）
  -f, --framework <fw>     使用的框架

# 生成實作計劃
glm-spec plan <spec-file> [options]
  --no-thinking            停用思考模式

# 從規範生成程式碼
glm-spec generate <spec-file> [options]
  -o, --output <dir>       輸出目錄（預設: 目前目錄）
  --no-thinking            停用思考模式

# 審查程式碼
glm-spec review <spec-file> [options]
  -s, --source <dir>       原始碼目錄（預設: 目前目錄）
  --no-thinking            停用思考模式

# 配置
glm-spec configure [options]
  -k, --api-key <key>      直接設定 API 金鑰
  -m, --model <model>      設定模型名稱
  -s, --show               顯示目前配置
  -c, --clear              清除配置
```

### 範例：建立 Hello API

```bash
# 使用內建範例
glm-spec generate examples/hello-api/spec.yaml

# 這將：
# 1. 載入簡單的 Hello World API 規範
# 2. GLM-5.1 分析並規劃實作
# 3. 生成完整的 Express.js 程式碼和測試
# 4. 顯示 Token 使用統計
```

---

## 💡 設計理念與路線規劃

### 設計原則

1. **規範優先，程式碼其次** — 優秀的程式碼始於清晰的規範。GLM-Spec 將規範置於開發工作流程的中心。

2. **人在迴路中** — AI 生成，人類決策。GLM-Spec 提供結構化的輸出，供您審查、修改和批准。

3. **品質重於數量** — 我們優先考慮結構良好、經過測試、可投入生產的程式碼。

4. **透明可追溯** — 透過思考模式查看 AI 推理的每一步，確保方法可驗證。

### 技術選型理由

- **GLM-5.1** — SWE-Bench Pro 全球第一，200K 上下文視窗，業界領先的 8 小時長程任務能力
- **TypeScript** — 型別安全、優秀的 CLI 生態（Commander.js）、跨平台相容
- **ES Modules** — 現代化 JavaScript，可 tree-shaking，面向未來

### 迭代計劃

| 版本 | 功能 |
|------|------|
| v1.0.0 | ✅ 核心 CLI：init、plan、generate、review |
| v1.1.0 | 🔄 檔案輸出到磁碟，多檔案生成 |
| v1.2.0 | 📅 互動式規範建構器（TUI） |
| v1.3.0 | 🔧 自訂程式碼生成器外掛系統 |
| v2.0.0 | 🎯 完整的 CI/CD 整合，GitHub Actions 支援 |

---

## 📦 打包與部署指南

### 全域安裝

```bash
npm install -g glm-spec
```

### 環境變數

```bash
# 替代 configure 指令
export GLM_SPEC_API_KEY=your-api-key

# 或使用 .env 檔案
echo "GLM_SPEC_API_KEY=your-api-key" > .env
```

### 相容環境

- ✅ **Linux**（x64、arm64）
- ✅ **macOS**（Intel、Apple Silicon）
- ✅ **Windows**（x64，透過 Node.js）

---

## 🤝 貢獻指南

歡迎貢獻！以下是參與方式：

1. 🍴 **Fork** 本倉庫
2. 🌿 **建立分支**：`git checkout -b feature/your-feature`
3. 💻 **修改程式碼**
4. ✅ **執行測試**：`npm run lint`
5. 📝 **提交**：`git commit -m "feat: 新增功能"`
6. 🚀 **推送**：`git push origin feature/your-feature`
7. 🔄 **發起 Pull Request**

### 回饋問題

發現 Bug 或有建議？[提交 Issue](https://github.com/gitstq/glm-spec/issues)，請包含：
- 問題的清晰描述
- 重現步驟
- 期望與實際行為
- 環境資訊（作業系統、Node 版本）

---

## 📄 開源協議

本專案採用 **MIT 許可證** —— 詳見 [LICENSE](LICENSE) 檔案。

---

<p align="center">
  用 ❤️ 和 🧠 GLM-5.1 打造
  <br/>
  <a href="https://github.com/gitstq/glm-spec">GitHub</a> •
  <a href="https://bigmodel.cn">GLM-5.1 平台</a>
</p>