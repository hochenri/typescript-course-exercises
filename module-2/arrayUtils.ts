export function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

export function last<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

export function findById<T extends { id: string | number }>(
  arr: T[],
  id: string | number,
): T | undefined {
  return arr.find((item) => item.id === id);
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export function minMax(arr: number[]): [min: number, max: number] {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  return [min, max];
}
