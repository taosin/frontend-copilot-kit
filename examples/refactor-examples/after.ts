// 重构后：提取公共逻辑，使用现代 JavaScript 特性
function sum(items: number[]): number {
  return items.reduce((acc, item) => acc + item, 0);
}

function calculateTotal(items: number[]): number {
  return sum(items);
}

function calculateAverage(items: number[]): number {
  if (items.length === 0) return 0;
  return sum(items) / items.length;
}

function calculateMax(items: number[]): number {
  if (items.length === 0) throw new Error('数组不能为空');
  return Math.max(...items);
}
