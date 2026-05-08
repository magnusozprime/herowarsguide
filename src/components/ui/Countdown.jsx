// src/components/ui/Countdown.jsx
import { useState, useEffect } from 'react';

export default function Countdown({ endDate, label = 'Ends in:' }) {
  const [time, setTime] = useState(getTime(endDate));

  function getTime(date) {
    const diff = new Date(date) - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    const s = Math.floor(diff / 1000);
    return {
      d: Math.floor(s / 86400),
      h: Math.floor((s % 86400) / 3600),
      m: Math.floor((s % 3600) / 60),
      s: s % 60,
    };
  }

  useEffect(() => {
    if (!endDate) return;
    const id = setInterval(() => setTime(getTime(endDate)), 1000);
    return () => clearInterval(id);
  }, [endDate]);

  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="hwg-countdown-inline">
      <span className="countdown-label">{label}</span>
      <div className="countdown-timer">
        <span className="cd-days"><b>{time.d}</b><small>d</small></span>
        <span style={{color:'var(--color-text-dim)',fontSize:'.6rem'}}>:</span>
        <span className="cd-hours"><b>{pad(time.h)}</b><small>h</small></span>
        <span style={{color:'var(--color-text-dim)',fontSize:'.6rem'}}>:</span>
        <span className="cd-mins"><b>{pad(time.m)}</b><small>m</small></span>
        <span style={{color:'var(--color-text-dim)',fontSize:'.6rem'}}>:</span>
        <span className="cd-secs"><b>{pad(time.s)}</b><small>s</small></span>
      </div>
    </div>
  );
}
