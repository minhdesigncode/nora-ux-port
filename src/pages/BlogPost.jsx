import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import posts from '../content/blog.json';
import NotFound from './NotFound.jsx';

// Post bodies are the previous site's HTML, restyled by .post-body CSS.
export default function BlogPost() {
  const { slug } = useParams();
  const i = posts.findIndex((p) => p.slug === slug);
  const p = posts[i];

  useEffect(() => {
    if (p) document.title = `${p.title}, Minh Nguyen`;
  }, [p]);

  if (!p) return <NotFound />;
  const next = posts[(i + 1) % posts.length];

  return (
    <article className="container post">
      <header className="post-head">
        <Link to="/blog" className="muted-link post-back">← All notes</Link>
        <p className="note-meta">
          {p.date} · {p.readTime}
          {p.tags && <span className="post-tags">{p.tags}</span>}
        </p>
        <h1 className="d post-title">{p.quoted ? `“${p.title}”` : p.title}</h1>
        <p className="lead post-dek">{p.dek}</p>
      </header>
      <div className="post-body" dangerouslySetInnerHTML={{ __html: p.html }} />
      <footer className="post-end">
        <div>
          <p className="d case-end-title">Thanks for reading</p>
          <Link to="/blog" className="muted-link">← All notes</Link>
        </div>
        {next.slug !== p.slug && (
          <Link to={`/blog/${next.slug}`} className="btn btn-primary">Next note →</Link>
        )}
      </footer>
    </article>
  );
}
