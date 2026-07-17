import { useNavigate } from "react-router";

const OrderSummary = ({ subtotal, shipping, total }) => {
  const navigate = useNavigate();
  return (
    <div className="w-full">
      <div className="text-center p-4 text-white bg-gray-600">
        <h2>Order Summary</h2>
      </div>
      <div className="flex flex-col gap-12 border-b border-b-gray-500 pb-8 m-4">
        <div className="flex justify-between ">
          <p>Subtotal:</p>
          <p>{subtotal}</p>
        </div>
        <div className="flex justify-between ">
          <p>Shipping:</p>
          <p>{shipping}</p>
        </div>
      </div>
      <div className="flex justify-between p-4 font-bold">
        <p>Total</p>
        <p>{total}</p>
      </div>
      <div className="text-white  p-4">
        <button
          onClick={() => navigate("/checkout")}
          className="px-6 py-2 cursor-pointer rounded bg-blue-600 hover:bg-blue-700"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
