import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../utils/store/cartSlice";
import { totalCartCalculation } from "../utils/helper/getPrice";

const steps = ["Delivery", "Payment", "Review"];
const Checkout = () => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch(); const navigate = useNavigate();
  const [step, setStep] = useState(0); const [complete, setComplete] = useState(false);
  const [details, setDetails] = useState({ name: "", email: "", address: "", city: "", card: "" });
  const update = (event) => setDetails({ ...details, [event.target.name]: event.target.value });
  const advance = (event) => { event.preventDefault(); if (step < 2) setStep(step + 1); else { dispatch(clearCart()); setComplete(true); } };
  if (complete) return <section className="empty-state confirmation"><i className="fa fa-check-circle"/><p className="eyebrow">Order confirmed</p><h1>Thanks, {details.name || "there"}!</h1><p>Your order is in. We’ll send confirmation and delivery updates to {details.email}.</p><button className="button button-primary" onClick={() => navigate("/")}>Keep shopping</button></section>;
  if (!cart.length) return <section className="empty-state"><h1>Your cart is empty</h1><p>Add products before checking out.</p><Link className="button button-primary" to="/">Shop now</Link></section>;
  const total = totalCartCalculation(cart);
  return <section className="checkout-page"><div className="page-heading"><p className="eyebrow">Secure checkout</p><h1>Complete your order</h1></div><div className="checkout-layout"><div><ol className="checkout-steps">{steps.map((label, index) => <li key={label} className={index === step ? "active" : index < step ? "done" : ""}><span>{index < step ? "✓" : index + 1}</span>{label}</li>)}</ol><form className="checkout-form" onSubmit={advance}>{step === 0 && <><h2>Delivery details</h2><label>Full name<input required name="name" value={details.name} onChange={update} /></label><label>Email<input required type="email" name="email" value={details.email} onChange={update} /></label><label>Street address<input required name="address" value={details.address} onChange={update} /></label><label>City<input required name="city" value={details.city} onChange={update} /></label></>}{step === 1 && <><h2>Payment</h2><div className="payment-note"><i className="fa fa-lock"/> Your payment details are encrypted and secure.</div><label>Name on card<input required placeholder="Name as shown on card" /></label><label>Card number<input required name="card" inputMode="numeric" minLength="12" placeholder="1234 1234 1234 1234" value={details.card} onChange={update} /></label><div className="form-row"><label>Expiry<input required placeholder="MM / YY" /></label><label>CVC<input required inputMode="numeric" minLength="3" placeholder="123" /></label></div></>}{step === 2 && <><h2>Review your order</h2><div className="review-box"><p><strong>Delivering to</strong><br />{details.name}<br />{details.address}, {details.city}</p><p><strong>Payment</strong><br />Card ending {details.card.slice(-4) || "••••"}</p><button type="button" className="text-button" onClick={() => setStep(0)}>Edit details</button></div></>}<div className="checkout-actions">{step > 0 && <button type="button" className="button button-secondary" onClick={() => setStep(step - 1)}>Back</button>}<button className="button button-primary">{step === 2 ? `Place order · $${total.toFixed(2)}` : "Continue"}</button></div></form></div><aside className="checkout-summary"><h2>Order ({cart.length})</h2>{cart.map((item) => <div className="mini-item" key={item.id}><img src={item.thumbnail} alt=""/><span>{item.title} × {item.qty}</span><b>${(item.price * item.qty).toFixed(2)}</b></div>)}<div className="summary-row total"><span>Total</span><b>${total.toFixed(2)}</b></div></aside></div></section>;
};
export default Checkout;
