# Frontend Copilot Kit

🚀 AI 驱动的前端开发工具集 - MVP 版本

> 使用自然语言快速生成前端组件和测试，支持 React、Vue 3、Svelte，零配置开箱即用。

## ✨ MVP 版本特性

- 🎨 **自然语言组件生成** - 使用自然语言描述即可生成组件
- 🧪 **智能测试生成** - 自动为组件生成测试文件，支持多种测试框架
- 🔧 **零配置** - 无需 API key，使用模板匹配技术
- 📦 **支持 npx** - 无需安装，直接使用
- ⚡ **快速生成** - 基于模板匹配，秒级生成代码

## 📋 系统要求

- Node.js >= 18.0.0
- npm >= 9.0.0 或 pnpm >= 8.0.0

## 🚀 快速开始

### 安装（可选）

如果你想全局安装：

```bash
npm install -g frontend-copilot
```

或者使用 npx（推荐，无需安装）：

```bash
npx frontend-copilot component "用户登录表单"
```

### 组件生成器

使用自然语言描述生成组件：

```bash
# 基本用法 - 生成 React 登录表单
npx frontend-copilot component "用户登录表单"

# 指定框架
npx frontend-copilot component "用户登录表单" --type vue

# 指定样式方案
npx frontend-copilot component "按钮" --style tailwind

# 包含测试文件
npx frontend-copilot component "卡片" --with-tests

# 指定输出目录
npx frontend-copilot component "输入框" --output ./components
```

### 测试生成器

为现有组件生成测试文件：

```bash
# 基本用法（默认使用 Vitest）
npx frontend-copilot test ./src/components/LoginForm.vue

# 指定测试框架
npx frontend-copilot test ./src/components/Button.tsx --framework jest

# 指定测试类型
npx frontend-copilot test ./src/components/Card.vue --type integration
```

**支持的文件类型：**

- React (`.tsx`, `.jsx`)
- Vue 3 (`.vue`)
- Svelte (`.svelte`)

**支持的测试框架：**

- Vitest（默认）
- Jest
- Mocha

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

**生成的文件结构：**

```
src/components/LoginForm/
├── LoginForm.tsx      # 组件主文件
└── index.ts           # 导出文件
```

**生成的组件特性：**

- ✅ TypeScript 类型支持
- ✅ React Hooks（useState）
- ✅ 表单验证
- ✅ 响应式设计（Tailwind CSS）

### 示例 2: 生成 Vue 3 按钮组件（带测试）

```bash
npx frontend-copilot component "按钮" --type vue --with-tests
```

**生成的文件：**

```
src/components/Button/
├── Button.vue         # Vue 组件
├── Button.test.ts     # 测试文件
└── index.ts           # 导出文件
```

### 示例 3: 为 Vue 组件生成测试

```bash
npx frontend-copilot test ./src/components/LoginForm.vue
```

**生成的测试文件：**

```typescript
// src/components/LoginForm.test.ts
import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import LoginForm from "./LoginForm.vue";

describe("LoginForm", () => {
  it("应该正确渲染", () => {
    const wrapper = mount(LoginForm);
    expect(wrapper.exists()).toBe(true);
  });
});
```

### 示例 4: 生成 Svelte 卡片组件

```bash
npx frontend-copilot component "卡片" --type svelte --style tailwind
```

## 🔧 技术实现

MVP 版本使用**模板匹配**技术，无需 AI API：

1. **自然语言解析** - 从描述中提取关键词
2. **模板匹配** - 根据关键词匹配预定义模板
3. **代码生成** - 使用模板生成对应框架的代码

### 工作流程

```
用户输入: "用户登录表单"
    ↓
关键词提取: ["登录", "表单"]
    ↓
模板匹配: 登录表单模板
    ↓
代码生成: React/Vue/Svelte 组件代码
```

## ❓ 常见问题

### Q: 支持哪些组件类型？

A: 当前 MVP 版本支持：

- 登录表单（login form）
- 按钮（button）
- 卡片（card）
- 输入框（input）

更多组件类型将在后续版本中添加。

### Q: 如何添加自定义组件模板？

A: 当前版本暂不支持自定义模板，但你可以：

1. 修改 `packages/cli/src/utils/component-templates.ts`
2. 添加新的模板定义
3. 重新构建项目

### Q: 生成的代码质量如何？

A: 生成的代码遵循各框架的最佳实践：

- ✅ TypeScript 类型支持
- ✅ 现代语法（Hooks、Composition API）
- ✅ 响应式设计
- ✅ 可访问性考虑

### Q: 支持哪些测试框架？

A: 支持 Vitest（默认）、Jest 和 Mocha。测试代码会根据组件框架自动调整。

## 📝 开发计划

- [ ] 支持更多组件类型（表格、模态框、导航栏等）
- [ ] 集成开源 AI 模型（Ollama）
- [ ] 支持自定义模板
- [ ] 代码重构功能
- [ ] 文档生成功能
- [ ] VS Code 扩展完善
- [ ] Web 界面优化

## 🤝 贡献

欢迎贡献代码和提出建议！

### 贡献方式

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📚 相关文档

- [MVP 版本详细说明](./MVP.md)
- [使用示例](./examples/)
- [完整文档](./docs/)

## 📄 许可证

MIT License

## 🔗 相关链接

- [GitHub Issues](https://github.com/your-org/frontend-copilot-kit/issues) - 报告问题
- [GitHub Discussions](https://github.com/your-org/frontend-copilot-kit/discussions) - 讨论和建议
