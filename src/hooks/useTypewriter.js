import { useState, useEffect } from 'react';

export function useTypewriter(words, speed = 90, pause = 1400) {
  const [index, setIndex] = useState(0);        // أنهي كلمة
  const [text, setText] = useState('');         // اللي اتكتب لحد دلوقتي
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    const finished = !deleting && text === word;
    const delay = finished ? pause : deleting ? speed / 2 : speed;

    const timer = setTimeout(() => {
      if (finished) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}