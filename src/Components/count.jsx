import React, { useEffect, useState } from 'react';

// 👇 Set your anniversary / starting date here (you got together on 22 March 2026)
const START_DATE = new Date('2026-03-22T00:00:00');

const Count = () => {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, Date.now() - START_DATE.getTime());
      const seconds = Math.floor(diff / 1000);
      setTime({
        days: Math.floor(seconds / 86400),
        hours: Math.floor((seconds % 86400) / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60,
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="count-section">
      <h2 className="section-title">Time With You</h2>
      <p className="section-sub">Every second with you is a treasure</p>

      <div className="count-boxes">
        <div className="count-box">
          <span className="count-value">{time.days}</span>
          <span className="count-label">Days</span>
        </div>
        <div className="count-box">
          <span className="count-value">{pad(time.hours)}</span>
          <span className="count-label">Hours</span>
        </div>
        <div className="count-box">
          <span className="count-value">{pad(time.minutes)}</span>
          <span className="count-label">Minutes</span>
        </div>
        <div className="count-box">
          <span className="count-value">{pad(time.seconds)}</span>
          <span className="count-label">Seconds</span>
        </div>
      </div>
    </section>
  );
};

export default Count;

