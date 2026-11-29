import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import posts from '../content/blog.json';

export default function Blog() {
  useEffect(() => {
    document.title = 'Notes, Minh Nguyen';
  }, []);

  return (
    <section className="container blog">
      <header className="blog-head">
        <h1 className="d h-section">Notes</h1>
        <p className="intro">On design, careers and life. Things I learned, things I tried so far.</p>
      </header>
      <div className="note-list">
        {posts.map((p) => (
          <article key={p.slug} className="note">
            <Link to={`/blog/${p.slug}`} className="note-img" tabIndex={-1} aria-hidden="true">
              <img src={p.cover} alt="" loading="lazy" />
            </Link>
            <div className="note-copy">
              <p className="note-meta">
                {p.date} · {p.readTime}
                {p.pinned && <span className="d chip-pin">Pinned</span>}
              </p>
              <h2 className="d note-title">
                <Link to={`/blog/${p.slug}`}>{p.quoted ? `“${p.title}”` : p.title}</Link>
              </h2>
              <p className="note-summary">{p.summary}</p>
              <Link to={`/blog/${p.slug}`} className="note-more">Read the note →</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
