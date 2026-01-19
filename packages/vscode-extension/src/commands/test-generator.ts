import * as vscode from 'vscode';
import { TestConfig, FileSystem } from '@frontend-copilot-kit/shared';
import * as path from 'path';

export async function testGenerator(uri?: vscode.Uri) {
  const targetFile = uri?.fsPath;
  
  if (!targetFile) {
    vscode.window.showErrorMessage('请先选择一个文件');
    return;
  }

  const framework = await vscode.window.showQuickPick(
    ['jest', 'vitest', 'mocha'],
    { placeHolder: '选择测试框架' }
  );

  if (!framework) {
    return;
  }

  const testType = await vscode.window.showQuickPick(
    ['unit', 'integration', 'e2e'],
    { placeHolder: '选择测试类型' }
  );

  if (!testType) {
    return;
  }

  const config: TestConfig = {
    target: targetFile,
    framework: framework as any,
    type: testType as any,
  };

  try {
    await generateTest(config);
    vscode.window.showInformationMessage('测试文件生成成功!');
  } catch (error: any) {
    vscode.window.showErrorMessage(`生成失败: ${error.message}`);
  }
}

async function generateTest(config: TestConfig) {
  const targetPath = config.target;
  const targetContent = await FileSystem.readFile(targetPath);
  const targetName = path.basename(targetPath, path.extname(targetPath));
  const targetDir = path.dirname(targetPath);

  let testContent = '';
  const testExt = config.framework === 'vitest' ? '.test.ts' : '.test.tsx';
  const testPath = path.join(targetDir, `${targetName}${testExt}`);

  if (config.framework === 'jest') {
    testContent = generateJestTest(targetName, targetContent, config);
  } else if (config.framework === 'vitest') {
    testContent = generateVitestTest(targetName, targetContent, config);
  } else if (config.framework === 'mocha') {
    testContent = generateMochaTest(targetName, targetContent, config);
  }

  await FileSystem.writeFile(testPath, testContent);
}

function generateJestTest(componentName: string, sourceCode: string, config: TestConfig): string {
  return `import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    render(<${componentName} />);
    // 添加测试断言
  });

  // 添加更多测试用例
});
`;
}

function generateVitestTest(componentName: string, sourceCode: string, config: TestConfig): string {
  return `import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    render(<${componentName} />);
    // 添加测试断言
  });

  // 添加更多测试用例
});
`;
}

function generateMochaTest(componentName: string, sourceCode: string, config: TestConfig): string {
  return `import { expect } from 'chai';
import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    render(<${componentName} />);
    // 添加测试断言
  });

  // 添加更多测试用例
});
`;
}
