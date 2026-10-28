import { useEffect, useMemo, useState } from "react";

const COUNT = 28;
const COLORS = [
  ["#fbe0dc", "#ef9fa6"],
  ["#f9d3d3", "#e78f98"],
  ["#fde8e2", "#f0b0ae"],
  ["#f6c6c8", "#dc8590"],
];
const rand = (min, max) => min + Math.random() * (max - min);

// A one-time shower of rose petals that falls while the photo rises,
// then removes itself.
export function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const [light, deep] = COLORS[i % COLORS.length];
        const size = rand(11, 22);
        return {
          id: i,
          style: {
            left: `${rand(-5, 100)}%`,
            width: `${size}px`,
            height: `${size * 0.82}px`,
            "--delay": `${rand(0, 3)}s`,
            "--fall": `${rand(5.5, 9)}s`,
            "--sway": `${rand(1.6, 3)}s`,
            "--spin": `${rand(2.5, 5)}s`,
            "--drift": `${rand(-60, 60)}px`,
            "--light": light,
            "--deep": deep,
            opacity: rand(0.75, 1),
          },
        };
      }),
    []
  );

  const [done, setDone] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 13500);
    return () => window.clearTimeout(id);
  }, []);

  if (done) return null;

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span key={p.id} className="petal" style={p.style}>
          <span className="petal__sway">
            <span className="petal__leaf" />
          </span>
        </span>
      ))}
    </div>
  );
}
