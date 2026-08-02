import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-hearts">
        <span>❤️</span>
        <span>💖</span>
        <span>❤️</span>
      </div>
      <p className="footer-text">Made with love, just for you Tina.</p>
      <p className="footer-sub">Forever &amp; Always · Girlfirend's Day</p>
      <p className="footer-sign">— Yours, Juma </p>
    </footer>
  );
};

export default React.memo(Footer);

