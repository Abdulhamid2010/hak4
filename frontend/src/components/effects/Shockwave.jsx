import React, { useEffect, useState } from 'react';

/**
 * Full-viewport radial shockwave — trigger via custom event:
 * window.dispatchEvent(new CustomEvent('medqueue:shockwave', { detail: { x, y, color } }))
 */
export const ShockwaveHost = () => {
  const [waves, setWaves] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      const { x = window.innerWidth / 2, y = window.innerHeight / 2, color = '#22d3ee' } =
        e.detail || {};
      const id = Date.now() + Math.random();
      setWaves((prev) => [...prev, { id, x, y, color }]);
      setTimeout(() => {
        setWaves((prev) => prev.filter((w) => w.id !== id));
      }, 900);
    };
    window.addEventListener('medqueue:shockwave', handler);
    return () => window.removeEventListener('medqueue:shockwave', handler);
  }, []);

  return (
    <div className="shockwave-host" aria-hidden="true">
      {waves.map((w) => (
        <span
          key={w.id}
          className="shockwave-ring"
          style={{
            left: w.x,
            top: w.y,
            borderColor: w.color,
            boxShadow: `0 0 40px ${w.color}`,
          }}
        />
      ))}
    </div>
  );
};

export const fireShockwave = (elOrEvent, color = '#22d3ee') => {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  if (elOrEvent?.currentTarget) {
    const r = elOrEvent.currentTarget.getBoundingClientRect();
    x = r.left + r.width / 2;
    y = r.top + r.height / 2;
  } else if (elOrEvent?.clientX != null) {
    x = elOrEvent.clientX;
    y = elOrEvent.clientY;
  }
  window.dispatchEvent(new CustomEvent('medqueue:shockwave', { detail: { x, y, color } }));
};
