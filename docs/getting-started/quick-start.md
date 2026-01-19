# 快速开始

5 分钟快速上手 Frontend Copilot Kit。

## 第一步：生成你的第一个组件

使用 CLI 生成一个 React 组件：

```bash
fcopilot component -n Button -t react -s tailwind --with-tests
```

这个命令会：
- 创建一个名为 `Button` 的 React 组件
- 使用 Tailwind CSS 作为样式方案
- 自动生成测试文件

## 第二步：生成测试文件

为现有文件生成测试：

```bash
fcopilot test -t src/components/Button.tsx -f jest
```

## 第三步：生成文档

为代码生成文档：

```bash
fcopilot docs -t src/components/Button.tsx -f markdown
```

## 交互式模式

如果不提供参数，CLI 会进入交互式模式：

```bash
fcopilot component
```

然后按照提示输入信息。

## VS Code 扩展

1. 在 VS Code 中打开项目
2. 右键点击文件夹
3. 选择 "Frontend Copilot: 生成组件"
4. 按照提示操作

## Web 界面

1. 启动开发服务器：

```bash
cd packages/web-interface
pnpm dev
```

2. 在浏览器中打开 `http://localhost:3000`
3. 使用各种工具

## 下一步

- 查看 [组件生成器文档](../features/component-generator.md)
- 了解 [CLI 使用指南](../guides/cli-usage.md)
- 探索 [示例项目](../../examples/)
