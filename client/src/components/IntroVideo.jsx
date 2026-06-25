import { useRef, useState, useEffect } from 'react';

export default function IntroVideo({ onComplete }) {
  const videoRef          = useRef(null);
  const finishedRef       = useRef(false);   // guard against double-fire
  const [phase, setPhase] = useState('playing');
  const [muted, setMuted] = useState(false);

  /* ── Play vroom.mp3 from /public ── */
  const playVroom = () => {
    try {
      const sfx = new Audio('/vroom.mp3');
      sfx.volume = 1;
      sfx.play().catch(() => {});
    } catch (_) {}
  };

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    playVroom();                          // sound starts first
    setTimeout(() => {
      setPhase('zoom');                   // zoom kicks in 350ms later (mid-vroom)
      setTimeout(() => {
        setPhase('done');
        onComplete();
      }, 700);                            // zoom animation duration
    }, 350);
  };

  /* ── Autoplay video ── */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted  = false;
    video.volume = 1;
    video.play().catch(() => {
      video.muted = true;
      setMuted(true);
      video.play().catch(() => finish());
    });
  }, []);

  /* ── Hard cap: finish at 2.5 s no matter what ── */
  useEffect(() => {
    const timer = setTimeout(finish, 2500);
    return () => clearTimeout(timer);
  }, []);

  /* ── Click anywhere → unmute ── */
  useEffect(() => {
    if (!muted) return;
    const unlock = () => {
      const video = videoRef.current;
      if (!video) return;
      video.muted  = false;
      video.volume = 1;
      setMuted(false);
      document.removeEventListener('click', unlock);
    };
    document.addEventListener('click', unlock);
    return () => document.removeEventListener('click', unlock);
  }, [muted]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro-wrap${phase === 'zoom' ? ' intro-zoom' : ''}`}
      style={{ background: '#000' }}
    >
      <video
        ref={videoRef}
        src="/intro.mp4"
        onEnded={finish}
        onError={finish}
        playsInline
        preload="auto"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Muted hint */}
      {muted && phase === 'playing' && (
        <div style={{
          position: 'absolute', bottom: '2rem', left: '2rem', zIndex: 20,
          display: 'flex', alignItems: 'center', gap: '.5rem',
          background: 'rgba(0,0,0,.5)', color: 'rgba(255,255,255,.75)',
          border: '1px solid rgba(255,255,255,.15)',
          backdropFilter: 'blur(10px)',
          padding: '.45rem 1.1rem', borderRadius: '9999px',
          fontSize: '.8rem', fontWeight: 600, letterSpacing: '.04em',
          pointerEvents: 'none',
          animation: 'soundPulse 2.5s ease-in-out infinite',
        }}>
          🔇 Click anywhere for sound
        </div>
      )}

      {/* Skip */}
      {phase === 'playing' && (
        <button onClick={finish} style={{
          position: 'absolute', bottom: '2rem', right: '2rem', zIndex: 20,
          background: 'rgba(0,0,0,.5)', color: 'rgba(255,255,255,.7)',
          border: '1px solid rgba(255,255,255,.15)',
          backdropFilter: 'blur(8px)',
          padding: '.4rem 1rem', borderRadius: '9999px',
          cursor: 'pointer', fontSize: '.8rem', fontWeight: 600,
          letterSpacing: '.06em',
        }}>
          SKIP ›
        </button>
      )}

      {/* Zoom rays */}
      {phase === 'zoom' && (
        <div className="intro-rays" style={{ opacity: 1 }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="intro-ray" style={{ '--deg': `${i * 18}deg` }} />
          ))}
        </div>
      )}
    </div>
  );
}
