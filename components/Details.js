import { useParams } from "react-router";
import useProductDetail from "../utils/hooks/useProductDetail";
import AddToCart from "./AddToCart";
import { useState, useContext } from "react";
import StarRating from "./StarRating";
import ReviewAccordion from "./ReviewAccordion";
import ItemContext from "../utils/contexts/ItemContext";
import { selectCartQuantityById } from "../utils/selectors/cartSelector";
import { useSelector } from "react-redux";

const Details = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const { id } = useParams();
  const { cartItems, addToCart, removeFromCart } = useContext(ItemContext);
  const qty = cartItems[id] || 0;
  const quantity = useSelector((state) => selectCartQuantityById(state, id));

  const data = useProductDetail(id);
  if (!data) {
    return <h3>The page is loading...</h3>;
  }
  const { description, rating, price, thumbnail, title, reviews } = data;

  return (
    <div className="flex flex-col gap-20">
      <div
        className="text-3xl font-bold p-4"
        style={{ textAlign: "center", color: "gray" }}
      >
        <h2>{title}</h2>
      </div>
      <div className="flex gap-8 lg:gap-0">
        <div className="hero flex-1 h-150">
          <img className="w-100 h-100 border rounded-lg" src={thumbnail} />
        </div>
        <div className=" flex-1 flex flex-col gap-3">
          <p className="text-lg text-gray-600">{description}</p>
          <StarRating rating={rating} />
          <p className="text-green-700 text-2xl">${price}</p>
          <div className="w-50">
            <AddToCart
              id={id}
              title={title}
              thumbnail={thumbnail}
              quantity={quantity}
              price={price}
              onIncrement={() => addToCart(id)}
              onDecrement={() => removeFromCart(id)}
            />
          </div>
        </div>
      </div>
      <div>
        {reviews.map((review, id) => (
          <ReviewAccordion
            key={id}
            name={review?.reviewerName}
            rating={review?.rating}
            date={review?.date}
            comment={review?.comment}
            isOpen={id == openIndex}
            setOpenIndex={setOpenIndex}
            index={id}
          />
        ))}
      </div>
    </div>
  );
};
export default Details;
