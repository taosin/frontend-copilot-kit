import chalk from 'chalk';
import inquirer from 'inquirer';
import { TestConfig, FileSystem } from '@frontend-copilot-kit/shared';
import path from 'path';
import fs from 'fs/promises';

export async function testGenerator(options: Partial<TestConfig & { target: string }>) {
  console.log(chalk.blue('🧪 测试生成器\n'));

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'target',
      message: '目标文件路径:',
      default: options.target,
      validate: async (input: string) => {
        if (!input || input.trim().length === 0) {
          return '目标文件路径不能为空';
        }
        const exists = await FileSystem.exists(input);
        if (!exists) {
          return '文件不存在';
        }
        return true;
      },
    },
    {
      type: 'list',
      name: 'framework',
      message: '选择测试框架:',
      choices: ['jest', 'vitest', 'mocha'],
      default: options.framework || 'jest',
    },
    {
      type: 'list',
      name: 'type',
      message: '测试类型:',
      choices: ['unit', 'integration', 'e2e'],
      default: options.type || 'unit',
    },
  ]);

  const config: TestConfig = {
    target: answers.target,
    framework: answers.framework,
    type: answers.type,
  };

  await generateTest(config);

  console.log(chalk.green(`\n✅ 测试文件生成成功!`));
}

async function generateTest(config: TestConfig) {
  const targetPath = config.target;
  const targetContent = await FileSystem.readFile(targetPath);
  const targetName = path.basename(targetPath, path.extname(targetPath));
  const targetDir = path.dirname(targetPath);

  // 根据测试框架生成不同的测试文件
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
