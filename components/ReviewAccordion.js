import StarRating from "./StarRating";

const ReviewAccordion = ({ name, rating, comment, date, isOpen, setOpenIndex, index }) => {
  const formattedDate = date
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(date))
    : "Verified purchase";

  return (
    <article className={`review-card ${isOpen ? "is-open" : ""}`}>
      <button
        className="review-trigger"
        onClick={() => setOpenIndex(isOpen ? -1 : index)}
        aria-expanded={isOpen}
      >
        <span className="review-avatar">{name?.charAt(0)?.toUpperCase() || "R"}</span>
        <span className="review-summary"><strong>{name || "Verified customer"}</strong><small>{formattedDate}</small></span>
        <span className="review-score"><StarRating rating={rating} /><small>Verified review</small></span>
        <i className={`fa fa-chevron-${isOpen ? "up" : "down"} review-chevron`} aria-hidden="true" />
      </button>
      {isOpen && <div className="review-body"><p>{comment}</p></div>}
    </article>
  );
};
export default ReviewAccordion;
