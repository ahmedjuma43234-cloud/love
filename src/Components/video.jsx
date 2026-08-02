import React from 'react';

// 👇 Replace the videoUrl with your own video message link
const videoUrl = `${process.env.PUBLIC_URL}/video/picnic.mp4`;

const Video = () => {
  return (
    <section className="video-section">
      <h2 className="section-title">A Message Just For You</h2>
      <p className="section-sub">Press play — I meant every word ❤️</p>

      <div className="video-frame">
        <video 
          controls 
          poster=""
          aria-label="Love message video"
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the HTML5 video tag.
        </video>
      </div>
    </section>
  );
};

export default React.memo(Video);

