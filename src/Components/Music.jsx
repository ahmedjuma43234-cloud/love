import React, { useRef, useState } from 'react';

// 👇 Replace the src with your own song URL (mp3) to play real audio
const SONG_URL = '';

const Music = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <div className="music-wrap">
      <audio ref={audioRef} loop src={SONG_URL} preload="none" />
      <button
        className={`music-btn ${playing ? 'music-playing' : ''}`}
        onClick={toggle}
        aria-label="Toggle music"
      >
        {playing ? '🎶' : '🎵'}
      </button>
      <span className={`music-label ${playing ? 'music-label-on' : ''}`}>
        {playing ? 'Now Playing' : 'Play our song'}
      </span>
    </div>
  );
};

export default Music;

