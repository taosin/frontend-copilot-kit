# 组件生成器

组件生成器是 Frontend Copilot Kit 的核心功能之一，可以快速生成符合最佳实践的前端组件。

## 支持的功能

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

### 额外选项

- ✅ 自动生成测试文件
- ✅ Storybook 配置
- ✅ TypeScript 支持

## CLI 使用

### 基本用法

```bash
fcopilot component -n Button -t react -s tailwind
```

### 完整选项

```bash
fcopilot component \
  -n Button \
  -t react \
  -s tailwind \
  --with-tests \
  --with-storybook \
  -o ./src/components
```

### 参数说明

- `-n, --name <name>`: 组件名称（必需）
- `-t, --type <type>`: 框架类型（默认: react）
- `-s, --style <style>`: 样式方案（默认: css）
- `--with-tests`: 包含测试文件
- `--with-storybook`: 包含 Storybook 配置
- `-o, --output <dir>`: 输出目录（默认: ./src/components）

## VS Code 扩展

1. 右键点击文件夹
2. 选择 "Frontend Copilot: 生成组件"
3. 按照提示输入信息

## Web 界面

访问 Web 界面，选择"组件生成器"标签，填写表单并生成组件。

## 生成的文件结构

```
Button/
├── Button.tsx          # 组件主文件
├── Button.css          # 样式文件（如果使用 CSS/SCSS）
├── Button.test.tsx     # 测试文件（如果启用）
├── Button.stories.tsx  # Storybook 文件（如果启用）
└── index.ts           # 导出文件
```

## 自定义模板

可以创建自定义模板来满足特定需求。详见 [自定义模板](../advanced/custom-templates.md)。

## 示例

### React + Tailwind CSS

```bash
fcopilot component -n Card -t react -s tailwind --with-tests
```

### Vue + SCSS

```bash
fcopilot component -n Card -t vue -s scss --with-tests
```

## 最佳实践

1. 使用有意义的组件名称
2. 根据项目选择合适的样式方案
3. 始终生成测试文件以确保代码质量
4. 使用 TypeScript 获得更好的类型安全
