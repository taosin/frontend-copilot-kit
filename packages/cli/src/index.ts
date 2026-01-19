#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { componentGenerator } from './commands/component-generator.js';
import { testGenerator } from './commands/test-generator.js';
import { codeRefactor } from './commands/code-refactor.js';
import { docsGenerator } from './commands/docs-generator.js';

const program = new Command();

program
  .name('fcopilot')
  .description('AI-powered frontend development toolkit')
  .version('0.1.0');

// 组件生成器命令
program
  .command('component')
  .alias('c')
  .description('生成前端组件')
  .option('-n, --name <name>', '组件名称')
  .option('-t, --type <type>', '框架类型 (react|vue|svelte|angular)', 'react')
  .option('-s, --style <style>', '样式方案 (css|scss|styled-components|tailwind)', 'css')
  .option('--with-tests', '包含测试文件')
  .option('--with-storybook', '包含 Storybook 配置')
  .option('-o, --output <dir>', '输出目录', './src/components')
  .action(componentGenerator);

// 测试生成器命令
program
  .command('test')
  .alias('t')
  .description('生成测试文件')
  .option('-t, --target <file>', '目标文件路径')
  .option('-f, --framework <framework>', '测试框架 (jest|vitest|mocha)', 'jest')
  .option('--type <type>', '测试类型 (unit|integration|e2e)', 'unit')
  .action(testGenerator);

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
