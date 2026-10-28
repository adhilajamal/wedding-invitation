import { MusicIcon } from "./Icons";

// Floating round button, fixed to the bottom-right corner.
export function MusicToggle({ playing, title, onToggle }) {
  return (
    <button
      type="button"
      className={`music-toggle ${playing ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? `Pause music: ${title}` : `Play music: ${title}`}
    >
      <MusicIcon className="music-toggle__icon" />
    </button>
  );
}
