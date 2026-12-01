export function SectionHeader({
  eyebrow,
  eyebrowColor,
  line1,
  line2,
  line2Italic = true,
  lead,
  leadColor,
}) {
  return (
    <>
      {eyebrow && (
        <span className="eyebrow" style={eyebrowColor ? { color: eyebrowColor } : undefined}>
          {eyebrow}
        </span>
      )}
      <h2 className="big">
        <span className="mask">
          <span>{line1}</span>
        </span>
        {line2 && (
          <span className="mask">
            <span>{line2Italic ? <em>{line2}</em> : line2}</span>
          </span>
        )}
      </h2>
      {lead && (
        <p className="lead" style={leadColor ? { color: leadColor } : undefined}>
          {lead}
        </p>
      )}
    </>
  );
}
