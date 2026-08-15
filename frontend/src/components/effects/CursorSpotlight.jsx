import React, { useEffect } from 'react';

/**
 * Tracks cursor and updates CSS vars for glass card specular highlights.
 */
export const CursorSpotlight = () => {
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty('--spot-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--spot-y', `${e.clientY}px`);
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty('--parallax-x', `${(x - 50) / 50}`);
      document.documentElement.style.setProperty('--parallax-y', `${(y - 50) / 50}`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return <div className="cursor-spotlight-layer" aria-hidden="true" />;
};
