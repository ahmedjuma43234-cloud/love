import React, { useState, useEffect } from 'react';

const Loadingscreen = () => {
  const [visible, setVisible] = useState(true);



  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="ls-overlay">
      <div className="ls-heart">
        <span className="ls-heart-beat">❤️</span>
      </div>
      <img
        className="ls-image"
        src={`${process.env.PUBLIC_URL}/images/logo1.png`}
        alt="Tina & Juma"
      />
      <h1 className="ls-title">Tina &amp; Juma</h1>
      <p className="ls-sub">Something special is loading...</p>
      <div className="ls-loader">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
};

export default Loadingscreen;

