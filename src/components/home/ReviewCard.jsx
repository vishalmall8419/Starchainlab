export function ReviewCard({ author, role, quote }) {
  return (
    <div className="rev">
      <div className="st" aria-label="5 out of 5 stars">
        ★★★★★
      </div>
      <p>{quote}</p>
      <div className="by">
        <i aria-hidden="true" />
        <div>
          <b>{author}</b>
          <small>{role}</small>
        </div>
      </div>
    </div>
  );
}
