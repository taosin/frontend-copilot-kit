import React, { useState } from 'react';

interface RefactorConfig {
  target: string;
  operation: 'extract' | 'inline' | 'rename' | 'move';
}

export default function CodeRefactor() {
  const [config, setConfig] = useState<RefactorConfig>({
    target: '',
    operation: 'extract',
  });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleRefactor = () => {
    if (!config.target.trim()) {
      setMessage({ type: 'error', text: '请输入目标文件路径' });
      return;
    }

    const operations = {
      extract: '提取函数/组件',
      inline: '内联函数/变量',
      rename: '重命名',
      move: '移动文件',
    };

    setMessage({ type: 'success', text: `${operations[config.operation]} 操作完成!` });
  };

  return (
    <div className="form-container">
      <h2>代码重构助手</h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        智能代码重构工具，提升代码质量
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
        <label className="form-label">重构操作</label>
        <select
          className="form-select"
          value={config.operation}
          onChange={(e) => setConfig({ ...config, operation: e.target.value as any })}
        >
          <option value="extract">提取函数/组件</option>
          <option value="inline">内联函数/变量</option>
          <option value="rename">重命名</option>
          <option value="move">移动文件</option>
        </select>
      </div>

      <button className="form-button" onClick={handleRefactor}>
        执行重构
      </button>

      {message && (
        <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
          {message.text}
        </div>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f8f8', borderRadius: '6px' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>重构功能说明</h3>
        <ul style={{ paddingLeft: '1.5rem', color: '#666' }}>
          <li><strong>提取函数/组件：</strong>将选中的代码片段提取为独立的函数或组件</li>
          <li><strong>内联函数/变量：</strong>将函数或变量内联到使用处</li>
          <li><strong>重命名：</strong>安全地重命名变量、函数或组件</li>
          <li><strong>移动文件：</strong>移动文件并更新所有引用</li>
        </ul>
      </div>
    </div>
  );
}
