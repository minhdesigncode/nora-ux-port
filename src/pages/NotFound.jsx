import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container notfound">
      <p className="case-kicker">404</p>
      <h1 className="d h-section">This page wandered off</h1>
      <p className="intro">The link may be old. The work is still all here.</p>
      <div className="row-actions">
        <Link to="/" className="btn btn-primary">Back home →</Link>
      </div>
    </section>
  );
}
