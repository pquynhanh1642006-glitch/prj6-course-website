interface RatingStarProps {
  filled: boolean;
}

function RatingStar({ filled }: RatingStarProps) {
  return (
    <span
      className={filled ? "catalog-star catalog-star-filled" : "catalog-star"}
    >
      ★
    </span>
  );
}

export default RatingStar;