export const selectCartQuantityById = (state, id) => {
  const item = state.cart.items?.find((i) => i.id == id);
  return item ? item.qty : 0;
};
