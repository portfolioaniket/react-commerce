import { useNavigate } from "react-router";

const OrderSummary = ({ subtotal, shipping, total }) => {
  const navigate = useNavigate();
  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      <div className="summary-row"><span>Subtotal</span><span>${Number(subtotal).toFixed(2)}</span></div>
      <div className="summary-row"><span>Shipping</span><span>{shipping}</span></div>
      <div className="summary-row total"><span>Total</span><span>${Number(total).toFixed(2)}</span></div>
      <button onClick={() => navigate("/checkout")} className="button button-primary checkout-button">Proceed to checkout</button>
    </aside>
  );
};

export default OrderSummary;
