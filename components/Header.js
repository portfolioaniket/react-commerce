import { Link, NavLink } from "react-router";
import { useSelector } from "react-redux";

const Header = () => {
  const cart = useSelector((store) => store.cart.items.reduce((total, item) => total + item.qty, 0));
  return (
    <header className="site-header">
      <Link className="brand" to="/">Revision<span>Store</span></Link>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/">Shop</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <Link to="/cart" className="cart-link" aria-label={`Shopping cart with ${cart} items`}>
          <i className="fa fa-shopping-bag" aria-hidden="true" /> <span>Cart</span><b>{cart}</b>
        </Link>
      </nav>
    </header>
  );
};
export default Header;
