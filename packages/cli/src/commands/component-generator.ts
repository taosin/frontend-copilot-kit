import chalk from 'chalk';
import inquirer from 'inquirer';
import { ComponentConfig, FileSystem, TemplateEngine } from '@frontend-copilot-kit/shared';
import path from 'path';

export async function componentGenerator(options: Partial<ComponentConfig & { output: string }>) {
  console.log(chalk.blue('🚀 组件生成器\n'));

  // 交互式收集信息
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'name',
      message: '组件名称:',
      default: options.name,
      validate: (input: string) => {
        if (!input || input.trim().length === 0) {
          return '组件名称不能为空';
        }
        return true;
      },
    },
    {
      type: 'list',
      name: 'type',
      message: '选择框架:',
      choices: ['react', 'vue', 'svelte', 'angular'],
      default: options.type || 'react',
    },
    {
      type: 'list',
      name: 'style',
      message: '选择样式方案:',
      choices: ['css', 'scss', 'styled-components', 'tailwind'],
      default: options.style || 'css',
    },
    {
      type: 'confirm',
      name: 'withTests',
      message: '是否包含测试文件?',
      default: options.withTests || false,
    },
    {
      type: 'confirm',
      name: 'withStorybook',
      message: '是否包含 Storybook 配置?',
      default: options.withStorybook || false,
    },
  ]);

  const config: ComponentConfig = {
    name: answers.name,
    type: answers.type,
    style: answers.style,
    withTests: answers.withTests,
    withStorybook: answers.withStorybook,
  };

  const outputDir = options.output || './src/components';
  await generateComponent(config, outputDir);

  console.log(chalk.green(`\n✅ 组件 ${config.name} 生成成功!`));
}

async function generateComponent(config: ComponentConfig, outputDir: string) {
  const componentDir = path.join(outputDir, config.name);
  const componentName = config.name.charAt(0).toUpperCase() + config.name.slice(1);

  // 生成组件文件
  const componentContent = generateComponentContent(config, componentName);
  const componentExt = config.type === 'vue' ? '.vue' : '.tsx';
  const componentPath = path.join(componentDir, `${componentName}${componentExt}`);
  
  await FileSystem.writeFile(componentPath, componentContent);

  // 生成样式文件
  if (config.style !== 'styled-components' && config.style !== 'tailwind') {
    const styleExt = config.style === 'scss' ? '.scss' : '.css';
    const stylePath = path.join(componentDir, `${componentName}${styleExt}`);
    const styleContent = generateStyleContent(config, componentName);
    await FileSystem.writeFile(stylePath, styleContent);
  }

  // 生成测试文件
  if (config.withTests) {
    const testPath = path.join(componentDir, `${componentName}.test.tsx`);
    const testContent = generateTestContent(config, componentName);
    await FileSystem.writeFile(testPath, testContent);
  }

  // 生成 Storybook 文件
  if (config.withStorybook) {
    const storyPath = path.join(componentDir, `${componentName}.stories.tsx`);
    const storyContent = generateStoryContent(config, componentName);
    await FileSystem.writeFile(storyPath, storyContent);
  }

  // 生成 index 文件
  const indexPath = path.join(componentDir, 'index.ts');
  const indexContent = `export { default } from './${componentName}';\n`;
  await FileSystem.writeFile(indexPath, indexContent);
}

function generateComponentContent(config: ComponentConfig, componentName: string): string {
  if (config.type === 'react') {
    return generateReactComponent(config, componentName);
  } else if (config.type === 'vue') {
    return generateVueComponent(config, componentName);
  }
  // 其他框架的模板...
  return '';
}

function generateReactComponent(config: ComponentConfig, componentName: string): string {
  const styleImport = config.style === 'styled-components'
    ? "import styled from 'styled-components';"
    : config.style === 'tailwind'
    ? ''
    : `import './${componentName}.${config.style}';`;

  return `${styleImport}

interface ${componentName}Props {
  // 添加 props 类型定义
}

const ${componentName} = (props: ${componentName}Props) => {
  return (
    <div className="${config.style === 'tailwind' ? 'p-4' : 'container'}">
      <h1>${componentName}</h1>
    </div>
  );
};

export default ${componentName};
`;
}

function generateVueComponent(config: ComponentConfig, componentName: string): string {
  return `<template>
  <div class="container">
    <h1>${componentName}</h1>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
</script>

<style scoped lang="${config.style === 'scss' ? 'scss' : 'css'}">
.container {
  padding: 1rem;
}
</style>
`;
}

function generateStyleContent(config: ComponentConfig, componentName: string): string {
  return `.container {
  padding: 1rem;
}
`;
}

function generateTestContent(config: ComponentConfig, componentName: string): string {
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

function generateStoryContent(config: ComponentConfig, componentName: string): string {
  return `import type { Meta, StoryObj } from '@storybook/react';
import ${componentName} from './${componentName}';

const meta: Meta<typeof ${componentName}> = {
  title: 'Components/${componentName}',
  component: ${componentName},
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ${componentName}>;

export const Default: Story = {
  args: {},
};
`;
}
