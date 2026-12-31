import './Gallery.css';

type Tile = {
  src?: string;
  alt?: string;
  caption: string;
  span?: 'big' | 'wide' | 'tall';
};

/** Add more real photos by dropping files in /public/images and adding a tile here. */
const TILES: Tile[] = [
  { src: '/images/group-photo.jpg', alt: 'The Higher Keys, full group photo', caption: 'The Keys, Spring 2024', span: 'big' },
  { src: '/images/performance-1.jpg', alt: 'The Higher Keys performing at the RISD Drag Show', caption: 'RISD Drag Show, 2024', span: 'wide' },
  { src: '/images/holiday-lights.webp', alt: 'The Higher Keys on a bridge strung with holiday lights', caption: 'Gig at the Roger Williams Zoo' },
  { src: '/images/onesie-night.webp', alt: 'The Higher Keys in animal onesies outside a brick building', caption: 'Baby Arch 2026' },
  { src: '/images/family-weekend-concert.webp', alt: 'The Higher Keys after their Family Weekend concert', caption: 'Family Weekend Concert', span: 'big' },
  { src: '/images/red-panda.webp', alt: 'The Higher Keys posing with a red panda mascot', caption: 'The Keys with Roger the Red Panda', span: 'big' },
];

function GalleryTile({ src, alt, caption, span }: Tile) {
  const cls = `gallery__item ${span ? `gallery__item--${span}` : ''}`;
  if (!src) {
    return (
      <div className={`${cls} gallery__item--empty`}>
        <span>+</span>
        <p>{caption}</p>
      </div>
    );
  }
  return (
    <figure className={cls}>
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery section-pad">
      <div className="wrap">
        <div className="gallery__head">
          <span className="index-mark">03</span>
          <span className="eyebrow">Gallery</span>
          <h2 className="gallery__title">On stage &amp; off.</h2>
        </div>

        <div className="gallery__grid">
          {TILES.map((t, i) => (
            <GalleryTile key={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
