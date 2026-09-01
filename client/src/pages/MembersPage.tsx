import { MEMBERS } from '../components/Members';
import './MembersPage.css';

const PREVIEW_SLOT_COUNT = 7;

export default function MembersPage() {
  const openSlots = Math.max(PREVIEW_SLOT_COUNT - MEMBERS.length, 0);

  return (
    <section className="members section-pad">
      <div className="wrap members__head">
        <span className="eyebrow">The Roster</span>
        <h1 className="members__title">Meet the Keys.</h1>
        <p className="members__lede">
          Seven-part harmony needs seven people to sing it. Here's who's currently
          bringing the Great American Songbook to life.
        </p>
      </div>

      <div className="wrap members__grid">
        {MEMBERS.map((member) => (
          <article className="member-card" key={member.name}>
            <div className="member-card__photo">
              {member.image ? (
                <img src={member.image} alt={member.name} />
              ) : (
                <div className="member-card__photo-empty" />
              )}
            </div>
            <h2 className="member-card__name">{member.name}</h2>
            <p className="member-card__meta">
              {member.voicePart} &middot; {member.year}
            </p>
            {member.role && <p className="member-card__role">{member.role}</p>}
            {member.bio && <p className="member-card__bio">{member.bio}</p>}
          </article>
        ))}

        {Array.from({ length: openSlots }).map((_, i) => (
          <article className="member-card member-card--empty" key={`empty-${i}`}>
            <div className="member-card__photo member-card__photo--empty">
              <span>+</span>
            </div>
            <p className="member-card__placeholder">Bio coming soon</p>
          </article>
        ))}
      </div>
    </section>
  );
}
