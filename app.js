import { name, greet, bye } from "./message.js";
import { add, subtract, multiply, divide } from "./calculator.js";


console.log(name);
console.log(greet());
console.log(bye());

console.log("Add:", add(6, 4));
console.log("Subtract:", subtract(6, 4));
console.log("Multiply:", multiply(6, 4));
console.log("Divide:", divide(8, 2));
console.log("Divide by zero:", divide(8, 0));