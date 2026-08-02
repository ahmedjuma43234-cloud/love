import React from 'react';

const Thankyou = () => {
  return (
    <section className="thankyou-section">
      <div className="thankyou-heart">💖</div>
      <h2 className="thankyou-title">Thank You For Being You</h2>
      <p className="thankyou-sub">
        You make my world brighter, my heart lighter, and my life complete.
        I love you more than words could ever say.
      </p>
      <div className="thankyou-hearts">
        <span>❤️</span>
        <span>💕</span>
        <span>❤️</span>
        <span>💖</span>
        <span>❤️</span>
      </div>
    </section>
  );
};

export default React.memo(Thankyou);

