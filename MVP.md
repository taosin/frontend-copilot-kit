# MVP 版本说明

## 🎯 MVP 版本特性

这是 Frontend Copilot Kit 的第一个可用版本（MVP），专注于核心功能的快速实现。

## ✨ 核心功能

### 1. 组件生成器

**使用方式：**
```bash
npx frontend-copilot component "用户登录表单"
```

**特性：**
- ✅ 支持自然语言描述
- ✅ 自动识别组件类型（登录表单、按钮、卡片、输入框）
- ✅ 支持 React、Vue 3、Svelte
- ✅ 支持 CSS、SCSS、Tailwind CSS
- ✅ 零配置，无需 API key

**示例：**
```bash
# 生成 React 登录表单
npx frontend-copilot component "用户登录表单" --type react

# 生成 Vue 按钮组件
npx frontend-copilot component "按钮" --type vue --style tailwind

# 生成带测试的组件
npx frontend-copilot component "卡片" --with-tests
```

### 2. 测试生成器

**使用方式：**
```bash
npx frontend-copilot test ./src/components/LoginForm.vue
```

**特性：**
- ✅ 自动检测文件类型（React/Vue/Svelte）
- ✅ 支持 Vitest、Jest、Mocha
- ✅ 生成框架特定的测试代码
- ✅ 零配置

**示例：**
```bash
# 为 Vue 组件生成测试
npx frontend-copilot test ./src/components/LoginForm.vue

# 指定测试框架
npx frontend-copilot test ./src/components/Button.tsx --framework jest
```

## 🔧 技术实现

### 模板匹配系统

MVP 版本使用**模板匹配**技术，无需 AI API：

1. **关键词提取** - 从自然语言描述中提取关键词
2. **模板匹配** - 根据关键词匹配预定义模板
3. **代码生成** - 使用模板生成对应框架的代码

### 支持的组件模板

- 登录表单（login form）
- 按钮（button）
- 卡片（card）
- 输入框（input）

### 支持的框架

- React（TypeScript）
- Vue 3（Composition API + TypeScript）
- Svelte（TypeScript）

## 📦 安装和使用

### 通过 npx（推荐）

无需安装，直接使用：

```bash
npx frontend-copilot component "用户登录表单"
```

### 全局安装

```bash
npm install -g frontend-copilot
```

然后使用：

```bash
frontend-copilot component "用户登录表单"
```

## 🚀 快速开始

1. **生成组件**
   ```bash
   npx frontend-copilot component "用户登录表单" --type react --style tailwind
   ```

2. **生成测试**
   ```bash
   npx frontend-copilot test ./src/components/LoginForm.tsx
   ```

3. **查看生成的文件**
   ```
   src/components/LoginForm/
   ├── LoginForm.tsx
   └── index.ts
   ```

## 📝 限制和未来计划

### 当前限制

- 仅支持预定义的组件模板
- 不支持自定义组件描述
- 不支持代码重构和文档生成（将在后续版本添加）

### 未来计划

- [ ] 集成开源 AI 模型（Ollama）
- [ ] 支持更多组件类型
- [ ] 支持自定义模板
- [ ] 代码重构功能
- [ ] 文档生成功能
- [ ] 交互式 CLI 界面优化

## 🤝 反馈

如有问题或建议，欢迎提交 Issue！
