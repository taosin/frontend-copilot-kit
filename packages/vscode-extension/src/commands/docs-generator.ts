import * as vscode from 'vscode';
import { DocsConfig, FileSystem, CodeParser } from '@frontend-copilot-kit/shared';
import * as path from 'path';

export async function docsGenerator(uri?: vscode.Uri) {
  const targetFile = uri?.fsPath;
  
  if (!targetFile) {
    vscode.window.showErrorMessage('请先选择一个文件');
    return;
  }

  const format = await vscode.window.showQuickPick(
    ['markdown', 'jsdoc', 'tsdoc'],
    { placeHolder: '选择文档格式' }
  );

  if (!format) {
    return;
  }

  const outputPath = await vscode.window.showInputBox({
    prompt: '输出文件路径 (留空则自动生成)',
    value: generateOutputPath(targetFile, format),
  });

  const config: DocsConfig = {
    target: targetFile,
    format: format as any,
    output: outputPath || generateOutputPath(targetFile, format),
  };

  try {
    await generateDocs(config);
    vscode.window.showInformationMessage(`文档生成成功: ${config.output}`);
  } catch (error: any) {
    vscode.window.showErrorMessage(`生成失败: ${error.message}`);
  }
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
