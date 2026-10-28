import { wedding } from "../config";
import { useNow } from "../hooks/useNow";

const start = new Date(wedding.date.start).getTime();
const end = new Date(wedding.date.end).getTime();
const pad = (n) => String(n).padStart(2, "0");

function split(ms) {
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function Countdown() {
  const now = useNow(1000);
  const { groom, bride, venue } = wedding;

  if (now >= end) {
    return (
      <p className="countdown__message">
        Alhamdulillah — {bride.firstName} &amp; {groom.firstName} are married.
        <span>Thank you for your prayers, love and blessings.</span>
      </p>
    );
  }
  if (now >= start) {
    return (
      <p className="countdown__message">
        Today is the day!
        <span>The celebration is happening now at {venue.name}.</span>
      </p>
    );
  }

  const t = split(start - now);
  const units = [
    { label: "Days", value: pad(t.days) },
    { label: "Hours", value: pad(t.hours) },
    { label: "Mins", value: pad(t.minutes) },
    { label: "Secs", value: pad(t.seconds) },
  ];

  return (
    <>
      <div className="countdown__grid" aria-hidden="true">
        {units.map((u) => (
          <div className="countdown__unit" key={u.label}>
            <span className="countdown__value">{u.value}</span>
            <span className="caps countdown__label">{u.label}</span>
          </div>
        ))}
      </div>
      <p className="sr-only">
        {t.days} days, {t.hours} hours and {t.minutes} minutes until the wedding.
      </p>
    </>
  );
}
