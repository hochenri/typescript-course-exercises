export function first(arr) {
  return arr[0];
}

export function last(arr) {
  return arr[arr.length - 1];
}

export function findById(arr, id) {
  return arr.find((item) => item.id === id);
}

export function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
