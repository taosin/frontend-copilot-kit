# 示例项目

这里包含了使用 Frontend Copilot Kit 的各种示例。

## 目录结构

```
examples/
├── react-component/      # React 组件生成示例
├── vue-component/        # Vue 组件生成示例
├── test-examples/        # 测试生成示例
├── refactor-examples/    # 代码重构示例
└── docs-examples/        # 文档生成示例
```

## 使用说明

每个示例目录都包含：
- 源代码文件
- 生成的代码文件
- README 说明文档

## 运行示例

### CLI 示例

```bash
# 生成 React 组件
fcopilot component -n Button -t react -s tailwind --with-tests

# 生成测试文件
fcopilot test -t src/components/Button.tsx -f jest

# 生成文档
fcopilot docs -t src/components/Button.tsx -f markdown
```

### VS Code 扩展示例

1. 在 VS Code 中打开示例目录
2. 右键点击文件夹或文件
3. 选择相应的 Frontend Copilot 命令

### Web 界面示例

访问 `packages/web-interface` 并运行开发服务器：

```bash
cd packages/web-interface
pnpm dev
```

然后在浏览器中使用各种工具。
