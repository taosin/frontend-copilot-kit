import chalk from 'chalk';
import inquirer from 'inquirer';
import { DocsConfig, FileSystem, CodeParser } from '@frontend-copilot-kit/shared';
import path from 'path';

export async function docsGenerator(options: Partial<DocsConfig & { target: string; format: string; output: string }>) {
  console.log(chalk.blue('📚 文档生成器\n'));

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
      name: 'format',
      message: '文档格式:',
      choices: ['markdown', 'jsdoc', 'tsdoc'],
      default: options.format || 'markdown',
    },
    {
      type: 'input',
      name: 'output',
      message: '输出文件路径 (留空则自动生成):',
      default: options.output || '',
    },
  ]);

  const config: DocsConfig = {
    target: answers.target,
    format: answers.format as 'markdown' | 'jsdoc' | 'tsdoc',
    output: answers.output || generateOutputPath(answers.target, answers.format),
  };

  await generateDocs(config);

  console.log(chalk.green(`\n✅ 文档生成成功: ${config.output}`));
}

function generateOutputPath(targetPath: string, format: string): string {
  const dir = path.dirname(targetPath);
  const name = path.basename(targetPath, path.extname(targetPath));
  const ext = format === 'markdown' ? '.md' : '.ts';
  return path.join(dir, `${name}.docs${ext}`);
}

async function generateDocs(config: DocsConfig) {
  const content = await FileSystem.readFile(config.target);
  const parsed = CodeParser.parseComponent(content);
  const fileName = path.basename(config.target);

  let docsContent = '';

  switch (config.format) {
    case 'markdown':
      docsContent = generateMarkdownDocs(fileName, content, parsed);
      break;
    case 'jsdoc':
      docsContent = generateJSDocDocs(fileName, content, parsed);
      break;
    case 'tsdoc':
      docsContent = generateTSDocDocs(fileName, content, parsed);
      break;
  }

  await FileSystem.writeFile(config.output!, docsContent);
}

function generateMarkdownDocs(fileName: string, content: string, parsed: any): string {
  return `# ${fileName}

## 概述

自动生成的文档

## 导入

\`\`\`
${parsed.imports.map((imp: string) => `import ... from '${imp}';`).join('\n')}
\`\`\`

## 导出

${parsed.exports.map((exp: string) => `- \`${exp}\``).join('\n')}

## 代码

\`\`\`typescript
${content}
\`\`\`
`;
}

function generateJSDocDocs(fileName: string, content: string, parsed: any): string {
  return `/**
 * @fileoverview ${fileName}
 * @module ${fileName}
 */

${parsed.exports.map((exp: string) => `/**
 * ${exp}
 * @description 自动生成的文档
 */
export function ${exp}() {
  // 实现
}
`).join('\n')}
`;
}

function generateTSDocDocs(fileName: string, content: string, parsed: any): string {
  return `/**
 * @file ${fileName}
 * @packageDocumentation
 */

${parsed.exports.map((exp: string) => `/**
 * ${exp}
 * @remarks 自动生成的文档
 */
export function ${exp}(): void {
  // 实现
}
`).join('\n')}
`;
}
