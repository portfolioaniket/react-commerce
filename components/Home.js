import { useEffect, useMemo } from "react";
import useProduct from "../utils/hooks/useProuct";
import ProductCard, {
  withHighRatingLabel,
  withDiscountLabel,
} from "./ProductCard";
import StarRating from "./StarRating";
import SideBar from "./SideBar";
import { useState } from "react";
import { useSearchParams } from "react-router";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get("sortBy");
  const data = useProduct();
  // useEffect(() => {
  //   setSearchParams({ sortBy: "rating-desc" });
  // }, []);
  const products = data?.products ?? null;
  const sortedProducts = useMemo(() => {
    if (!products) return [];

    const updated = [...products];

    switch (sortOrder) {
      case "price-asc":
        updated.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        updated.sort((a, b) => b.price - a.price);
        break;

      case "rating-desc":
        updated.sort((a, b) => b.rating - a.rating);
        break;
      case "rating-asc":
        updated.sort((a, b) => a.rating - b.rating);
        break;

      default:
        break;
    }

    return updated;
  }, [, products, sortOrder]);
  if (!data) {
    return <h2>Loading...</h2>;
  }

  const RatedProductCard = withHighRatingLabel(ProductCard);
  const DiscountProductCard = withDiscountLabel(ProductCard);

  return (
    <div className="flex gap-2 items-stretch ">
      <div className="shadow-2xl flex-3 fixed left-0 w-[250] md:w-[300] bg-white md:flex-1 rounded-lg">
        <SideBar setSearchParams={setSearchParams} />
      </div>

      <div className="flex flex-wrap gap-4 flex-4 ml-[250] md:ml-[300] ">
        {sortedProducts.map((product) => {
          return product.discountPercentage > 15 ? (
            <DiscountProductCard
              key={product?.id}
              name={product?.title}
              rating={product?.rating}
              price={product?.price}
              description={product.description}
              image={product.thumbnail}
              id={product.id}
            />
          ) : (
            <ProductCard
              key={product?.id}
              name={product?.title}
              rating={product?.rating}
              price={product?.price}
              description={product.description}
              image={product.thumbnail}
              id={product.id}
            />
          );
        })}
      </div>
    </div>
  );
};
export default Home;
