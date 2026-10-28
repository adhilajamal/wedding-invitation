import { wedding } from "../config";
import { dateParts, formatTime } from "../format";
import { Corners, HeartDivider } from "./Ornaments";

// Full-screen "envelope" shown first. Opening it also starts the music,
// because browsers only allow audio after a tap.
export function Cover({ leaving, onOpen }) {
  const { cover, groom, bride, date } = wedding;
  const d = dateParts(date.start);
  let step = 0;
  const stagger = () => ({ "--i": step++ });

  return (
    <section className={`cover ${leaving ? "is-leaving" : ""}`} aria-labelledby="cover-title">
      <Corners />
      <div className="cover__frame" aria-hidden="true" />
      <div className="cover__content">
        <HeartDivider className="stagger" />
        <p className="cover__eyebrow stagger" style={stagger()}>{cover.eyebrow}</p>
        <p className="cover__title stagger" style={stagger()}>{cover.title}</p>
        <h1 id="cover-title" className="cover__names stagger" style={stagger()}>
          <span>{bride.firstName}</span>
          <span className="cover__amp">&amp;</span>
          <span>{groom.firstName}</span>
        </h1>
        <HeartDivider className="stagger" />
        <p className="cover__date stagger" style={stagger()}>
          <span aria-hidden="true">
            {d.day} · {d.monthNumber} · {d.year}
          </span>
          <span className="sr-only">
            {d.weekday}, {d.day} {d.month} {d.year} at {formatTime(date.start)}
          </span>
        </p>
        <div className="stagger" style={stagger()}>
          <button type="button" className="pill cover__open" onClick={onOpen} disabled={leaving}>
            {cover.openLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
