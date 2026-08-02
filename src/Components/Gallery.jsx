import React, { useEffect, useState } from 'react';

// 👇 Replace these image URLs with your own photos
const photos = [
  { url: `${process.env.PUBLIC_URL}/images/firstkiss.jpeg`, caption: 'The day it all began' },
  { url: `${process.env.PUBLIC_URL}/images/movies.jpeg`, caption: 'We are twins' },
  { url: `${process.env.PUBLIC_URL}/images/woww.jpeg`, caption: 'How Pretty you are' },
  { url: `${process.env.PUBLIC_URL}/images/lilies.jpeg`, caption: 'Just us two' },
];

const Gallery = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % photos.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <section id="gallery" className="gallery">
      <h2 className="section-title">Our Gallery</h2>
      <p className="section-sub">A few of my favorite moments with you</p>

      <div className="gallery-frame">
        <div
          className="gallery-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {photos.map((photo, i) => (
            <div className="gallery-slide" key={i}>
              <img 
                src={photo.url} 
                alt={photo.caption}
                loading="lazy"
                decoding="async"
              />
              <p className="gallery-caption">{photo.caption}</p>
            </div>
          ))}
        </div>

        <button 
          className="gallery-nav gallery-prev" 
          onClick={prev} 
          aria-label="Previous photo"
          title="Previous"
        >
          ‹
        </button>
        <button 
          className="gallery-nav gallery-next" 
          onClick={next} 
          aria-label="Next photo"
          title="Next"
        >
          ›
        </button>
      </div>

      <div className="gallery-dots">
        {photos.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? 'dot-active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default React.memo(Gallery);

