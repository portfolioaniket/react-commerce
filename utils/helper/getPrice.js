export const getProductPriceByQuantity = (price, qty) => {
  return Number((price * qty).toFixed(2));
};
export const totalCartCalculation = (cart) => {
  return cart?.reduce((acc, item) => {
    return Number(
      (acc + getProductPriceByQuantity(item.price, item.qty)).toFixed(2),
    );
  }, 0);
};
