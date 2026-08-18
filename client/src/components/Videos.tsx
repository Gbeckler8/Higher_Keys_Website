import './Videos.css';

/**
 * Drop in real performance videos by pasting the YouTube video ID
 * (the part after `watch?v=` in the URL) below. Leave `id: null` to
 * show an elegant "coming soon" placeholder instead of a broken embed.
 */
const VIDEOS: { id: string | null; title: string; caption: string }[] = [
  { id: 'Hkv6JrmwoCE', title: 'Come Fly With Me', caption: 'The Higher Keys' },
  { id: 'N4hQkAJyvBs', title: 'Fly Me to the Moon', caption: 'The Higher Keys' },
  { id: '-2SgsqQI7qE', title: 'Gershwin Medley', caption: 'The Higher Keys' },
];

function VideoCard({ id, title, caption }: { id: string | null; title: string; caption: string }) {
  if (!id) {
    return (
      <div className="video-card video-card--empty">
        <div className="video-card__mark">&#9835;</div>
        <p className="video-card__title">{title}</p>
        <p className="video-card__caption">{caption} &middot; video coming soon</p>
      </div>
    );
  }
  return (
    <div className="video-card">
      <div className="video-card__frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <p className="video-card__title">{title}</p>
      <p className="video-card__caption">{caption}</p>
    </div>
  );
}

export default function Videos() {
  return (
    <section id="listen" className="videos section-pad">
      <div className="wrap">
        <div className="videos__head">
          <div>
            <span className="index-mark">02</span>
            <span className="eyebrow">Listen &amp; Watch</span>
            <h2 className="videos__title">Seven-part harmony, live.</h2>
          </div>
          <a
            href="https://www.youtube.com/@TheHigherKeys"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-dark videos__channel"
          >
            Full Channel &rarr;
          </a>
        </div>

        <div className="videos__grid">
          {VIDEOS.map((v) => (
            <VideoCard key={v.title} {...v} />
          ))}
        </div>
      </div>
    </section>
  );
}
