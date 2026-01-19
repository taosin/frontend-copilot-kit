import * as vscode from 'vscode';
import { RefactorConfig, FileSystem } from '@frontend-copilot-kit/shared';
import * as path from 'path';
import * as fs from 'fs/promises';

export async function codeRefactor(uri?: vscode.Uri) {
  const targetFile = uri?.fsPath;
  
  if (!targetFile) {
    vscode.window.showErrorMessage('请先选择一个文件');
    return;
  }

  const operation = await vscode.window.showQuickPick(
    [
      { label: '提取函数/组件', value: 'extract' },
      { label: '内联函数/变量', value: 'inline' },
      { label: '重命名', value: 'rename' },
      { label: '移动文件', value: 'move' },
    ],
    { placeHolder: '选择重构操作' }
  );

  if (!operation) {
    return;
  }

  const config: RefactorConfig = {
    target: targetFile,
    operation: operation.value as any,
  };

  try {
    switch (config.operation) {
      case 'extract':
        await handleExtract(config);
        break;
      case 'inline':
        await handleInline(config);
        break;
      case 'rename':
        await handleRename(config);
        break;
      case 'move':
        await handleMove(config);
        break;
    }
    vscode.window.showInformationMessage('重构完成!');
  } catch (error: any) {
    vscode.window.showErrorMessage(`重构失败: ${error.message}`);
  }
}

async function handleExtract(config: RefactorConfig) {
  vscode.window.showInformationMessage('提取功能：请先选择代码片段');
}

async function handleInline(config: RefactorConfig) {
  vscode.window.showInformationMessage('内联功能开发中...');
}

async function handleRename(config: RefactorConfig) {
  const newName = await vscode.window.showInputBox({
    prompt: '新的名称',
    validateInput: (value) => {
      if (!value || value.trim().length === 0) {
        return '新名称不能为空';
      }
      return null;
    },
  });

  if (!newName) {
    return;
  }

  const content = await FileSystem.readFile(config.target);
  const oldName = path.basename(config.target, path.extname(config.target));
  const newContent = content.replace(new RegExp(oldName, 'g'), newName);
  await FileSystem.writeFile(config.target, newContent);

  vscode.window.showInformationMessage(`已将 ${oldName} 重命名为 ${newName}`);
}

async function handleMove(config: RefactorConfig) {
  const newPath = await vscode.window.showInputBox({
    prompt: '新文件路径',
    validateInput: (value) => {
      if (!value || value.trim().length === 0) {
        return '新路径不能为空';
      }
      return null;
    },
  });

  if (!newPath) {
    return;
  }

  const content = await FileSystem.readFile(config.target);
  await FileSystem.writeFile(newPath, content);
  await fs.unlink(config.target);

  vscode.window.showInformationMessage(`已将文件移动到 ${newPath}`);
}
