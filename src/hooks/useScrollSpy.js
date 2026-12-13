import { useState, useEffect } from 'react';

export function useScrollSpy(ids, offset = 100) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const handleScroll = () => {
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            setActive(ids[i]);
            return;
          }
        }
      }
      setActive(ids[0]);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ids, offset]);

  return active;
}
