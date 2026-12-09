import { track, trackEmail, trackResume } from '../lib/analytics.js';
import TypingTag from './TypingTag.jsx';

const WORDS = ['human', 'intuitive', 'invisible'];

export const EMAIL = 'nngocminh.work@gmail.com';

// The contact band closes every page, so the nav's Contact / "Open to work" link always has a target.
export default function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="contact-band">
        <h2 className="d contact-title">
          Let's make complex things
          <br />
          feel <TypingTag words={WORDS} />
        </h2>
        <div className="row-actions">
          <a className="btn btn-accent" href={`mailto:${EMAIL}`} onClick={() => trackEmail(EMAIL)}>{EMAIL}</a>
          <a className="btn btn-outline-light" href="https://www.linkedin.com/in/ngocminh070801/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn btn-outline-light" href="https://github.com/minhdesigncode" target="_blank" rel="noopener noreferrer" onClick={() => track('social_click', { network: 'github' })}>GitHub ↗</a>
          <a className="btn btn-outline-light" href="https://www.instagram.com/norastudio.makes/" target="_blank" rel="noopener noreferrer" onClick={() => track('social_click', { network: 'instagram' })}>Instagram ↗</a>
          <a className="btn btn-outline-light" href="/resume.pdf" target="_blank" rel="noopener" onClick={() => trackResume('Resume (footer)')}>Resume ↗</a>
        </div>
        <div className="contact-foot">
          <span>© 2026 Minh Nguyen · Ho Chi Minh City</span>
          <span>Designed in Claude, built with React</span>
        </div>
      </div>
    </footer>
  );
}
