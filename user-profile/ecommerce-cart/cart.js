export function calculateTotal(products) {
  return products.reduce((total, item) => total + item.price, 0);
}

export function applyDiscount(total) {
  return total > 60000 ? total * 0.9 : total;
}