import { MEMBERS } from '../components/Members';
import './MembersPage.css';

const PREVIEW_SLOT_COUNT = 3;

const YEAR_ORDER = ['Senior', 'Junior', 'Sophomore', 'First-year'];
const lastName = (name: string) => name.slice(name.lastIndexOf(' ') + 1);

/** Seniors first, then alphabetical by last name within each class year. */
const ROSTER = [...MEMBERS].sort(
  (a, b) =>
    YEAR_ORDER.indexOf(a.year) - YEAR_ORDER.indexOf(b.year) ||
    lastName(a.name).localeCompare(lastName(b.name)),
);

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

      <div className="wrap members__list">
        {ROSTER.map((member) => (
          <article className="member-row" key={member.name}>
            <div className="member-row__photo">
              {member.image ? (
                <img src={member.image} alt={member.name} style={{ objectPosition: member.focus }} />
              ) : (
                <div className="member-row__photo-empty" />
              )}
            </div>
            <div className="member-row__panel">
              <h2 className="member-row__name">{member.name}</h2>
              <p className="member-row__meta">
                {[member.voicePart, member.year].filter(Boolean).join(' · ')}
              </p>
              {member.hometown && <p className="member-row__hometown">{member.hometown}</p>}
              {member.role && <p className="member-row__role">{member.role}</p>}
              {member.bio && <p className="member-row__bio">{member.bio}</p>}
            </div>
          </article>
        ))}

        {Array.from({ length: openSlots }).map((_, i) => (
          <article className="member-row member-row--empty" key={`empty-${i}`}>
            <div className="member-row__photo member-row__photo-empty">
              <span>+</span>
            </div>
            <div className="member-row__panel">
              <p className="member-row__placeholder">Bio coming soon</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
