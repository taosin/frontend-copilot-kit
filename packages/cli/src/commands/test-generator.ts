import chalk from 'chalk';
import inquirer from 'inquirer';
import { TestConfig, FileSystem } from '@frontend-copilot-kit/shared';
import path from 'path';
import fs from 'fs/promises';

export async function testGenerator(options: Partial<TestConfig & { target?: string }>) {
  console.log(chalk.blue('🧪 测试生成器\n'));

  let target = options.target;
  let framework = (options.framework || 'vitest') as 'jest' | 'vitest' | 'mocha';
  let testType = (options.type || 'unit') as 'unit' | 'integration' | 'e2e';

  // 如果没有提供目标文件，进入交互式模式
  if (!target) {
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'target',
        message: '目标文件路径:',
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
        choices: ['vitest', 'jest', 'mocha'],
        default: framework,
      },
      {
        type: 'list',
        name: 'type',
        message: '测试类型:',
        choices: ['unit', 'integration', 'e2e'],
        default: testType,
      },
    ]);

    target = answers.target;
    framework = answers.framework;
    testType = answers.type;
  } else {
    // 验证文件是否存在
    const exists = await FileSystem.exists(target);
    if (!exists) {
      console.log(chalk.red(`❌ 错误: 文件 ${target} 不存在\n`));
      return;
    }
  }

  const config: TestConfig = {
    target: target!,
    framework: framework,
    type: testType,
  };

  await generateTest(config);

  console.log(chalk.green(`\n✅ 测试文件生成成功!`));
}

async function generateTest(config: TestConfig) {
  const targetPath = config.target;
  const targetContent = await FileSystem.readFile(targetPath);
  const targetExt = path.extname(targetPath);
  const targetName = path.basename(targetPath, targetExt);
  const targetDir = path.dirname(targetPath);

  // 检测文件类型
  const isVue = targetExt === '.vue';
  const isSvelte = targetExt === '.svelte';
  const isReact = targetExt === '.tsx' || targetExt === '.jsx';

  // 根据测试框架和文件类型生成不同的测试文件
  let testContent = '';
  let testExt = '.test.ts';
  
  if (isVue || isSvelte) {
    testExt = '.test.ts';
  } else if (isReact) {
    testExt = config.framework === 'vitest' ? '.test.ts' : '.test.tsx';
  }
  
  const testPath = path.join(targetDir, `${targetName}${testExt}`);

  if (config.framework === 'jest') {
    testContent = generateJestTest(targetName, targetContent, config, { isVue, isSvelte, isReact });
  } else if (config.framework === 'vitest') {
    testContent = generateVitestTest(targetName, targetContent, config, { isVue, isSvelte, isReact });
  } else if (config.framework === 'mocha') {
    testContent = generateMochaTest(targetName, targetContent, config, { isVue, isSvelte, isReact });
  }

  await FileSystem.writeFile(testPath, testContent);
}

function generateJestTest(
  componentName: string,
  sourceCode: string,
  config: TestConfig,
  fileInfo: { isVue: boolean; isSvelte: boolean; isReact: boolean }
): string {
  if (fileInfo.isVue) {
    return `import { describe, it, expect } from '@jest/globals';
import { mount } from '@vue/test-utils';
import ${componentName} from './${componentName}.vue';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const wrapper = mount(${componentName});
    expect(wrapper.exists()).toBe(true);
  });

  // 添加更多测试用例
});
`;
  } else if (fileInfo.isSvelte) {
    return `import { describe, it, expect } from '@jest/globals';
import { render } from '@testing-library/svelte';
import ${componentName} from './${componentName}.svelte';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const { container } = render(${componentName});
    expect(container).toBeTruthy();
  });

  // 添加更多测试用例
});
`;
  } else {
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
}

function generateVitestTest(
  componentName: string,
  sourceCode: string,
  config: TestConfig,
  fileInfo: { isVue: boolean; isSvelte: boolean; isReact: boolean }
): string {
  if (fileInfo.isVue) {
    return `import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import ${componentName} from './${componentName}.vue';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const wrapper = mount(${componentName});
    expect(wrapper.exists()).toBe(true);
  });

  // 添加更多测试用例
});
`;
  } else if (fileInfo.isSvelte) {
    return `import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import ${componentName} from './${componentName}.svelte';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const { container } = render(${componentName});
    expect(container).toBeTruthy();
  });

  // 添加更多测试用例
});
`;
  } else {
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
}

function generateMochaTest(
  componentName: string,
  sourceCode: string,
  config: TestConfig,
  fileInfo: { isVue: boolean; isSvelte: boolean; isReact: boolean }
): string {
  if (fileInfo.isVue) {
    return `import { expect } from 'chai';
import { mount } from '@vue/test-utils';
import ${componentName} from './${componentName}.vue';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const wrapper = mount(${componentName});
    expect(wrapper.exists()).to.be.true;
  });

  // 添加更多测试用例
});
`;
  } else if (fileInfo.isSvelte) {
    return `import { expect } from 'chai';
import { render } from '@testing-library/svelte';
import ${componentName} from './${componentName}.svelte';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    const { container } = render(${componentName});
    expect(container).to.exist;
  });

  // 添加更多测试用例
});
`;
  } else {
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
}
