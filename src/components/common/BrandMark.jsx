export function BrandMark({ name = 'StarchainLab', href = '#top', className = 'brand', onClick }) {
  return (
    <a href={href} className={className} onClick={onClick} aria-label={name}>
      <img src="/img/starchain-logo.png" alt={name} className="brand-logo" />
    </a>
  );
}
