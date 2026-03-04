import { products } from "./products.js";
import { calculateTotal, applyDiscount } from "./cart.js";

const total = calculateTotal(products);
const finalAmount = applyDiscount(total);

console.log("Total:", total);
console.log("Final Amount after discount:", finalAmount);
