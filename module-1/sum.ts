function sum(a: number, b: number): number {
  return a + b;
}

/*
console.log(sum(10, 20));
console.log(sum("10", 20));   // ❌ Type error
console.log(sum(10));         // ❌ Type error
*/

console.log(sum(10, 20));
console.log(sum(Number("10"), 20));
console.log(sum(10, 0));
