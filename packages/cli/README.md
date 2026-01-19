# Frontend Copilot CLI

AI 驱动的前端开发工具集 - 命令行工具

## 安装

```bash
npm install -g frontend-copilot
```

或使用 npx（推荐）：

```bash
npx frontend-copilot component "用户登录表单"
```

## 使用

### 生成组件

```bash
frontend-copilot component "用户登录表单"
frontend-copilot component "按钮" --type vue --style tailwind
```

### 生成测试

```bash
frontend-copilot test ./src/components/LoginForm.vue
```

更多文档请查看 [主项目 README](../../README.md)
