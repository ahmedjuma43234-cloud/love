import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      {/* Animated floating hearts background */}
      <div className="hero-hearts" aria-hidden="true">
        <span className="hh hh1">❤️</span>
        <span className="hh hh2">💖</span>
        <span className="hh hh3">💗</span>
        <span className="hh hh4">💘</span>
        <span className="hh hh5">💕</span>
        <span className="hh hh6">❤️</span>
        <span className="hh hh7">💝</span>
        <span className="hh hh8">💞</span>
      </div>

      {/* Twinkling sparkles */}
      <div className="hero-sparkles" aria-hidden="true">
        <span className="sp sp1">✨</span>
        <span className="sp sp2">⭐</span>
        <span className="sp sp3">✨</span>
        <span className="sp sp4">🌟</span>
        <span className="sp sp5">✨</span>
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">For the most special person in my life</p>

        <h1 className="hero-title">
          Happy Girlfriend's Day
          <br />
          <span className="hero-name">Tina ❤️</span>
        </h1>

        <p className="hero-sub">
          Every love story is beautiful, but ours is my favorite.
        </p>

        <div className="hero-cta">
          <a href="#gallery" className="hero-btn">
            Scroll to feel the love <span className="hero-arrow">↓</span>
          </a>
        </div>
      </div>

      <div className="hero-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path
            d="M0,64 C240,96 480,32 720,48 C960,64 1200,96 1440,48 L1440,100 L0,100 Z"
            fill="rgba(255,255,255,0.08)"
          />
          <path
            d="M0,80 C240,104 480,56 720,72 C960,88 1200,104 1440,72 L1440,100 L0,100 Z"
            fill="rgba(255,255,255,0.12)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

