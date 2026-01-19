import * as vscode from 'vscode';
import { ComponentConfig, FileSystem, TemplateEngine } from '@frontend-copilot-kit/shared';
import * as path from 'path';
import * as fs from 'fs/promises';

export async function componentGenerator(uri?: vscode.Uri) {
  const targetDir = uri?.fsPath || vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
  
  if (!targetDir) {
    vscode.window.showErrorMessage('请先打开一个工作区');
    return;
  }

  // 收集组件信息
  const name = await vscode.window.showInputBox({
    prompt: '组件名称',
    validateInput: (value) => {
      if (!value || value.trim().length === 0) {
        return '组件名称不能为空';
      }
      return null;
    },
  });

  if (!name) {
    return;
  }

  const type = await vscode.window.showQuickPick(
    ['react', 'vue', 'svelte', 'angular'],
    { placeHolder: '选择框架类型' }
  );

  if (!type) {
    return;
  }

  const style = await vscode.window.showQuickPick(
    ['css', 'scss', 'styled-components', 'tailwind'],
    { placeHolder: '选择样式方案' }
  );

  if (!style) {
    return;
  }

  const withTests = await vscode.window.showQuickPick(['是', '否'], {
    placeHolder: '是否包含测试文件?',
  });

  const config: ComponentConfig = {
    name: name,
    type: type as any,
    style: style as any,
    withTests: withTests === '是',
    withStorybook: false,
  };

  try {
    await generateComponent(config, targetDir);
    vscode.window.showInformationMessage(`组件 ${name} 生成成功!`);
  } catch (error: any) {
    vscode.window.showErrorMessage(`生成失败: ${error.message}`);
  }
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
