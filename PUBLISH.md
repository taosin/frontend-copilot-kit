# 发布指南

## 📦 包名和命令

- **npm 包名**: `frontend-copilot`
- **用户使用的命令**: `frontend-copilot`
- **项目名称**: `frontend-copilot-kit` (仅用于 GitHub 仓库名)

## 🚀 发布步骤

### 1. 准备工作

确保所有代码已提交并测试通过：

```bash
# 检查代码
pnpm lint
pnpm test

# 构建所有包
pnpm build
```

### 2. 更新版本号

在 `packages/cli/package.json` 中更新版本号：

```json
{
  "name": "frontend-copilot",
  "version": "0.1.0",  // 更新版本号，如 0.1.1, 0.2.0 等
  ...
}
```

### 3. 构建 CLI 包

```bash
cd packages/cli
pnpm build
```

确保 `dist/index.js` 文件已生成。

### 4. 检查 package.json 配置

确保 `packages/cli/package.json` 包含：

```json
{
  "name": "frontend-copilot",
  "version": "0.1.0",
  "bin": {
    "frontend-copilot": "./dist/index.js"
  },
  "files": [
    "dist",
    "package.json",
    "README.md"
  ],
  "keywords": [
    "frontend",
    "component",
    "generator",
    "cli",
    "react",
    "vue",
    "svelte"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/frontend-copilot-kit.git"
  }
}
```

### 5. 发布到 npm

#### 首次发布

```bash
cd packages/cli

# 登录 npm（如果还没登录）
npm login

# 发布
npm publish --access public
```

#### 后续发布

```bash
cd packages/cli

# 更新版本号后发布
npm publish
```

### 6. 验证发布

发布后，用户可以这样使用：

```bash
# 使用 npx（推荐，无需安装）
npx frontend-copilot component "用户登录表单"

# 或全局安装后使用
npm install -g frontend-copilot
frontend-copilot component "用户登录表单"
```

## 📝 版本号规范

遵循 [语义化版本](https://semver.org/lang/zh-CN/)：

- **主版本号（MAJOR）**: 不兼容的 API 修改
- **次版本号（MINOR）**: 向下兼容的功能性新增
- **修订号（PATCH）**: 向下兼容的问题修正

示例：
- `0.1.0` → `0.1.1` (bug 修复)
- `0.1.0` → `0.2.0` (新功能)
- `0.1.0` → `1.0.0` (重大更新)

## 🔧 发布前检查清单

- [ ] 所有测试通过
- [ ] 代码已构建 (`pnpm build`)
- [ ] 版本号已更新
- [ ] `dist/index.js` 文件存在
- [ ] `package.json` 中的 `files` 字段正确
- [ ] README 文档已更新
- [ ] CHANGELOG 已更新（如果有）

## 🌐 用户使用方式

### 方式 1: 使用 npx（推荐）

```bash
npx frontend-copilot component "用户登录表单"
npx frontend-copilot test ./src/components/LoginForm.vue
```

### 方式 2: 全局安装

```bash
npm install -g frontend-copilot

# 然后直接使用
frontend-copilot component "用户登录表单"
frontend-copilot test ./src/components/LoginForm.vue
```

### 方式 3: 项目本地安装

```bash
npm install -D frontend-copilot

# 在 package.json 中添加脚本
{
  "scripts": {
    "generate:component": "frontend-copilot component"
  }
}
```

## ⚠️ 注意事项

1. **包名唯一性**: 确保 `frontend-copilot` 这个包名在 npm 上可用
2. **作用域包**: 如果想使用作用域包（如 `@your-org/frontend-copilot`），需要修改包名
3. **依赖处理**: 确保 `@frontend-copilot-kit/shared` 依赖在发布前已处理（可能需要打包或发布为独立包）

## 🔄 处理 workspace 依赖

由于使用了 workspace 依赖 (`@frontend-copilot-kit/shared`)，发布前需要：

### 选项 1: 将 shared 也发布为独立包（推荐）

```bash
# 1. 先发布 shared 包
cd packages/shared
pnpm build
npm publish --access public

# 2. 更新 CLI 的依赖版本
cd ../cli
# 在 package.json 中将 workspace:* 改为具体版本
# "@frontend-copilot-kit/shared": "^0.1.0"

# 3. 然后发布 CLI
pnpm build
npm publish --access public
```

### 选项 2: 将 shared 代码打包进 CLI

修改构建脚本，使用打包工具（如 esbuild、rollup）将 shared 代码直接打包进 CLI 的 dist 目录，这样就不需要单独发布 shared 包。

### 选项 3: 使用 npm pack（临时方案）

```bash
# 在 shared 目录打包
cd packages/shared
pnpm build
npm pack

# 在 CLI 目录安装本地包
cd ../cli
npm install ../shared/frontend-copilot-kit-shared-0.1.0.tgz

# 然后发布
pnpm build
npm publish --access public
```

## 📚 相关资源

- [npm 发布文档](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [语义化版本](https://semver.org/)
- [npm 包最佳实践](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
