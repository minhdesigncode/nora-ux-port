import { useEffect, useState } from 'react';

/**
 * "<word />" that types a word, holds, erases, then types the next one, looping.
 * Screen readers get the first word as plain text; the animated part is hidden from them.
 * With reduced motion it shows the first word and stays still.
 */
export default function TypingTag({ words, typeMs = 120, eraseMs = 60, holdMs = 2000, gapMs = 400 }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [count, setCount] = useState(words[0].length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const word = words[wordIndex];
    let t;
    if (!typing) {
      // erasing: start after the hold, then remove one letter at a time
      const delay = count === word.length ? holdMs : eraseMs;
      t = setTimeout(() => {
        if (count > 0) setCount(count - 1);
        else {
          setWordIndex((wordIndex + 1) % words.length);
          setTyping(true);
        }
      }, count === 0 ? gapMs : delay);
    } else {
      t = setTimeout(() => {
        if (count < word.length) setCount(count + 1);
        else setTyping(false);
      }, typeMs);
    }
    return () => clearTimeout(t);
  }, [count, typing, wordIndex, words, typeMs, eraseMs, holdMs, gapMs]);

  return (
    <span className="type-tag">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">
        &lt;
        <span className="type-box">
          {words[wordIndex].slice(0, count)}
          <span className="type-caret" />
        </span>
        {"\u00a0"}/&gt;
      </span>
    </span>
  );
}
