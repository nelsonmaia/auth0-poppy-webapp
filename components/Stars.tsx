export default function Stars({ rating, reviews }: { rating: number; reviews: number }) {
  const full = Math.round(rating);
  return (
    <p className="stars" aria-label={`Rated ${rating} out of 5 from ${reviews} reviews`}>
      <span aria-hidden>{"★".repeat(full)}<span className="stars-off">{"★".repeat(5 - full)}</span></span>
      <span className="stars-count">({reviews})</span>
    </p>
  );
}
