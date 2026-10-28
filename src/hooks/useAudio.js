import { useCallback, useEffect, useRef, useState } from "react";

// Seconds of fade-in / fade-out at each end of the track, so the loop is seamless.
const FADE = 1.2;

// `end` (seconds, optional) plays only the start of the track and loops back to 0 there.
export function useAudio(src, volume, end) {
  const audioRef = useRef(null);
  const resumeOnShow = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = volume;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onError = () => {
      setAvailable(false);
      setPlaying(false);
    };

    const clipEnd = () => (end ? Math.min(end, audio.duration) : audio.duration);
    const loopAtEnd = () => {
      if (end && audio.duration && audio.currentTime >= clipEnd()) audio.currentTime = 0;
    };

    let raf = 0;
    const fade = () => {
      const { currentTime, duration } = audio;
      if (duration) {
        loopAtEnd();
        const edge = Math.min(currentTime, clipEnd() - currentTime);
        audio.volume = volume * Math.min(1, Math.max(0, edge / FADE));
      }
      raf = requestAnimationFrame(fade);
    };
    const startFade = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fade);
    };
    const stopFade = () => cancelAnimationFrame(raf);

    // Pause while the tab is hidden; resume when the guest comes back.
    const onVisibility = () => {
      if (document.hidden) {
        resumeOnShow.current = !audio.paused;
        audio.pause();
      } else if (resumeOnShow.current) {
        resumeOnShow.current = false;
        audio.play().catch(() => {});
      }
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audio.addEventListener("playing", startFade);
    audio.addEventListener("pause", stopFade);
    audio.addEventListener("timeupdate", loopAtEnd); // backup for when animation frames are throttled
    document.addEventListener("visibilitychange", onVisibility);
    audio.src = src;
    audioRef.current = audio;

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("playing", startFade);
      audio.removeEventListener("pause", stopFade);
      audio.removeEventListener("timeupdate", loopAtEnd);
      stopFade();
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, [src, volume, end]);

  const play = useCallback(() => {
    audioRef.current?.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  }, []);

  return { playing, available, play, toggle };
}
