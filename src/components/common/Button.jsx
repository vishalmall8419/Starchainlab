export function Button({
  children,
  variant = 'pri',
  href,
  type = 'button',
  showArrow = false,
  className = '',
  onClick,
  ...rest
}) {
  const classes = `btn ${variant}${className ? ` ${className}` : ''}`;

  const content = (
    <>
      {children}
      {showArrow && (
        <span className="arr" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
