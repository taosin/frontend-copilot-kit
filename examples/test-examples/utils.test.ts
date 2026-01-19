import { describe, it, expect } from 'vitest';

// 示例：工具函数测试
function add(a: number, b: number): number {
  return a + b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

describe('工具函数', () => {
  describe('add', () => {
    it('应该正确相加两个数字', () => {
      expect(add(2, 3)).toBe(5);
      expect(add(-1, 1)).toBe(0);
      expect(add(0, 0)).toBe(0);
    });
  });

  describe('multiply', () => {
    it('应该正确相乘两个数字', () => {
      expect(multiply(2, 3)).toBe(6);
      expect(multiply(-1, 5)).toBe(-5);
      expect(multiply(0, 100)).toBe(0);
    });
  });
});
