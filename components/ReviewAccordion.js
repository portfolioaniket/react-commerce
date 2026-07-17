import { useState } from "react";
import StarRating from "../components/StarRating";

const ReviewAccordion = ({
  name,
  rating,
  comment,
  date,
  isOpen,
  setOpenIndex,
  index,
}) => {
  const commentDate = new Date(date);
  const formatted = commentDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return (
    <div className={`my-2  ${isOpen ? "shadow-2xl" : ""}`}>
      <div className="flex justify-between border p-4 text-2xl">
        <p>{name}</p>
        <p>{formatted}</p>
        <p
          className="cursor-pointer"
          onClick={() => {
            setOpenIndex(isOpen ? -1 : index);
          }}
        >
          {isOpen ? "^" : "v"}
        </p>
      </div>
      {isOpen && (
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen ? "max-h-40 p-4" : "max-h-0"
          }`}
        >
          <p>{comment}</p>
          <StarRating rating={rating} />
        </div>
      )}
    </div>
  );
};
export default ReviewAccordion;
