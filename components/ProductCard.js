import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import AddToCart from "./AddToCart";
import StarRating from "./StarRating";
import "font-awesome/css/font-awesome.min.css";
import { selectCartQuantityById } from "../utils/selectors/cartSelector";

const ProductCard = ({ id, name, description, rating, price, image }) => {
  const navigate = useNavigate();
  const quantity = useSelector((state) => selectCartQuantityById(state, id));

  return (
    <article className="product-card">
      <button className="product-image" onClick={() => navigate(`/product/${id}`)}>
        <img src={image} alt={name} />
      </button>
      <div className="product-info">
        <button className="product-title" onClick={() => navigate(`/product/${id}`)}>{name}</button>
        <p className="product-description">{description}</p>
        <StarRating rating={rating} />
      </div>
      <div className="product-footer">
        <p className="price">${Number(price).toFixed(2)}</p>
        <AddToCart id={id} title={name} thumbnail={image} quantity={quantity} price={price} />
      </div>
    </article>
  );
};

export const withHighRatingLabel = (Component) => (props) => (
  <div className="product-card-wrap">
    <span className="product-badge high-rating">Top rated</span>
    <Component {...props} />
  </div>
);

export const withDiscountLabel = (Component) => (props) => (
  <div className="product-card-wrap">
    <span className="product-badge discount">Sale</span>
    <Component {...props} />
  </div>
);

export default ProductCard;
