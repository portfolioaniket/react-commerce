import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import styled from "styled-components";
import AddToCart from "./AddToCart";
import StarRating from "./StarRating";
import "font-awesome/css/font-awesome.min.css";
import ItemContext from "../utils/contexts/ItemContext";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../utils/store/cartSlice";
import { selectCartQuantityById } from "../utils/selectors/cartSelector";

// 🔥 Styled Components
const Card = styled.div`
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  padding: 16px;
  width: 260px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  cursor: pointer;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h2 {
    font-size: 16px;
    cursor: pointer;
    margin: 0;

    &:hover {
      color: #007bff;
    }
  }
`;

const Description = styled.p`
  font-size: 13px;
  color: #666;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* 🔥 your line clamp */
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Price = styled.p`
  font-weight: bold;
  font-size: 16px;
  margin: 0;
`;

// 🔥 Component
const ProductCard = ({ id, name, description, rating, price, image }) => {
  const navigate = useNavigate();
  const quantity = useSelector((state) => selectCartQuantityById(state, id));
  console.log(quantity);
  const dispatch = useDispatch();
  const { cartItems, addToCart, removeFromCart } = useContext(ItemContext);

  const qty = cartItems[id] || 0;

  const routeToDetailPage = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <Card>
      <ImageContainer onClick={() => routeToDetailPage(id)}>
        <ProductImage src={image} />
      </ImageContainer>
      <Info>
        <h2 onClick={() => routeToDetailPage(id)}>{name}</h2>
        <Description>{description}</Description>
        <StarRating rating={rating} />
      </Info>
      <Footer>
        <Price>${price}</Price>
        <AddToCart
          id={id}
          title={name}
          thumbnail={image}
          quantity={quantity}
          price={price}
          onIncrement={() => addToCart(id)}
          onDecrement={() => removeFromCart(id)}
        />
      </Footer>
    </Card>
  );
};

export const withHighRatingLabel = (Component) => {
  return (props) => {
    return (
      <div className="flex">
        <label className="absolute p-2 bg-black text-white rounded">
          Highly Rated
        </label>
        <Component {...props} />
      </div>
    );
  };
};

export const withDiscountLabel = (Component) => {
  return (props) => {
    return (
      <div className="flex">
        <label className="absolute p-2 bg-green-800 text-white rounded">
          Discount
        </label>
        <Component {...props} />
      </div>
    );
  };
};

export default ProductCard;
