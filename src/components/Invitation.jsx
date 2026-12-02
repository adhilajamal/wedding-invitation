import { wedding } from "../config";
import { dateParts, formatTime } from "../format";
import { HeartDivider, Sprig } from "./Ornaments";
import { CalendarIcon, ClockIcon } from "./Icons";
import couple from "../assets/couple.png";

export function Invitation({ titleRef, opened }) {
  const { blessing, invitation, groom, bride, date } = wedding;
  const d = dateParts(date.start);

  return (
    <section id="invitation" className="page" aria-labelledby="invitation-title">
      <h2 id="invitation-title" className="sr-only" tabIndex={-1} ref={titleRef}>
        Wedding invitation: {bride.fullName} and {groom.fullName}
      </h2>

      <div className={`blessing ${opened ? "is-shown" : ""}`}>
        <p className="arabic" lang="ar" dir="rtl">{blessing.arabic}</p>
        <p className="caps caps--gold">{blessing.translation}</p>
      </div>

      {/* Our photo rises from the bottom of the screen as the invitation opens. */}
      <figure className={`couple ${opened ? "is-rising" : ""}`}>
        <img src={couple} alt={`${bride.firstName} and ${groom.firstName}`} />
        <span className="float-heart float-heart--1" aria-hidden="true">♥</span>
        <span className="float-heart float-heart--2" aria-hidden="true">♥</span>
        <span className="float-heart float-heart--3" aria-hidden="true">♥</span>
      </figure>

      <div className="card" data-reveal>
        <HeartDivider />

        <p className="italic invitation__lead">{invitation.lead}</p>
        <p className="invitation__names">
          <span>{bride.fullName}</span>
          <span className="invitation__parents">{bride.parents}</span>
          <span className="amp" aria-hidden="true">
            <span className="line" />&amp;<span className="line" />
          </span>
          <span>{groom.fullName}</span>
          <span className="invitation__parents">{groom.parents}</span>
        </p>
        <p className="italic invitation__invite">{invitation.invite}</p>
        <p className="arabic arabic--small" lang="ar" dir="rtl">{invitation.inShaAllah}</p>
      </div>

      <div className="tiles" data-reveal>
        <div className="tile">
          <span className="tile__icon"><CalendarIcon width="20" height="20" /></span>
          <p className="caps tile__label">{d.month}</p>
          <p className="tile__day">{d.day}</p>
          <p className="caps tile__note">{d.weekday}</p>
          <p className="tile__year">{d.year}</p>
        </div>
        <div className="tile">
          <span className="tile__icon"><ClockIcon width="20" height="20" /></span>
          <p className="caps tile__label">Time</p>
          <p className="tile__time">
            <span>{formatTime(date.start)}</span> – <span>{formatTime(date.end)}</span>
          </p>
          <p className="caps tile__note">Celebration</p>
        </div>
      </div>

      <Sprig />
    </section>
  );
}
