/**
 * 用户管理工具函数
 * @module userUtils
 */

/**
 * 用户接口定义
 */
export interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
}

/**
 * 创建新用户
 * @param name - 用户名称
 * @param email - 用户邮箱
 * @param age - 用户年龄（可选）
 * @returns 新创建的用户对象
 * @example
 * ```typescript
 * const user = createUser('张三', 'zhangsan@example.com', 25);
 * ```
 */
export function createUser(name: string, email: string, age?: number): User {
  return {
    id: generateId(),
    name,
    email,
    age,
  };
}

/**
 * 验证用户邮箱格式
 * @param email - 待验证的邮箱地址
 * @returns 是否为有效邮箱
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 生成唯一 ID
 * @returns 生成的 ID 字符串
 * @internal
 */
function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
