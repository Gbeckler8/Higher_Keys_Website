import './NewsPage.css';

type Post = {
  date: string;
  title: string;
  body: string;
  /** Shown under the body, e.g. the caption from our Instagram post. */
  quote?: string[];
  /** 'burgundy' is a dark card with white text and smaller, cover-sized photos. */
  theme?: 'burgundy';
  photos: { src: string; alt: string }[];
};

/** Shown in this order. Add a post by adding an entry here; photos go in /public/images/news. */
const POSTS: Post[] = [
  {
    date: 'October 2026',
    title: 'Autumn in Stowe',
    body: 'In October 2026, The Higher Keys had the wonderful opportunity of performing at a private event in Stowe, Vermont! The autumn foliage and picturesque landscapes were almost as beautiful as the memories we made with each other ❤️',
    photos: [
      { src: '/images/news/stowe-group.jpg', alt: 'Five Keys in front of the Stowe, Vermont sign' },
      { src: '/images/news/stowe-mountain.jpg', alt: 'A lodge and fall foliage below a mountain in Stowe' },
      { src: '/images/news/stowe-stream.jpg', alt: 'A rocky stream running through autumn woods' },
    ],
  },
  {
    date: 'December 2026',
    title: 'EP & Album Release Party',
    body: 'In December 2026, we had a joint EP-Album Release party as we released Old Familiar Places, recorded in May 2025, and A Burgundy Christmas, recorded in February 2026!',
    quote: [
      'two albums, one party, and lots of feelings',
      'come celebrate the release of our newest EP and album, Old Familiar Places and A Burgundy Christmas with us!!',
    ],
    theme: 'burgundy',
    photos: [
      { src: '/images/news/old-familiar-places.jpg', alt: 'Cover of the EP Old Familiar Places' },
      { src: '/images/news/burgundy-christmas.jpg', alt: 'Cover of the album A Burgundy Christmas' },
    ],
  },
];

export default function NewsPage() {
  return (
    <section className="news">
      <div className="wrap news__head">
        <span className="eyebrow">What&rsquo;s New</span>
        <h1 className="news__title">Key Updates.</h1>
      </div>

      {POSTS.map((post) => (
        // Each post is full width so a themed background can span the page.
        <article className={`news__post ${post.theme ? `news__post--${post.theme}` : ''}`} key={post.title}>
          <div className="wrap">
            <p className="news__date">{post.date}</p>
            <h2 className="news__post-title">{post.title}</h2>
            <p className="news__body">{post.body}</p>
            {post.quote && (
              <blockquote className="news__quote">
                {post.quote.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </blockquote>
            )}
            <div className="news__photos">
              {post.photos.map((photo) => (
                <img key={photo.src} src={photo.src} alt={photo.alt} width={1200} height={1200} loading="lazy" />
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
