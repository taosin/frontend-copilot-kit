import React, { useState } from 'react';

interface ComponentConfig {
  name: string;
  type: 'react' | 'vue' | 'svelte' | 'angular';
  style: 'css' | 'scss' | 'styled-components' | 'tailwind';
  withTests: boolean;
  withStorybook: boolean;
}

export default function ComponentGenerator() {
  const [config, setConfig] = useState<ComponentConfig>({
    name: '',
    type: 'react',
    style: 'css',
    withTests: false,
    withStorybook: false,
  });
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleGenerate = () => {
    if (!config.name.trim()) {
      setMessage({ type: 'error', text: '请输入组件名称' });
      return;
    }

    const componentName = config.name.charAt(0).toUpperCase() + config.name.slice(1);
    let code = '';

    if (config.type === 'react') {
      const styleImport = config.style === 'styled-components'
        ? "import styled from 'styled-components';"
        : config.style === 'tailwind'
        ? ''
        : `import './${componentName}.${config.style}';`;

      code = `${styleImport}

interface ${componentName}Props {
  // 添加 props 类型定义
}

const ${componentName} = (props: ${componentName}Props) => {
  return (
    <div className="${config.style === 'tailwind' ? 'p-4' : 'container'}">
      <h1>${componentName}</h1>
    </div>
  );
};

export default ${componentName};
`;
    } else if (config.type === 'vue') {
      code = `<template>
  <div class="container">
    <h1>${componentName}</h1>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
</script>

<style scoped lang="${config.style === 'scss' ? 'scss' : 'css'}">
.container {
  padding: 1rem;
}
</style>
`;
    }

    setGeneratedCode(code);
    setMessage({ type: 'success', text: `组件 ${componentName} 生成成功!` });
  };

  return (
    <div className="form-container">
      <h2>组件生成器</h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        快速生成前端组件代码，支持多种框架和样式方案
      </p>

      <div className="form-group">
        <label className="form-label">组件名称</label>
        <input
          type="text"
          className="form-input"
          value={config.name}
          onChange={(e) => setConfig({ ...config, name: e.target.value })}
          placeholder="例如: Button"
        />
      </div>

      <div className="form-group">
        <label className="form-label">框架类型</label>
        <select
          className="form-select"
          value={config.type}
          onChange={(e) => setConfig({ ...config, type: e.target.value as any })}
        >
          <option value="react">React</option>
          <option value="vue">Vue</option>
          <option value="svelte">Svelte</option>
          <option value="angular">Angular</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">样式方案</label>
        <select
          className="form-select"
          value={config.style}
          onChange={(e) => setConfig({ ...config, style: e.target.value as any })}
        >
          <option value="css">CSS</option>
          <option value="scss">SCSS</option>
          <option value="styled-components">Styled Components</option>
          <option value="tailwind">Tailwind CSS</option>
        </select>
      </div>

      <div className="form-group">
        <div className="form-checkbox">
          <input
            type="checkbox"
            checked={config.withTests}
            onChange={(e) => setConfig({ ...config, withTests: e.target.checked })}
          />
          <label>包含测试文件</label>
        </div>
      </div>

      <div className="form-group">
        <div className="form-checkbox">
          <input
            type="checkbox"
            checked={config.withStorybook}
            onChange={(e) => setConfig({ ...config, withStorybook: e.target.checked })}
          />
          <label>包含 Storybook 配置</label>
        </div>
      </div>

      <button className="form-button" onClick={handleGenerate}>
        生成组件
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
