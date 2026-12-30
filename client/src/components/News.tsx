import './News.css';

type Post = {
  date: string;
  title: string;
  body: string;
  photos: { src: string; alt: string }[];
};

/** Newest first. Add a post by adding an entry here; photos go in /public/images/news. */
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
];

export default function News() {
  return (
    <section id="news" className="news section-pad">
      <div className="wrap">
        <div className="news__head">
          <span className="index-mark">02</span>
          <span className="eyebrow">What&rsquo;s New</span>
          <h2 className="news__title">On the road &amp; on record.</h2>
        </div>

        {POSTS.map((post) => (
          <article className="news__post" key={post.title}>
            <p className="news__date">{post.date}</p>
            <h3 className="news__post-title">{post.title}</h3>
            <p className="news__body">{post.body}</p>
            <div className="news__photos">
              {post.photos.map((photo) => (
                <img key={photo.src} src={photo.src} alt={photo.alt} width={1200} height={1200} loading="lazy" />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
