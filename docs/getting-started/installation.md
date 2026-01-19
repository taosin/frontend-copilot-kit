# 安装指南

## 系统要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0 (推荐) 或 npm/yarn

## 安装方式

### 全局安装 CLI

```bash
# 使用 pnpm
pnpm add -g @frontend-copilot-kit/cli

# 使用 npm
npm install -g @frontend-copilot-kit/cli

# 使用 yarn
yarn global add @frontend-copilot-kit/cli
```

### 本地安装

```bash
# 在项目中使用
pnpm add -D @frontend-copilot-kit/cli
```

### VS Code 扩展

1. 打开 VS Code
2. 进入扩展市场
3. 搜索 "Frontend Copilot Kit"
4. 点击安装

或者从命令行安装：

```bash
code --install-extension frontend-copilot-kit.vscode-extension
```

### Web 界面

Web 界面包含在项目中，可以直接使用：

```bash
cd packages/web-interface
pnpm install
pnpm dev
```

## 验证安装

```bash
# 检查 CLI 版本
fcopilot --version

# 查看帮助信息
fcopilot --help
```

## 卸载

```bash
# 卸载 CLI
pnpm remove -g @frontend-copilot-kit/cli
```

## 故障排除

### 命令未找到

如果 `fcopilot` 命令未找到，请检查：

1. Node.js 是否正确安装
2. 全局 bin 目录是否在 PATH 中
3. 尝试使用 `npx @frontend-copilot-kit/cli` 运行

### 权限问题

在某些系统上可能需要使用 `sudo`：

```bash
sudo pnpm add -g @frontend-copilot-kit/cli
```
