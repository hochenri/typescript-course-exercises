// sum.js
function sum(a, b) {
  return a + b;
}

console.log(sum(10, 20));
console.log(sum("10", 20)); // This is a bug, but JS won't complain
console.log(sum(10)); // Another bug: missing argument
