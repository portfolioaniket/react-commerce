import { useDispatch } from "react-redux";
import { useToast } from "../utils/contexts/ToastContext";
import { addItem, removeItem } from "../utils/store/cartSlice";

const AddToCart = ({
  quantity,
  id,
  title,
  thumbnail,
  price,
}) => {
  const dispatch = useDispatch();
  const { addToast } = useToast();
  if (quantity < 1) {
    return (
        <button
          className="button button-primary add-button"
          onClick={() => {
            addToast("Added to Cart");
            dispatch(addItem({ id, title, thumbnail, price }));
          }}
        >
          Add to Cart
        </button>
    );
  }
  return (
    <div className="quantity-control" aria-label="Product quantity">
      <button
        onClick={() => {
          dispatch(removeItem(id));
        }}
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        onClick={() => {
          dispatch(addItem({ id, title, thumbnail, price }));
        }}
      >
        +
      </button>
    </div>
  );
};
export default AddToCart;
