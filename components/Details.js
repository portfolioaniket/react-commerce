import { useState } from "react";
import { Link, useParams } from "react-router";
import { useSelector } from "react-redux";
import "font-awesome/css/font-awesome.min.css";
import useProductDetail from "../utils/hooks/useProductDetail";
import AddToCart from "./AddToCart";
import StarRating from "./StarRating";
import ReviewAccordion from "./ReviewAccordion";
import { selectCartQuantityById } from "../utils/selectors/cartSelector";

const Detail = ({ icon, title, children }) => <div className="detail-benefit"><i className={`fa ${icon}`} aria-hidden="true" /><div><strong>{title}</strong><span>{children}</span></div></div>;

const Details = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const { id } = useParams();
  const quantity = useSelector((state) => selectCartQuantityById(state, id));
  const product = useProductDetail(id);
  if (!product) return <div className="state-message">Loading product details…</div>;

  const { title, description, rating, price, thumbnail, images = [], reviews = [], brand, category, stock, sku, tags = [], discountPercentage, availabilityStatus, shippingInformation, warrantyInformation, returnPolicy, minimumOrderQuantity } = product;
  const gallery = [...new Set([thumbnail, ...images].filter(Boolean))];
  const shownImage = gallery[activeImage] || thumbnail;
  const salePrice = price * (1 - (discountPercentage || 0) / 100);
  const inStock = stock > 0;

  return <section className="product-detail-page">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Shop</Link><i className="fa fa-angle-right" /><span>{category || "Product"}</span><i className="fa fa-angle-right" /><strong>{title}</strong></nav>
    <div className="detail-layout">
      <div className="product-gallery"><div className="detail-image"><img src={shownImage} alt={title} />{discountPercentage > 0 && <span className="detail-discount">{Math.round(discountPercentage)}% off</span>}</div>
        {gallery.length > 1 && <div className="thumbnail-list">{gallery.map((image, index) => <button key={image} className={index === activeImage ? "active" : ""} onClick={() => setActiveImage(index)} aria-label={`View image ${index + 1}`}><img src={image} alt="" /></button>)}</div>}
      </div>
      <div className="product-detail-info"><p className="eyebrow">{brand || category || "RevisionStore selection"}</p><h1>{title}</h1><div className="detail-rating"><StarRating rating={rating} /><a href="#reviews">{reviews.length} customer reviews</a></div>
        <p className="detail-description">{description}</p>
        <div className="price-row">{discountPercentage > 0 && <span className="original-price">${Number(price).toFixed(2)}</span>}<strong>${salePrice.toFixed(2)}</strong>{discountPercentage > 0 && <span className="save-pill">You save ${(price - salePrice).toFixed(2)}</span>}</div>
        <div className={`availability ${inStock ? "in-stock" : "out-of-stock"}`}><i className="fa fa-circle" />{availabilityStatus || (inStock ? `${stock} available` : "Currently unavailable")}</div>
        <div className="detail-purchase"><AddToCart id={id} title={title} thumbnail={thumbnail} quantity={quantity} price={salePrice} /><small>{minimumOrderQuantity > 1 ? `Minimum order: ${minimumOrderQuantity}` : "Add items whenever you’re ready"}</small></div>
        <div className="detail-meta"><span><strong>Category</strong>{category || "General"}</span>{brand && <span><strong>Brand</strong>{brand}</span>}{sku && <span><strong>SKU</strong>{sku}</span>}</div>
      </div>
    </div>
    <div className="purchase-benefits"><Detail icon="fa-truck" title="Delivery">{shippingInformation || "Shipping details shown at checkout"}</Detail><Detail icon="fa-refresh" title="Easy returns">{returnPolicy || "Returns made simple"}</Detail><Detail icon="fa-shield" title="Warranty">{warrantyInformation || "Quality checked products"}</Detail></div>
    <section className="information-grid">
      <article className="about-product"><p className="eyebrow">Why you’ll like it</p><h2>Made for everyday use.</h2><p>{description}</p>{tags.length > 0 && <div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</article>
      <article className="specification-card"><p className="eyebrow">Product details</p><h2>At a glance</h2><dl><div><dt>Brand</dt><dd>{brand || "RevisionStore"}</dd></div><div><dt>Category</dt><dd>{category || "General"}</dd></div>{sku && <div><dt>Product code</dt><dd>{sku}</dd></div>}<div><dt>Availability</dt><dd>{availabilityStatus || (inStock ? "In stock" : "Out of stock")}</dd></div></dl></article>
    </section>
    <section className="reviews-section" id="reviews"><div className="reviews-heading"><div><p className="eyebrow">Customer feedback</p><h2>Reviews</h2></div><div className="review-average"><strong>{rating?.toFixed(1)}</strong><StarRating rating={rating} /><span>Based on {reviews.length} reviews</span></div></div>
      <div className="review-list">{reviews.length ? reviews.map((review, index) => <ReviewAccordion key={`${review.reviewerName}-${index}`} name={review.reviewerName} rating={review.rating} date={review.date} comment={review.comment} isOpen={index === openIndex} setOpenIndex={setOpenIndex} index={index} />) : <p className="empty-reviews">There are no reviews for this product yet.</p>}</div>
    </section>
  </section>;
};
export default Details;
