import { wedding } from "../config";
import { Countdown } from "./Countdown";
import { HeartDivider, SectionTitle, Sprig } from "./Ornaments";
import { PinIcon } from "./Icons";

export function Venue() {
  const { venue, closing } = wedding;

  return (
    <section id="venue" className="page" aria-labelledby="venue-title">
      <div className="card" data-reveal>
        <span className="venue__icon"><PinIcon width="22" height="22" /></span>
        <h2 id="venue-title" className="venue__name">{venue.name}</h2>
        <p className="venue__address">{venue.address}</p>
        {venue.mapsUrl && (
          <a className="pill venue__maps" href={venue.mapsUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon width="15" height="15" />
            View on Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>

      <div className="countdown" role="timer" aria-live="off" data-reveal>
        <SectionTitle>Counting down to the big day</SectionTitle>
        <Countdown />
      </div>

      <Sprig heart={false} />

      <div className="closing" data-reveal>
        <div className="dua-card">
          <p className="caps caps--gold closing__heading">{closing.heading}</p>
          <p className="arabic arabic--small closing__dua" lang="ar" dir="rtl">
            {closing.arabic.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="italic closing__translation">“{closing.translation}”</p>
        </div>
        <HeartDivider small />
        <p className="italic closing__message">{closing.message}</p>
      </div>

      <footer className="footer">
        <Sprig />
        <p>Two hearts <i>♥</i> One journey</p>
      </footer>
    </section>
  );
}
