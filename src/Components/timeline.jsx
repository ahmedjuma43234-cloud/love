import React from 'react';

const milestones = [
  { date: '22 March 2026', title: 'The Day We Got Together', text: 'The day our story started — I still remember every detail.', emoji: '🌟' },
  { date: 'First Date', title: 'Our First Date', text: 'Nervous laughs, endless talking, and I knew I was in trouble.', emoji: '💫' },
  { date: 'First "I Love You"', title: 'Three Little Words', text: 'Three little words, a million feelings.', emoji: '💗' },
  { date: 'Today', title: 'Every Day Since', text: 'Growing together, laughing together, loving together — from 22/03/2026 to now.', emoji: '❤️' },
];

const Timeline = () => {
  return (
    <section className="timeline-section">
      <h2 className="section-title">Our Story So Far</h2>
      <p className="section-sub">Every milestone with you is my favorite</p>

      <div className="timeline">
        {milestones.map((m, i) => (
          <div className="timeline-item" key={i}>
            <div className="timeline-dot">
              <span>{m.emoji}</span>
            </div>
            <div className="timeline-card">
              <h3>{m.date}</h3>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default React.memo(Timeline);

