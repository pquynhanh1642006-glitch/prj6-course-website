import RatingStar from "../atoms/RatingStar";

interface RatingSummaryProps {
  rating: number;
  reviews: number;
}

function RatingSummary({ rating, reviews }: RatingSummaryProps) {
  const roundedRating = Math.round(rating);

  return (
    <div className="catalog-rating">
      <div className="catalog-rating-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <RatingStar key={star} filled={star <= roundedRating} />
        ))}
      </div>

      <strong>{rating}</strong>
      <span>({reviews})</span>
    </div>
  );
}

export default RatingSummary;