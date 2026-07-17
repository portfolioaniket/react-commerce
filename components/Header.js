import { useContext } from "react";
import { Link } from "react-router";
import ItemContext from "../utils/contexts/ItemContext";
import { useSelector } from "react-redux";

const Header = () => {
  const { totalItems } = useContext(ItemContext);
  const cart = useSelector((store) => {
    return store.cart.items?.reduce((acc, i) => acc + i.qty, 0);
  });
  console.log(cart);
  return (
    <div className="flex p-2 py-4 mx-2 border fixed top-0 left-0 right-0 z-10 bg-white  text-lg rounded-lg justify-between">
      <div className="logo">
        <h2 className="text-2xl font-semibold text-gray-600">RevisionStore</h2>
      </div>
      <div className="links flex gap-2 text-gray-800">
        <Link className=" hover:text-blue-700" to="/">
          Home
        </Link>
        <Link className="hover:text-blue-700" to="/about">
          About
        </Link>
        <Link className="hover:text-blue-700" to="/contact">
          Contact
        </Link>
        <Link to={"/cart"} className="hover:text-blue-700">
          <i className="fas fa fa-shopping-cart"></i>
          <sup>{cart}</sup>
        </Link>
      </div>
    </div>
  );
};
export default Header;
