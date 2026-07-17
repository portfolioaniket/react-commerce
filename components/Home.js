import { useMemo, useState } from "react";
import useProduct from "../utils/hooks/useProuct";
import ProductCard, {
  withDiscountLabel,
  withHighRatingLabel,
} from "./ProductCard";
import SideBar from "./SideBar";

const initialFilters = {
  query: "",
  category: "all",
  maxPrice: 2000,
  rating: 0,
  sortBy: "featured",
};
const Home = () => {
  const data = useProduct();
  const [filters, setFilters] = useState(initialFilters);
  const products = data?.products ?? [];
  const categories = useMemo(
    () => [...new Set(products.map((item) => item.category))].sort(),
    [products],
  );
  const visibleProducts = useMemo(
    () =>
      products
        .filter((item) => {
          const matchesQuery = `${item.title} ${item.description}`
            .toLowerCase()
            .includes(filters.query.toLowerCase());
          return (
            matchesQuery &&
            (filters.category === "all" ||
              item.category === filters.category) &&
            item.price <= filters.maxPrice &&
            item.rating >= filters.rating
          );
        })
        .sort((a, b) =>
          filters.sortBy === "price-asc"
            ? a.price - b.price
            : filters.sortBy === "price-desc"
              ? b.price - a.price
              : filters.sortBy === "rating-desc"
                ? b.rating - a.rating
                : 0,
        ),
    [products, filters],
  );
  const changeFilter = (key, value) =>
    setFilters((current) => ({
      ...current,
      [key]: key === "maxPrice" || key === "rating" ? Number(value) : value,
    }));
  if (!data)
    return <div className="state-message">Loading the collection…</div>;
  return (
    <section className="catalogue">
      <div className="catalogue-intro">
        <p className="eyebrow">Curated essentials</p>
        <h1>Find something you’ll love.</h1>
        <p>Thoughtful products, simple shopping.</p>
      </div>
      <div className="catalogue-layout">
        <SideBar
          filters={filters}
          categories={categories}
          onChange={changeFilter}
          onReset={() => setFilters(initialFilters)}
        />
        <div className="product-area">
          <div className="results-bar">
            <span>{visibleProducts.length} products found</span>
            <span>
              {filters.category === "all"
                ? "All collections"
                : filters.category}
            </span>
          </div>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => {
                const Card =
                  product.discountPercentage > 15
                    ? withDiscountLabel(ProductCard)
                    : product.rating >= 4.7
                      ? withHighRatingLabel(ProductCard)
                      : ProductCard;
                return (
                  <Card
                    key={product.id}
                    id={product.id}
                    name={product.title}
                    rating={product.rating}
                    price={product.price}
                    description={product.description}
                    image={product.thumbnail}
                  />
                );
              })}
            </div>
          ) : (
            <div className="state-message">
              No products match these filters. Try resetting them.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
export default Home;
