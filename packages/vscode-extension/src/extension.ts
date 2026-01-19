import * as vscode from 'vscode';
import { componentGenerator } from './commands/component-generator';
import { testGenerator } from './commands/test-generator';
import { codeRefactor } from './commands/code-refactor';
import { docsGenerator } from './commands/docs-generator';

export function activate(context: vscode.ExtensionContext) {
  console.log('Frontend Copilot Kit 扩展已激活');

  // 注册命令
  const generateComponentCommand = vscode.commands.registerCommand(
    'frontend-copilot-kit.generateComponent',
    async (uri?: vscode.Uri) => {
      await componentGenerator(uri);
    }
  );

  const generateTestCommand = vscode.commands.registerCommand(
    'frontend-copilot-kit.generateTest',
    async (uri?: vscode.Uri) => {
      await testGenerator(uri);
    }
  );

  const refactorCodeCommand = vscode.commands.registerCommand(
    'frontend-copilot-kit.refactorCode',
    async (uri?: vscode.Uri) => {
      await codeRefactor(uri);
    }
  );

  const generateDocsCommand = vscode.commands.registerCommand(
    'frontend-copilot-kit.generateDocs',
    async (uri?: vscode.Uri) => {
      await docsGenerator(uri);
    }
  );

  context.subscriptions.push(
    generateComponentCommand,
    generateTestCommand,
    refactorCodeCommand,
    generateDocsCommand
  );
}

export function deactivate() {}
