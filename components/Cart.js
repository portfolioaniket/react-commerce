import { useDispatch, useSelector } from "react-redux";
import AddToCart from "./AddToCart";
import OrderSummary from "./OrderSummary";
import { clearCart } from "../utils/store/cartSlice";
import {
  getProductPriceByQuantity,
  totalCartCalculation,
} from "../utils/helper/getPrice";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  if (!cartItems?.length) {
    return (
      <div className="p-4 text-lg bg-gray-500 text-gray-800">
        <h1>Your cart is empty</h1>
      </div>
    );
  }
  return (
    <div className="flex gap-2 flex-wrap">
      <div className="px-2 md:flex-3  flex flex-col gap-8">
        <div className="p-4 text-center text-gray-700 bg-gray-400">
          <h2>Your Shopping Cart</h2>
        </div>
        <div>
          <table className="flex flex-col gap-2">
            <thead>
              <tr className="border-t border-b p-2 flex gap-2 font-bold">
                <td className=" p-2 flex-5">Item</td>
                <td className=" p-2 flex-1">Quantity</td>
                <td className=" p-2 flex-1">Total</td>
                <td className=" p-2 flex-1">Action</td>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="p-2 border-b flex gap-2">
                  <td className=" p-2 flex-5">
                    <div className=" flex items-center">
                      <img
                        className="w-16 h-16 object-contain"
                        src={item.thumbnail}
                      ></img>
                      <p> {item.title}</p>
                    </div>
                  </td>
                  <td className="p-2 my-auto flex-1">
                    <AddToCart
                      quantity={item.qty}
                      thumbnail={item.thumbnail}
                      id={item.id}
                      title={item.title}
                    />
                  </td>
                  <td className="p-2 my-auto flex-1">
                    {getProductPriceByQuantity(item.price, item.qty)}
                  </td>
                  <td className="p-2 my-auto flex-1 text-blue-500 hover:text-blue-600 cursor-pointer">
                    Remove
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-end">
          <p
            onClick={() => dispatch(clearCart())}
            className=" text-blue-500 hover:text-blue-600 cursor-pointer"
          >
            Clear Cart
          </p>
        </div>

        {/* <p>Total: {totalCartCalculation(cartItems)}</p> */}
      </div>
      <div className="md:flex-1 w-full">
        <OrderSummary
          subtotal={"$" + totalCartCalculation(cartItems)}
          total={"$" + totalCartCalculation(cartItems)}
          shipping={"TBD"}
        />
      </div>
    </div>
  );
};

export default Cart;
