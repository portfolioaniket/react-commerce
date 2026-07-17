import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import AddToCart from "./AddToCart";
import OrderSummary from "./OrderSummary";
import { clearCart, removeLine } from "../utils/store/cartSlice";
import {
  getProductPriceByQuantity,
  totalCartCalculation,
} from "../utils/helper/getPrice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  if (!cartItems.length)
    return (
      <section className="empty-state">
        <i className="fa fa-shopping-bag" />
        <h1>Your cart is waiting</h1>
        <p>Add a few products and they will appear here.</p>
        <Link className="button button-primary" to="/">
          Continue shopping
        </Link>
      </section>
    );
  const subtotal = totalCartCalculation(cartItems);
  return (
    <section className="cart-page">
      <div className="page-heading">
        <p className="eyebrow">Your selection</p>
        <h1>Shopping cart</h1>
      </div>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.thumbnail} alt="" />
              <div className="cart-item-info">
                <Link to={`/product/${item.id}`}>{item.title}</Link>
                <p>${Number(item.price).toFixed(2)} each</p>
              </div>
              <AddToCart
                quantity={item.qty}
                thumbnail={item.thumbnail}
                id={item.id}
                title={item.title}
                price={item.price}
              />
              <strong>
                ${getProductPriceByQuantity(item.price, item.qty).toFixed(2)}
              </strong>
              <button
                className="text-button"
                onClick={() => dispatch(removeLine(item.id))}
              >
                Remove
              </button>
            </article>
          ))}
          <button
            className="text-button clear-cart"
            onClick={() => dispatch(clearCart())}
          >
            Clear cart
          </button>
        </div>
        <OrderSummary
          subtotal={subtotal}
          total={subtotal}
          shipping="Calculated at checkout"
        />
      </div>
    </section>
  );
};
export default Cart;
