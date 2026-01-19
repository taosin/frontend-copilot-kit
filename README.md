# Frontend Copilot Kit

🚀 AI 驱动的前端开发工具集，帮助开发者快速生成组件、测试、文档和重构代码。

## ✨ 核心特性

- 🎨 **组件生成器** - 快速生成符合最佳实践的前端组件
- 🧪 **测试生成器** - 自动生成测试文件
- 🔧 **代码重构** - 智能代码重构工具
- 📚 **文档生成** - 自动生成代码文档

## 📦 项目结构

```
frontend-copilot-kit/
├── packages/
│   ├── cli/                    # 核心命令行工具
│   │   ├── component-generator # 组件生成器
│   │   ├── test-generator     # 测试生成器
│   │   ├── code-refactor      # 代码重构助手
│   │   └── docs-generator     # 文档生成器
│   ├── vscode-extension/      # VS Code扩展
│   ├── web-interface/         # 在线版本
│   └── shared/                # 共享逻辑
├── examples/                   # 丰富示例
├── playground/                 # 在线Playground
└── docs/                       # 完整文档
```

## 🚀 快速开始

### 安装

```bash
# 使用 pnpm
pnpm add -g @frontend-copilot-kit/cli

# 使用 npm
npm install -g @frontend-copilot-kit/cli

# 使用 yarn
yarn global add @frontend-copilot-kit/cli
```

### 使用 CLI

```bash
# 生成 React 组件
fcopilot component -n Button -t react -s tailwind --with-tests

# 生成测试文件
fcopilot test -t src/components/Button.tsx -f jest

# 生成文档
fcopilot docs -t src/components/Button.tsx -f markdown

# 代码重构
fcopilot refactor -t src/components/Button.tsx -o rename
```

### VS Code 扩展

1. 在 VS Code 扩展市场搜索 "Frontend Copilot Kit"
2. 安装扩展
3. 右键点击文件夹或文件，选择相应的命令

### Web 界面

```bash
cd packages/web-interface
pnpm install
pnpm dev
```

访问 `http://localhost:3000` 使用在线工具。

## 📖 文档

详细文档请查看 [docs/](./docs/) 目录：

- [安装指南](./docs/getting-started/installation.md)
- [快速开始](./docs/getting-started/quick-start.md)
- [组件生成器](./docs/features/component-generator.md)

## 🎯 支持的功能

### 框架支持

- ✅ React
- ✅ Vue
- ✅ Svelte
- ✅ Angular

### 样式方案

- ✅ CSS
- ✅ SCSS
- ✅ Styled Components
- ✅ Tailwind CSS

### 测试框架

- ✅ Jest
- ✅ Vitest
- ✅ Mocha

### 文档格式

- ✅ Markdown
- ✅ JSDoc
- ✅ TSDoc

## 📝 示例

查看 [examples/](./examples/) 目录获取更多示例。

## 🤝 贡献

欢迎贡献代码！请查看 [贡献指南](./docs/contributing.md)。

## 📄 许可证

MIT License

## 🔗 相关链接

- [GitHub](https://github.com/your-org/frontend-copilot-kit)
- [文档](https://your-docs-site.com)
- [问题反馈](https://github.com/your-org/frontend-copilot-kit/issues)
