import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

/**
 * TV radar call overlay + live QR poll panel.
 */
export const TVRadarBurst = ({ active, ticketNumber }) => {
  if (!active) return null;
  return (
    <div className="tv-radar-burst" aria-hidden="true">
      <div className="tv-radar-ring r1" />
      <div className="tv-radar-ring r2" />
      <div className="tv-radar-ring r3" />
      <div className="tv-radar-core">
        <span>{ticketNumber || '—'}</span>
      </div>
    </div>
  );
};

export const TVLivePoll = () => {
  const [votes, setVotes] = useState({ fast: 42, ok: 31, slow: 12 });
  const total = votes.fast + votes.ok + votes.slow || 1;

  useEffect(() => {
    const id = setInterval(() => {
      setVotes((v) => ({
        fast: v.fast + Math.floor(Math.random() * 2),
        ok: v.ok + Math.floor(Math.random() * 2),
        slow: v.slow + (Math.random() > 0.7 ? 1 : 0),
      }));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const pct = (n) => Math.round((n / total) * 100);

  return (
    <div className="tv-live-poll glass-card">
      <div className="tv-live-poll-head">
        <span className="live-dot" />
        <h3>QR Live Poll</h3>
      </div>
      <p className="tv-live-poll-q">Bugungi kutish vaqti qanday?</p>
      <div className="tv-poll-qr">
        <QRCodeSVG
          value="https://medqueue.tashkent.uz/poll/wait-time"
          size={88}
          bgColor="transparent"
          fgColor="#67e8f9"
          level="M"
        />
      </div>
      <div className="tv-poll-bars">
        {[
          { key: 'fast', label: 'Tez', color: '#34d399', n: votes.fast },
          { key: 'ok', label: 'Yaxshi', color: '#38bdf8', n: votes.ok },
          { key: 'slow', label: 'Sekin', color: '#fbbf24', n: votes.slow },
        ].map((row) => (
          <div key={row.key} className="tv-poll-row">
            <span>{row.label}</span>
            <div className="tv-poll-track">
              <div
                className="tv-poll-fill"
                style={{ width: `${pct(row.n)}%`, background: row.color }}
              />
            </div>
            <strong>{pct(row.n)}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
};
