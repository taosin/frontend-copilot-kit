// 重构前：代码重复，可读性差
function calculateTotal(items: number[]) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i];
  }
  return total;
}

function calculateAverage(items: number[]) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i];
  }
  return total / items.length;
}

function calculateMax(items: number[]) {
  let max = items[0];
  for (let i = 1; i < items.length; i++) {
    if (items[i] > max) {
      max = items[i];
    }
  }
  return max;
}
