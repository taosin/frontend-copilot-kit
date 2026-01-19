# Frontend Copilot Kit 文档

欢迎使用 Frontend Copilot Kit！这是一个 AI 驱动的前端开发工具集。

## 📚 文档目录

### 快速开始

- [安装指南](./getting-started/installation.md)
- [快速开始](./getting-started/quick-start.md)
- [配置说明](./getting-started/configuration.md)

### 核心功能

- [组件生成器](./features/component-generator.md)
- [测试生成器](./features/test-generator.md)
- [代码重构](./features/code-refactor.md)
- [文档生成](./features/docs-generator.md)

### 使用指南

- [CLI 使用指南](./guides/cli-usage.md)
- [VS Code 扩展](./guides/vscode-extension.md)
- [Web 界面](./guides/web-interface.md)

### 高级主题

- [自定义模板](./advanced/custom-templates.md)
- [插件开发](./advanced/plugin-development.md)
- [API 参考](./advanced/api-reference.md)

### 示例

- [React 组件示例](./examples/react.md)
- [Vue 组件示例](./examples/vue.md)
- [测试示例](./examples/testing.md)

## 🚀 核心特性

### 组件生成器

快速生成符合最佳实践的前端组件，支持：
- React、Vue、Svelte、Angular
- CSS、SCSS、Styled Components、Tailwind CSS
- 自动生成测试文件和 Storybook 配置

### 测试生成器

为你的代码自动生成测试文件：
- 支持 Jest、Vitest、Mocha
- 单元测试、集成测试、E2E 测试
- 智能测试用例生成

### 代码重构

智能代码重构工具：
- 提取函数/组件
- 内联变量/函数
- 安全重命名
- 文件移动和引用更新

### 文档生成

自动生成代码文档：
- Markdown 格式
- JSDoc 注释
- TSDoc 注释
- 自动提取代码结构

## 📦 安装

```bash
# 使用 npm
npm install -g @frontend-copilot-kit/cli

# 使用 pnpm
pnpm add -g @frontend-copilot-kit/cli

# 使用 yarn
yarn global add @frontend-copilot-kit/cli
```

## 🎯 快速开始

```bash
# 生成一个 React 组件
fcopilot component -n Button -t react -s tailwind

# 生成测试文件
fcopilot test -t src/components/Button.tsx

# 生成文档
fcopilot docs -t src/components/Button.tsx
```

## 🤝 贡献

欢迎贡献代码！请查看 [贡献指南](./contributing.md)。

## 📄 许可证

MIT License
