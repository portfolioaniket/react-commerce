import { useDispatch } from "react-redux";
import styles from "../css/Button.module.scss";
import { useToast } from "../utils/contexts/ToastContext";
import { addItem, removeItem } from "../utils/store/cartSlice";

const AddToCart = ({
  quantity,
  onDecrement,
  onIncrement,
  id,
  title,
  thumbnail,
  price,
}) => {
  const dispatch = useDispatch();
  const { addToast } = useToast();
  if (quantity < 1) {
    return (
      <div>
        <button
          className="bg-blue-600 p-2 rounded-lg text-white"
          onClick={() => {
            // onIncrement();
            addToast("Added to Cart");
            dispatch(addItem({ id, title, thumbnail, price }));
          }}
        >
          Add to Cart
        </button>
      </div>
    );
  }
  return (
    <div className="rounded-lg p-2 border flex justify-between w-24 h-10">
      <button
        onClick={() => {
          // onDecrement();
          dispatch(removeItem(id));
        }}
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        onClick={() => {
          // onIncrement();
          dispatch(addItem({ id, title, thumbnail, price }));
        }}
      >
        +
      </button>
    </div>
  );
};
export default AddToCart;
