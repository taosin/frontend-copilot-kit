import chalk from "chalk";
import inquirer from "inquirer";
import { ComponentConfig, FileSystem } from "@frontend-copilot-kit/shared";
import path from "path";
import {
  matchTemplate,
  extractComponentName,
} from "../utils/component-templates.js";

export async function componentGenerator(
  options: Partial<ComponentConfig & { output: string; description?: string }>
) {
  console.log(chalk.blue("🚀 组件生成器\n"));

  let description = options.description;
  let componentName = options.name;
  let framework = (options.type || "react") as "react" | "vue" | "svelte";
  let style = (options.style || "css") as "css" | "scss" | "tailwind";

  // 如果提供了描述，尝试匹配模板
  if (description) {
    const template = matchTemplate(description);
    if (!componentName) {
      componentName = extractComponentName(description);
    }

    if (template) {
      console.log(chalk.green(`✓ 识别到组件类型: ${description}\n`));
    } else {
      console.log(chalk.yellow(`⚠ 未找到匹配的模板，将生成基础组件\n`));
    }
  }

  // 如果没有提供足够信息，进入交互式模式
  if (!componentName || !description) {
    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "description",
        message: '组件描述（例如："用户登录表单"）:',
        default: description,
        validate: (input: string) => {
          if (!input || input.trim().length === 0) {
            return "组件描述不能为空";
          }
          return true;
        },
      },
      {
        type: "list",
        name: "type",
        message: "选择框架:",
        choices: ["react", "vue", "svelte"],
        default: framework,
      },
      {
        type: "list",
        name: "style",
        message: "选择样式方案:",
        choices: ["css", "scss", "tailwind"],
        default: style,
      },
      {
        type: "confirm",
        name: "withTests",
        message: "是否包含测试文件?",
        default: options.withTests || false,
      },
    ]);

    description = answers.description;
    componentName = extractComponentName(description);
    framework = answers.type;
    style = answers.style;
  }

  const config: ComponentConfig = {
    name: componentName!,
    type: framework,
    style: style,
    withTests: options.withTests || false,
    withStorybook: false, // MVP 版本暂不支持
  };

  const outputDir = options.output || "./src/components";
  await generateComponent(config, outputDir, description!);

  console.log(chalk.green(`\n✅ 组件 ${config.name} 生成成功!`));
  console.log(chalk.cyan(`📁 位置: ${path.join(outputDir, config.name)}\n`));
}

async function generateComponent(
  config: ComponentConfig,
  outputDir: string,
  description?: string
) {
  const componentDir = path.join(outputDir, config.name);
  const componentName =
    config.name.charAt(0).toUpperCase() + config.name.slice(1);

  // 尝试匹配模板
  const template = description ? matchTemplate(description) : null;

  // 生成组件文件
  let componentContent: string;
  if (template) {
    componentContent = template.component(
      componentName,
      config.type as "react" | "vue" | "svelte",
      config.style
    );
  } else {
    componentContent = generateComponentContent(config, componentName);
  }

  const componentExt =
    config.type === "vue"
      ? ".vue"
      : config.type === "svelte"
      ? ".svelte"
      : ".tsx";
  const componentPath = path.join(
    componentDir,
    `${componentName}${componentExt}`
  );

  await FileSystem.writeFile(componentPath, componentContent);

  // 生成样式文件（如果不是 tailwind 且不是 Vue/Svelte 单文件组件）
  if (
    config.style !== "tailwind" &&
    config.type !== "vue" &&
    config.type !== "svelte"
  ) {
    const styleExt = config.style === "scss" ? ".scss" : ".css";
    const stylePath = path.join(componentDir, `${componentName}${styleExt}`);
    const styleContent = generateStyleContent(config, componentName);
    await FileSystem.writeFile(stylePath, styleContent);
  }

  // 生成测试文件
  if (config.withTests) {
    const testExt =
      config.type === "vue"
        ? ".test.ts"
        : config.type === "svelte"
        ? ".test.ts"
        : ".test.tsx";
    const testPath = path.join(componentDir, `${componentName}${testExt}`);
    const testContent = generateTestContent(config, componentName);
    await FileSystem.writeFile(testPath, testContent);
  }

  // 生成 index 文件
  const indexPath = path.join(componentDir, "index.ts");
  const indexContent = `export { default } from './${componentName}';\n`;
  await FileSystem.writeFile(indexPath, indexContent);
}

function generateComponentContent(
  config: ComponentConfig,
  componentName: string
): string {
  if (config.type === "react") {
    return generateReactComponent(config, componentName);
  } else if (config.type === "vue") {
    return generateVueComponent(config, componentName);
  } else if (config.type === "svelte") {
    return generateSvelteComponent(config, componentName);
  }
  return "";
}

function generateReactComponent(
  config: ComponentConfig,
  componentName: string
): string {
  const styleImport =
    config.style === "tailwind"
      ? ""
      : `import './${componentName}.${config.style}';`;

  return `${styleImport}
import React from 'react';

interface ${componentName}Props {
  // 添加 props 类型定义
}

const ${componentName} = (props: ${componentName}Props) => {
  return (
    <div className="${config.style === "tailwind" ? "p-4" : "container"}">
      <h1>${componentName}</h1>
    </div>
  );
};

export default ${componentName};
`;
}

function generateVueComponent(
  config: ComponentConfig,
  componentName: string
): string {
  return `<template>
  <div class="container">
    <h1>${componentName}</h1>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
</script>

<style scoped lang="${config.style === "scss" ? "scss" : "css"}">
.container {
  padding: 1rem;
}
</style>
`;
}

function generateStyleContent(
  config: ComponentConfig,
  componentName: string
): string {
  return `.container {
  padding: 1rem;
}
`;
}

function generateTestContent(
  config: ComponentConfig,
  componentName: string
): string {
  return `import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    render(<${componentName} />);
    expect(screen.getByText('${componentName}')).toBeInTheDocument();
  });
});
`;
}

function generateSvelteComponent(
  config: ComponentConfig,
  componentName: string
): string {
  return `<script lang="ts">
  // ${componentName} 组件
</script>

<div class="${config.style === "tailwind" ? "p-4" : "container"}">
  <h1>${componentName}</h1>
</div>

<style>
  .container {
    padding: 1rem;
  }
</style>
`;
}
