const VARIANT_CLASSES = {
  cy: 'bg-[var(--cy)] text-[#02121c] hover:bg-[var(--gl)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(0,213,232,0.7)]',
  out: 'border-[1.5px] border-white/80 hover:bg-white hover:text-[var(--ink)]',
  pri: 'bg-[var(--cta-grad)] text-[#02121c] shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] hover:brightness-[1.07] hover:-translate-y-0.5',
};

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
  const isBook = href?.endsWith('#book');
  const variantCls = isBook
    ? 'bg-[var(--cta-grad)] text-[#02121c] border-0 shadow-[0_10px_30px_-12px_rgba(0,213,232,0.75)] hover:brightness-[1.07] hover:-translate-y-0.5'
    : VARIANT_CLASSES[variant] || VARIANT_CLASSES.pri;
  const classes = `inline-flex items-center justify-center gap-2 min-h-[54px] px-[26px] rounded-[4px] font-semibold text-[16px] whitespace-nowrap transition-[transform,background,box-shadow,filter] duration-200 ${variantCls}${className ? ` ${className}` : ''}`;

  const content = (
    <>
      {children}
      {showArrow && (
        <span aria-hidden="true">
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
