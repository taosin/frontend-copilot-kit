#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { componentGenerator } from './commands/component-generator.js';
import { testGenerator } from './commands/test-generator.js';
import { codeRefactor } from './commands/code-refactor.js';
import { docsGenerator } from './commands/docs-generator.js';

const program = new Command();

program
  .name('frontend-copilot')
  .description('AI-powered frontend development toolkit')
  .version('0.1.0');

// 组件生成器命令 - 支持自然语言描述
program
  .command('component')
  .alias('c')
  .description('生成前端组件（支持自然语言描述）')
  .argument('[description]', '组件描述，例如："用户登录表单"')
  .option('-n, --name <name>', '组件名称（如果提供描述，会自动提取）')
  .option('-t, --type <type>', '框架类型 (react|vue|svelte)', 'react')
  .option('-s, --style <style>', '样式方案 (css|scss|tailwind)', 'css')
  .option('--with-tests', '包含测试文件')
  .option('-o, --output <dir>', '输出目录', './src/components')
  .action(async (description, options) => {
    await componentGenerator({ description, ...options });
  });

// 测试生成器命令 - 支持直接传入文件路径
program
  .command('test')
  .alias('t')
  .description('生成测试文件')
  .argument('[target]', '目标文件路径，例如: ./src/components/LoginForm.vue')
  .option('-f, --framework <framework>', '测试框架 (jest|vitest|mocha)', 'vitest')
  .option('--type <type>', '测试类型 (unit|integration|e2e)', 'unit')
  .action(async (target, options) => {
    await testGenerator({ target, ...options });
  });

// 代码重构命令
program
  .command('refactor')
  .alias('r')
  .description('代码重构助手')
  .option('-t, --target <file>', '目标文件路径')
  .option('-o, --operation <operation>', '重构操作 (extract|inline|rename|move)')
  .action(codeRefactor);

// 文档生成器命令
program
  .command('docs')
  .alias('d')
  .description('生成代码文档')
  .option('-t, --target <file>', '目标文件路径')
  .option('-f, --format <format>', '文档格式 (markdown|jsdoc|tsdoc)', 'markdown')
  .option('-o, --output <file>', '输出文件路径')
  .action(docsGenerator);

program.parse();
