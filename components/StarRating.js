const StarRating = ({ rating, outOf = 5 }) => {
  const fullStars = Math.floor(rating);
  const isHalfPresent = rating - fullStars >= 0.5;
  const emptyStars = outOf - fullStars - (isHalfPresent ? 1 : 0);
  const stars = [];

  for (let i = 1; i <= fullStars; i++) {
    stars.push("full");
  }
  if (isHalfPresent) {
    stars.push("half");
    for (let i = fullStars + 2; i <= 5; i++) {
      stars.push("empty");
    }
  } else {
    for (let i = fullStars + 1; i <= 5; i++) {
      stars.push("empty");
    }
  }

  return (
    <div className="flex items-center gap-0.5">
      {stars.map((star, i) => {
        if (star == "full") {
          return (
            <i key={i} className="fa fa-solid fa-star text-yellow-400"></i>
          );
        } else if (star == "half") {
          return <i key={i} className="fa fa-star-half-o  text-yellow-400"></i>;
        } else {
          return <i key={i} className="fa text-gray-500 fa-solid fa-star"></i>;
        }
      })}
      <p>({rating})</p>
    </div>
  );
};

export default StarRating;
