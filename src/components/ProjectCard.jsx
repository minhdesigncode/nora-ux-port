import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Thumbnail: 16:10 surface-alt frame. Animated thumbnails are muted MP4 loops that stay paused
// for people who prefer reduced motion (the poster frame shows instead).
function Thumb({ project, featured }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className={`thumb${featured ? ' thumb-featured' : ''}${project.fit === 'contain' ? ' thumb-contain' : ''}`} style={project.bg ? { background: project.bg } : undefined}>
      {project.status && <span className="d chip-status">{project.status}</span>}
      {project.video ? (
        <video ref={ref} src={project.video} poster={project.image} muted loop playsInline preload="metadata" aria-label={project.alt} />
      ) : (
        <img src={project.image} alt={project.alt} loading={featured ? 'eager' : 'lazy'} />
      )}
    </div>
  );
}

export default function ProjectCard({ project, featured = false }) {
  if (featured) {
    return (
      <Link to={`/${project.slug}`} className="pcard pcard-featured">
        <Thumb project={project} featured />
        <div className="pcard-body">
          <div className="pcard-meta">
            {project.meta} · {project.market}
          </div>
          <h3 className="d pcard-title pcard-title-lg">{project.title}</h3>
          <p className="pcard-desc">{project.desc}</p>
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t} className="d tag tag-fill">{t}</span>
            ))}
          </div>
          <span className="pcard-cta">Read the case study →</span>
        </div>
      </Link>
    );
  }
  return (
    <Link to={`/${project.slug}`} className="pcard">
      <Thumb project={project} />
      <div className="pcard-meta pcard-meta-row">
        <span>{project.meta}</span>
        <span>{project.market}</span>
      </div>
      <h3 className="d pcard-title">{project.title}</h3>
      <p className="pcard-desc">{project.desc}</p>
      <div className="tags">
        {project.tags.map((t) => (
          <span key={t} className="d tag tag-fill">{t}</span>
        ))}
      </div>
    </Link>
  );
}
