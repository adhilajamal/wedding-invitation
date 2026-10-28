import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "./config";
import { useAudio } from "./hooks/useAudio";
import { useReveal } from "./hooks/useReveal";
import { Cover } from "./components/Cover";
import { Invitation } from "./components/Invitation";
import { Venue } from "./components/Venue";
import { MusicToggle } from "./components/MusicToggle";
import { Corners } from "./components/Ornaments";
import { Petals } from "./components/Petals";

const LEAVE_MS = 1100;
const LEAVE_MS_REDUCED = 300;

export default function App() {
  // "cover" → "leaving" (fade-out) → "open"
  const [stage, setStage] = useState("cover");
  const titleRef = useRef(null);
  const music = useAudio(wedding.music.src, wedding.music.volume, wedding.music.end);

  useReveal(stage !== "cover");

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", stage !== "open");
  }, [stage]);

  const open = useCallback(() => {
    if (stage !== "cover") return;
    music.play();
    setStage("leaving");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      window.scrollTo({ top: 0 });
      setStage("open");
      requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }));
    }, reduced ? LEAVE_MS_REDUCED : LEAVE_MS);
  }, [stage, music]);

  return (
    <>
      {stage !== "open" && <Cover leaving={stage === "leaving"} onOpen={open} />}

      <div className="paper" inert={stage === "cover" ? "" : undefined}>
        <div className="frame" aria-hidden="true" />
        <Corners only={["tl", "tr"]} />
        <main className="pages">
          <Invitation titleRef={titleRef} opened={stage !== "cover"} />
          <Venue />
        </main>
        <Corners only={["bl", "br"]} />
      </div>

      {stage !== "cover" && <Petals />}

      {music.available && (
        <MusicToggle playing={music.playing} title={wedding.music.title} onToggle={music.toggle} />
      )}
    </>
  );
}
