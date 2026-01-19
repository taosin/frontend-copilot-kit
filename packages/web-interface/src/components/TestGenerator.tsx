import React, { useState } from 'react';

interface TestConfig {
  target: string;
  framework: 'jest' | 'vitest' | 'mocha';
  type: 'unit' | 'integration' | 'e2e';
}

export default function TestGenerator() {
  const [config, setConfig] = useState<TestConfig>({
    target: '',
    framework: 'jest',
    type: 'unit',
  });
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleGenerate = () => {
    if (!config.target.trim()) {
      setMessage({ type: 'error', text: '请输入目标文件路径' });
      return;
    }

    const componentName = config.target.split('/').pop()?.replace(/\.[^/.]+$/, '') || 'Component';
    let code = '';

    if (config.framework === 'jest') {
      code = `import { render, screen } from '@testing-library/react';
import ${componentName} from './${componentName}';

describe('${componentName}', () => {
  it('应该正确渲染', () => {
    render(<${componentName} />);
    // 添加测试断言
  });

  // 添加更多测试用例
});
`;
    } else if (config.framework === 'vitest') {
      code = `import { describe, it, expect } from 'vitest';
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
    } else if (config.framework === 'mocha') {
      code = `import { expect } from 'chai';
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

    setGeneratedCode(code);
    setMessage({ type: 'success', text: '测试文件生成成功!' });
  };

  return (
    <div className="form-container">
      <h2>测试生成器</h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        为你的代码自动生成测试文件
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
        <label className="form-label">测试框架</label>
        <select
          className="form-select"
          value={config.framework}
          onChange={(e) => setConfig({ ...config, framework: e.target.value as any })}
        >
          <option value="jest">Jest</option>
          <option value="vitest">Vitest</option>
          <option value="mocha">Mocha</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">测试类型</label>
        <select
          className="form-select"
          value={config.type}
          onChange={(e) => setConfig({ ...config, type: e.target.value as any })}
        >
          <option value="unit">单元测试</option>
          <option value="integration">集成测试</option>
          <option value="e2e">端到端测试</option>
        </select>
      </div>

      <button className="form-button" onClick={handleGenerate}>
        生成测试
      </button>

      {message && (
        <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
          {message.text}
        </div>
      )}

      {generatedCode && (
        <div className="code-preview">
          <pre>{generatedCode}</pre>
        </div>
      )}
    </div>
  );
}
