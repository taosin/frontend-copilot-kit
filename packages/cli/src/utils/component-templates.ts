/**
 * 组件模板库 - 基于自然语言描述生成组件
 * MVP 版本：使用模板匹配，无需 AI API
 */

export interface ComponentTemplate {
  keywords: string[];
  component: (
    name: string,
    framework: "react" | "vue" | "svelte",
    style: string
  ) => string;
  props?: string[];
}

// 登录表单模板
const loginFormTemplate: ComponentTemplate = {
  keywords: ["登录", "login", "表单", "form", "用户登录", "登录表单"],
  props: ["onSubmit", "loading"],
  component: (name, framework, style) => {
    if (framework === "react") {
      return generateReactLoginForm(name, style);
    } else if (framework === "vue") {
      return generateVueLoginForm(name, style);
    } else if (framework === "svelte") {
      return generateSvelteLoginForm(name, style);
    }
    return "";
  },
};

// 按钮组件模板
const buttonTemplate: ComponentTemplate = {
  keywords: ["按钮", "button", "btn"],
  props: ["label", "onClick", "variant", "disabled"],
  component: (name, framework, style) => {
    if (framework === "react") {
      return generateReactButton(name, style);
    } else if (framework === "vue") {
      return generateVueButton(name, style);
    } else if (framework === "svelte") {
      return generateSvelteButton(name, style);
    }
    return "";
  },
};

// 卡片组件模板
const cardTemplate: ComponentTemplate = {
  keywords: ["卡片", "card"],
  props: ["title", "content", "footer"],
  component: (name, framework, style) => {
    if (framework === "react") {
      return generateReactCard(name, style);
    } else if (framework === "vue") {
      return generateVueCard(name, style);
    } else if (framework === "svelte") {
      return generateSvelteCard(name, style);
    }
    return "";
  },
};

// 输入框组件模板
const inputTemplate: ComponentTemplate = {
  keywords: ["输入", "input", "输入框", "文本框"],
  props: ["value", "onChange", "placeholder", "type"],
  component: (name, framework, style) => {
    if (framework === "react") {
      return generateReactInput(name, style);
    } else if (framework === "vue") {
      return generateVueInput(name, style);
    } else if (framework === "svelte") {
      return generateSvelteInput(name, style);
    }
    return "";
  },
};

const templates: ComponentTemplate[] = [
  loginFormTemplate,
  buttonTemplate,
  cardTemplate,
  inputTemplate,
];

/**
 * 根据描述匹配模板
 */
export function matchTemplate(description: string): ComponentTemplate | null {
  const lowerDesc = description.toLowerCase();

  for (const template of templates) {
    if (
      template.keywords.some((keyword) =>
        lowerDesc.includes(keyword.toLowerCase())
      )
    ) {
      return template;
    }
  }

  return null;
}

/**
 * 从描述中提取组件名称
 */
export function extractComponentName(description: string): string {
  // 移除常见的中文描述词
  let name = description
    .replace(/^(生成|创建|新建|添加|一个|的)/, "")
    .replace(/(组件|表单|按钮|卡片|输入框|输入)$/, "")
    .trim();

  // 如果包含空格，取最后一个词
  const parts = name.split(/\s+/);
  if (parts.length > 1) {
    name = parts[parts.length - 1];
  }

  // 转换为 PascalCase
  name = name
    .split(/[\s_-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");

  return name || "Component";
}

// React 组件生成函数
function generateReactLoginForm(name: string, style: string): string {
  const styleImport =
    style === "tailwind" ? "" : `import './${name}.${style}';`;
  const className =
    style === "tailwind"
      ? "w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      : "login-form";

  return `${styleImport}
import React, { useState } from 'react';

interface ${name}Props {
  onSubmit?: (email: string, password: string) => void;
  loading?: boolean;
}

const ${name} = ({ onSubmit, loading = false }: ${name}Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(email, password);
  };

  return (
    <form className="${className}" onSubmit={handleSubmit}>
      <h2 className="${
        style === "tailwind" ? "text-2xl font-bold mb-4" : "form-title"
      }">用户登录</h2>
      
      <div className="${style === "tailwind" ? "mb-4" : "form-group"}">
        <label className="${
          style === "tailwind" ? "block mb-2 font-medium" : "form-label"
        }">邮箱</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="请输入邮箱"
          className="${
            style === "tailwind"
              ? "w-full px-3 py-2 border rounded-md"
              : "form-input"
          }"
          required
        />
      </div>

      <div className="${style === "tailwind" ? "mb-4" : "form-group"}">
        <label className="${
          style === "tailwind" ? "block mb-2 font-medium" : "form-label"
        }">密码</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="请输入密码"
          className="${
            style === "tailwind"
              ? "w-full px-3 py-2 border rounded-md"
              : "form-input"
          }"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="${
          style === "tailwind"
            ? "w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
            : "form-button"
        }"
      >
        {loading ? '登录中...' : '登录'}
      </button>
    </form>
  );
};

export default ${name};
`;
}

function generateReactButton(name: string, style: string): string {
  const styleImport =
    style === "tailwind" ? "" : `import './${name}.${style}';`;

  return `${styleImport}

interface ${name}Props {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

const ${name} = ({ label, onClick, variant = 'primary', disabled = false }: ${name}Props) => {
  return (
    <button
      className="${
        style === "tailwind"
          ? `px-4 py-2 rounded ${
              variant === "primary"
                ? "bg-blue-500 text-white"
                : variant === "danger"
                ? "bg-red-500 text-white"
                : "bg-gray-200"
            }`
          : `btn btn-${variant}`
      }"
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default ${name};
`;
}

function generateReactCard(name: string, style: string): string {
  const styleImport =
    style === "tailwind" ? "" : `import './${name}.${style}';`;

  return `${styleImport}

interface ${name}Props {
  title?: string;
  content: React.ReactNode;
  footer?: React.ReactNode;
}

const ${name} = ({ title, content, footer }: ${name}Props) => {
  return (
    <div className="${
      style === "tailwind" ? "bg-white rounded-lg shadow-md p-6" : "card"
    }">
      {title && <h3 className="${
        style === "tailwind" ? "text-xl font-bold mb-4" : "card-title"
      }">{title}</h3>}
      <div className="${
        style === "tailwind" ? "mb-4" : "card-content"
      }">{content}</div>
      {footer && <div className="${
        style === "tailwind" ? "mt-4 pt-4 border-t" : "card-footer"
      }">{footer}</div>}
    </div>
  );
};

export default ${name};
`;
}

function generateReactInput(name: string, style: string): string {
  const styleImport =
    style === "tailwind" ? "" : `import './${name}.${style}';`;

  return `${styleImport}

interface ${name}Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}

const ${name} = ({ value, onChange, placeholder, type = 'text' }: ${name}Props) => {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="${
        style === "tailwind" ? "w-full px-3 py-2 border rounded-md" : "input"
      }"
    />
  );
};

export default ${name};
`;
}

// Vue 3 组件生成函数
function generateVueLoginForm(name: string, style: string): string {
  return `<template>
  <form class="${
    style === "tailwind"
      ? "w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      : "login-form"
  }" @submit.prevent="handleSubmit">
    <h2 class="${
      style === "tailwind" ? "text-2xl font-bold mb-4" : "form-title"
    }">用户登录</h2>
    
    <div class="${style === "tailwind" ? "mb-4" : "form-group"}">
      <label class="${
        style === "tailwind" ? "block mb-2 font-medium" : "form-label"
      }">邮箱</label>
      <input
        type="email"
        v-model="email"
        placeholder="请输入邮箱"
        class="${
          style === "tailwind"
            ? "w-full px-3 py-2 border rounded-md"
            : "form-input"
        }"
        required
      />
    </div>

    <div class="${style === "tailwind" ? "mb-4" : "form-group"}">
      <label class="${
        style === "tailwind" ? "block mb-2 font-medium" : "form-label"
      }">密码</label>
      <input
        type="password"
        v-model="password"
        placeholder="请输入密码"
        class="${
          style === "tailwind"
            ? "w-full px-3 py-2 border rounded-md"
            : "form-input"
        }"
        required
      />
    </div>

    <button
      type="submit"
      :disabled="loading"
      class="${
        style === "tailwind"
          ? "w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
          : "form-button"
      }"
    >
      {{ loading ? '登录中...' : '登录' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  onSubmit?: (email: string, password: string) => void;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
});

const email = ref('');
const password = ref('');

const handleSubmit = () => {
  props.onSubmit?.(email.value, password.value);
};
</script>

<style scoped lang="${style === "scss" ? "scss" : "css"}">
${
  style === "tailwind"
    ? ""
    : `.login-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.form-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.form-button {
  width: 100%;
  padding: 0.75rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.form-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`
}
</style>
`;
}

function generateVueButton(name: string, style: string): string {
  return `<template>
  <button
    :class="['btn', \`btn-\${variant}\`]"
    @click="onClick"
    :disabled="disabled"
  >
    {{ label }}
  </button>
</template>

<script setup lang="ts">
interface Props {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false,
});
</script>

<style scoped lang="${style === "scss" ? "scss" : "css"}">
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-secondary {
  background: #e5e7eb;
  color: #333;
}

.btn-danger {
  background: #ef4444;
  color: white;
}
</style>
`;
}

function generateVueCard(name: string, style: string): string {
  return `<template>
  <div class="card">
    <h3 v-if="title" class="card-title">{{ title }}</h3>
    <div class="card-content">
      <slot>{{ content }}</slot>
    </div>
    <div v-if="footer || $slots.footer" class="card-footer">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
  content?: string;
  footer?: string;
}

defineProps<Props>();
</script>

<style scoped lang="${style === "scss" ? "scss" : "css"}">
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}

.card-title {
  font-size: 1.25rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.card-content {
  margin-bottom: 1rem;
}

.card-footer {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}
</style>
`;
}

function generateVueInput(name: string, style: string): string {
  return `<template>
  <input
    :type="type"
    :value="modelValue"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    :placeholder="placeholder"
    class="input"
  />
</template>

<script setup lang="ts">
interface Props {
  modelValue: string;
  placeholder?: string;
  type?: string;
}

withDefaults(defineProps<Props>(), {
  type: 'text',
});

defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<style scoped lang="${style === "scss" ? "scss" : "css"}">
.input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>
`;
}

// Svelte 组件生成函数
function generateSvelteLoginForm(name: string, style: string): string {
  return `<script lang="ts">
  let email = '';
  let password = '';
  let loading = false;

  export let onSubmit: ((email: string, password: string) => void) | undefined = undefined;

  function handleSubmit() {
    if (onSubmit) {
      onSubmit(email, password);
    }
  }
</script>

<form class="${
    style === "tailwind"
      ? "w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      : "login-form"
  }" on:submit|preventDefault={handleSubmit}>
  <h2 class="${
    style === "tailwind" ? "text-2xl font-bold mb-4" : "form-title"
  }">用户登录</h2>
  
  <div class="${style === "tailwind" ? "mb-4" : "form-group"}">
    <label class="${
      style === "tailwind" ? "block mb-2 font-medium" : "form-label"
    }">邮箱</label>
    <input
      type="email"
      bind:value={email}
      placeholder="请输入邮箱"
      class="${
        style === "tailwind"
          ? "w-full px-3 py-2 border rounded-md"
          : "form-input"
      }"
      required
    />
  </div>

  <div class="${style === "tailwind" ? "mb-4" : "form-group"}">
    <label class="${
      style === "tailwind" ? "block mb-2 font-medium" : "form-label"
    }">密码</label>
    <input
      type="password"
      bind:value={password}
      placeholder="请输入密码"
      class="${
        style === "tailwind"
          ? "w-full px-3 py-2 border rounded-md"
          : "form-input"
      }"
      required
    />
  </div>

  <button
    type="submit"
    disabled={loading}
    class="${
      style === "tailwind"
        ? "w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
        : "form-button"
    }"
  >
    {loading ? '登录中...' : '登录'}
  </button>
</form>

<style>
  .login-form {
    max-width: 400px;
    margin: 0 auto;
    padding: 2rem;
  }

  .form-group {
    margin-bottom: 1rem;
  }

  .form-label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
  }

  .form-input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }

  .form-button {
    width: 100%;
    padding: 0.75rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .form-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>
`;
}

function generateSvelteButton(name: string, style: string): string {
  return `<script lang="ts">
  export let label: string;
  export let onClick: (() => void) | undefined = undefined;
  export let variant: 'primary' | 'secondary' | 'danger' = 'primary';
  export let disabled: boolean = false;
</script>

<button
  class="btn btn-{variant}"
  on:click={onClick}
  {disabled}
>
  {label}
</button>

<style>
  .btn {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .btn-primary {
    background: #3b82f6;
    color: white;
  }

  .btn-secondary {
    background: #e5e7eb;
    color: #333;
  }

  .btn-danger {
    background: #ef4444;
    color: white;
  }
</style>
`;
}

function generateSvelteCard(name: string, style: string): string {
  return `<script lang="ts">
  export let title: string | undefined = undefined;
  export let content: string = '';
  export let footer: string | undefined = undefined;
</script>

<div class="card">
  {#if title}
    <h3 class="card-title">{title}</h3>
  {/if}
  <div class="card-content">
    <slot>{content}</slot>
  </div>
  {#if footer}
    <div class="card-footer">{footer}</div>
  {/if}
</div>

<style>
  .card {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 1.5rem;
  }

  .card-title {
    font-size: 1.25rem;
    font-weight: bold;
    margin-bottom: 1rem;
  }

  .card-content {
    margin-bottom: 1rem;
  }

  .card-footer {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
  }
</style>
`;
}

function generateSvelteInput(name: string, style: string): string {
  return `<script lang="ts">
  export let value: string = '';
  export let placeholder: string = '';
  export let type: string = 'text';

  function handleInput(event: Event) {
    value = (event.target as HTMLInputElement).value;
  }
</script>

<input
  {type}
  {value}
  on:input={handleInput}
  {placeholder}
  class="input"
/>

<style>
  .input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
</style>
`;
}
