# Frontend Copilot Kit

🚀 AI 驱动的前端开发工具集 - MVP 版本

## ✨ MVP 版本特性

- 🎨 **自然语言组件生成** - 使用自然语言描述即可生成组件
- 🧪 **智能测试生成** - 自动为组件生成测试文件
- 🔧 **零配置** - 无需 API key，使用模板匹配技术
- 📦 **支持 npx** - 无需安装，直接使用

## 🚀 快速开始

### 组件生成器

使用自然语言描述生成组件：

```bash
npx frontend-copilot component "用户登录表单"
```

支持的命令格式：

```bash
# 基本用法
npx frontend-copilot component "用户登录表单"

# 指定框架
npx frontend-copilot component "用户登录表单" --type vue

# 指定样式方案
npx frontend-copilot component "按钮" --style tailwind

# 包含测试文件
npx frontend-copilot component "卡片" --with-tests
```

### 测试生成器

为现有组件生成测试文件：

```bash
npx frontend-copilot test ./src/components/LoginForm.vue
```

支持的文件类型：
- React (`.tsx`, `.jsx`)
- Vue 3 (`.vue`)
- Svelte (`.svelte`)

## 📋 支持的组件类型

当前 MVP 版本支持以下组件模板：

- ✅ **登录表单** - "用户登录表单"、"登录表单"、"login form"
- ✅ **按钮** - "按钮"、"button"、"btn"
- ✅ **卡片** - "卡片"、"card"
- ✅ **输入框** - "输入框"、"input"、"文本框"

## 🎯 支持的框架

- ✅ React
- ✅ Vue 3
- ✅ Svelte

## 🎨 支持的样式方案

- ✅ CSS
- ✅ SCSS
- ✅ Tailwind CSS

## 📦 项目结构

```
frontend-copilot-kit/
├── packages/
│   ├── cli/                    # 核心命令行工具
│   │   ├── component-generator # 组件生成器
│   │   ├── test-generator     # 测试生成器
│   │   └── utils/             # 工具函数和模板
│   ├── vscode-extension/      # VS Code扩展
│   ├── web-interface/         # 在线版本
│   └── shared/                # 共享逻辑
├── examples/                   # 丰富示例
├── playground/                 # 在线Playground
└── docs/                       # 完整文档
```

## 💡 使用示例

### 示例 1: 生成 React 登录表单

```bash
npx frontend-copilot component "用户登录表单" --type react --style tailwind
```

生成的文件：
```
src/components/LoginForm/
├── LoginForm.tsx
└── index.ts
```

### 示例 2: 生成 Vue 3 按钮组件

```bash
npx frontend-copilot component "按钮" --type vue --with-tests
```

### 示例 3: 为 Vue 组件生成测试

```bash
npx frontend-copilot test ./src/components/LoginForm.vue
```

生成的测试文件：
```
src/components/LoginForm.test.ts
```

## 🔧 技术实现

MVP 版本使用**模板匹配**技术，无需 AI API：

1. **自然语言解析** - 从描述中提取关键词
2. **模板匹配** - 根据关键词匹配预定义模板
3. **代码生成** - 使用模板生成对应框架的代码

## 📝 开发计划

- [ ] 支持更多组件类型
- [ ] 集成开源 AI 模型（Ollama）
- [ ] 支持自定义模板
- [ ] 代码重构功能
- [ ] 文档生成功能

## 🤝 贡献

欢迎贡献代码和提出建议！

## 📄 许可证

MIT License
