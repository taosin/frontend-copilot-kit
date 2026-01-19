/**
 * Shared types and utilities for frontend-copilot-kit
 */

export interface ComponentConfig {
  name: string;
  type: 'react' | 'vue' | 'svelte' | 'angular';
  style: 'css' | 'scss' | 'styled-components' | 'tailwind';
  withTests: boolean;
  withStorybook: boolean;
}

export interface TestConfig {
  framework: 'jest' | 'vitest' | 'mocha';
  type: 'unit' | 'integration' | 'e2e';
  target: string;
}

export interface RefactorConfig {
  target: string;
  operation: 'extract' | 'inline' | 'rename' | 'move';
  options?: Record<string, any>;
}

export interface DocsConfig {
  format: 'markdown' | 'jsdoc' | 'tsdoc';
  target: string;
  output?: string;
}

export interface GeneratorOptions {
  outputDir?: string;
  template?: string;
  overwrite?: boolean;
}

/**
 * 文件系统工具
 */
export class FileSystem {
  static async readFile(path: string): Promise<string> {
    const fs = await import('fs/promises');
    return fs.readFile(path, 'utf-8');
  }

  static async writeFile(path: string, content: string): Promise<void> {
    const fs = await import('fs/promises');
    const pathModule = await import('path');
    const dir = pathModule.dirname(path);
    await fs.mkdir(dir, { recursive: true });
    return fs.writeFile(path, content, 'utf-8');
  }

  static async exists(path: string): Promise<boolean> {
    const fs = await import('fs/promises');
    try {
      await fs.access(path);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * 代码解析工具
 */
export class CodeParser {
  static parseComponent(code: string): {
    imports: string[];
    exports: string[];
    props?: string[];
  } {
    const imports: string[] = [];
    const exports: string[] = [];
    const props: string[] = [];

    // 简单的正则解析（实际应该使用 AST）
    const importRegex = /import\s+.*?\s+from\s+['"](.*?)['"]/g;
    let match;
    while ((match = importRegex.exec(code)) !== null) {
      imports.push(match[1]);
    }

    const exportRegex = /export\s+(?:default\s+)?(?:function|const|class)\s+(\w+)/g;
    while ((match = exportRegex.exec(code)) !== null) {
      exports.push(match[1]);
    }

    return { imports, exports, props };
  }
}

/**
 * 模板引擎
 */
export class TemplateEngine {
  static render(template: string, variables: Record<string, any>): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      return variables[key] ?? '';
    });
  }
}

/**
 * 字符串工具
 */
export class StringUtils {
  /**
   * 将字符串转换为 PascalCase
   */
  static toPascalCase(str: string): string {
    return str
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .split(/[\s_-]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
  }

  /**
   * 将字符串转换为 camelCase
   */
  static toCamelCase(str: string): string {
    const pascal = this.toPascalCase(str);
    return pascal.charAt(0).toLowerCase() + pascal.slice(1);
  }

  /**
   * 将字符串转换为 kebab-case
   */
  static toKebabCase(str: string): string {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/[\s_]+/g, '-')
      .toLowerCase();
  }
}

/**
 * 路径工具
 */
export class PathUtils {
  /**
   * 规范化路径
   */
  static normalize(path: string): string {
    return path.replace(/\\/g, '/');
  }

  /**
   * 获取文件扩展名
   */
  static getExtension(path: string): string {
    const parts = path.split('.');
    return parts.length > 1 ? `.${parts[parts.length - 1]}` : '';
  }

  /**
   * 获取文件名（不含扩展名）
   */
  static getBasename(path: string, ext?: string): string {
    const pathModule = require('path');
    return pathModule.basename(path, ext);
  }

  /**
   * 获取目录名
   */
  static getDirname(path: string): string {
    const pathModule = require('path');
    return pathModule.dirname(path);
  }

  /**
   * 连接路径
   */
  static join(...paths: string[]): string {
    const pathModule = require('path');
    return pathModule.join(...paths);
  }
}

/**
 * 验证工具
 */
export class Validator {
  /**
   * 验证组件名称
   */
  static validateComponentName(name: string): { valid: boolean; error?: string } {
    if (!name || name.trim().length === 0) {
      return { valid: false, error: '组件名称不能为空' };
    }

    if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(name)) {
      return { valid: false, error: '组件名称只能包含字母和数字，且必须以字母开头' };
    }

    return { valid: true };
  }

  /**
   * 验证文件路径
   */
  static validateFilePath(path: string): { valid: boolean; error?: string } {
    if (!path || path.trim().length === 0) {
      return { valid: false, error: '文件路径不能为空' };
    }

    // 检查是否包含非法字符
    if (/[<>:"|?*]/.test(path)) {
      return { valid: false, error: '文件路径包含非法字符' };
    }

    return { valid: true };
  }
}

/**
 * 代码格式化工具
 */
export class CodeFormatter {
  /**
   * 格式化缩进
   */
  static indent(code: string, spaces: number = 2): string {
    const indentStr = ' '.repeat(spaces);
    return code
      .split('\n')
      .map(line => line.trim() ? indentStr + line : line)
      .join('\n');
  }

  /**
   * 移除多余空行
   */
  static removeEmptyLines(code: string, maxConsecutive: number = 2): string {
    const lines = code.split('\n');
    const result: string[] = [];
    let emptyCount = 0;

    for (const line of lines) {
      if (line.trim() === '') {
        emptyCount++;
        if (emptyCount <= maxConsecutive) {
          result.push(line);
        }
      } else {
        emptyCount = 0;
        result.push(line);
      }
    }

    return result.join('\n');
  }
}
