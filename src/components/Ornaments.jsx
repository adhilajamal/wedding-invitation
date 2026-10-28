import floralTL from "../assets/floral-tl.png";
import floralTR from "../assets/floral-tr.png";
import floralBL from "../assets/floral-bl.png";
import floralBR from "../assets/floral-br.png";

export function Corners({ only }) {
  const corners = [
    ["tl", floralTL],
    ["tr", floralTR],
    ["bl", floralBL],
    ["br", floralBR],
  ].filter(([pos]) => !only || only.includes(pos));
  return corners.map(([pos, src]) => (
    <img key={pos} className={`corner corner--${pos}`} src={src} alt="" aria-hidden="true" />
  ));
}

export function HeartDivider({ className = "", small = false }) {
  return (
    <div className={`heart-divider ${small ? "heart-divider--small" : ""} ${className}`} aria-hidden="true">
      <span />
      <i>♥</i>
      <span />
    </div>
  );
}

function Leaves({ flip }) {
  return (
    <svg viewBox="0 0 60 20" width="56" height="19" className={flip ? "flip" : undefined}>
      <path d="M2 12 C20 12 38 10 58 6" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <g fill="currentColor" opacity=".85">
        <ellipse cx="14" cy="7.5" rx="5" ry="2.2" transform="rotate(-30 14 7.5)" />
        <ellipse cx="16" cy="15.5" rx="5" ry="2.2" transform="rotate(25 16 15.5)" />
        <ellipse cx="28" cy="6" rx="5" ry="2.2" transform="rotate(-35 28 6)" />
        <ellipse cx="30" cy="14" rx="5" ry="2.2" transform="rotate(25 30 14)" />
        <ellipse cx="42" cy="4" rx="4.5" ry="2" transform="rotate(-35 42 4)" />
        <ellipse cx="44" cy="11" rx="4.5" ry="2" transform="rotate(20 44 11)" />
      </g>
    </svg>
  );
}

export function Sprig({ heart = true }) {
  return (
    <div className="sprig" aria-hidden="true">
      <Leaves flip />
      {heart && <i>♥</i>}
      <Leaves />
    </div>
  );
}

export function SectionTitle({ id, children }) {
  return (
    <>
      <h2 id={id} className="section-title">
        <span>{children}</span>
      </h2>
      <HeartDivider small />
    </>
  );
}
