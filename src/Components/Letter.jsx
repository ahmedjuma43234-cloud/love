import React from 'react';

const Letter = () => {
  return (
    <section className="letter-section">
      <h2 className="section-title">A Letter For You</h2>
      <p className="section-sub">Words straight from my heart ❤️</p>

      <div className="parchment">
        {/* Decorative corners */}
        <span className="parchment-corner top-left" />
        <span className="parchment-corner top-right" />
        <span className="parchment-corner bottom-left" />
        <span className="parchment-corner bottom-right" />

        <div className="parchment-content">
          <p className="letter-greeting">My dearest Tina,</p>

          <p>
            From the moment you walked into my life, everything changed. You
            turned ordinary days into memories I never want to forget. Your
            laugh is my favorite sound, and your smile is the light that guides
            me home.
          </p>

          <p>
            Thank you for your patience, your kindness, and the way you always
            believe in me. You are my calm in the chaos, my best friend, and my
            greatest love.
          </p>

          <p>
            With you, every moment feels like magic. I promise to cherish you,
            to laugh with you, and to love you a little more every single day.
          </p>

          <div className="parchment-seal">❤️</div>

          <p className="letter-sign">
            Forever &amp; always yours,
            <br />
            <span className="letter-name">Juma</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Letter);

