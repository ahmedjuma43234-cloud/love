import React from 'react';

// 👇 Replace these with your own photo URLs
const memoryList = [
  { url: `${process.env.PUBLIC_URL}/images/firstkiss.jpeg`, caption: 'That one perfect day 📸', rotate: '-3deg' },
  { url: `${process.env.PUBLIC_URL}/images/movies.jpeg`, caption: 'You + Me forever', rotate: '2deg' },
  { url: `${process.env.PUBLIC_URL}/images/like_kids.jpeg`, caption: 'Acting like kids', rotate: '-1deg' },
  { url: `${process.env.PUBLIC_URL}/images/lilies.jpeg`, caption: 'My favorite person', rotate: '3deg' },
];

const Memories = () => {
  return (
    <section className="memories">
      <h2 className="section-title">Sweet Memories</h2>
      <p className="section-sub">Little pieces of us, frozen in time</p>

      <div className="memories-grid">
        {memoryList.map((mem, i) => (
          <div
            className="polaroid"
            key={i}
            style={{ transform: `rotate(${mem.rotate})` }}
          >
            <img 
              src={mem.url} 
              alt={mem.caption}
              loading="lazy"
              decoding="async"
            />
            <p>{mem.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default React.memo(Memories);

