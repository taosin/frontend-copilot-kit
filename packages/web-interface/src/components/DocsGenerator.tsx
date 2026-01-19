import React, { useState } from 'react';

interface DocsConfig {
  target: string;
  format: 'markdown' | 'jsdoc' | 'tsdoc';
  output?: string;
}

export default function DocsGenerator() {
  const [config, setConfig] = useState<DocsConfig>({
    target: '',
    format: 'markdown',
    output: '',
  });
  const [generatedDocs, setGeneratedDocs] = useState<string>('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleGenerate = () => {
    if (!config.target.trim()) {
      setMessage({ type: 'error', text: '请输入目标文件路径' });
      return;
    }

    const fileName = config.target.split('/').pop() || 'file';
    let docs = '';

    if (config.format === 'markdown') {
      docs = `# ${fileName}

## 概述

自动生成的文档

## 导入

\`\`\`
import ... from 'react';
\`\`\`

## 导出

- \`Component\`

## 代码

\`\`\`typescript
// 代码内容...
\`\`\`
`;
    } else if (config.format === 'jsdoc') {
      docs = `/**
 * @fileoverview ${fileName}
 * @module ${fileName}
 */

/**
 * Component
 * @description 自动生成的文档
 */
export function Component() {
  // 实现
}
`;
    } else if (config.format === 'tsdoc') {
      docs = `/**
 * @file ${fileName}
 * @packageDocumentation
 */

/**
 * Component
 * @remarks 自动生成的文档
 */
export function Component(): void {
  // 实现
}
`;
    }

    setGeneratedDocs(docs);
    setMessage({ type: 'success', text: '文档生成成功!' });
  };

  return (
    <div className="form-container">
      <h2>文档生成器</h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        自动为代码生成完整的文档
      </p>

      <div className="form-group">
        <label className="form-label">目标文件路径</label>
        <input
          type="text"
          className="form-input"
          value={config.target}
          onChange={(e) => setConfig({ ...config, target: e.target.value })}
          placeholder="例如: src/components/Button.tsx"
        />
      </div>

      <div className="form-group">
        <label className="form-label">文档格式</label>
        <select
          className="form-select"
          value={config.format}
          onChange={(e) => setConfig({ ...config, format: e.target.value as any })}
        >
          <option value="markdown">Markdown</option>
          <option value="jsdoc">JSDoc</option>
          <option value="tsdoc">TSDoc</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">输出文件路径 (可选)</label>
        <input
          type="text"
          className="form-input"
          value={config.output}
          onChange={(e) => setConfig({ ...config, output: e.target.value })}
          placeholder="留空则自动生成"
        />
      </div>

      <button className="form-button" onClick={handleGenerate}>
        生成文档
      </button>

      {message && (
        <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
          {message.text}
        </div>
      )}

      {generatedDocs && (
        <div className="code-preview">
          <pre>{generatedDocs}</pre>
        </div>
      )}
    </div>
  );
}
