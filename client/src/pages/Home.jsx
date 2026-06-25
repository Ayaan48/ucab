import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  const { user }   = useAuth();
  const bgVideoRef = useRef(null);

  useEffect(() => {
    if (bgVideoRef.current) {
      bgVideoRef.current.muted  = true;
      bgVideoRef.current.volume = 0;
    }
  }, []);

  const features = [
    { icon: '⚡', title: 'Instant Booking',   desc: 'Book a cab in under 30 seconds. No sign-up fees, no hidden charges.' },
    { icon: '📍', title: 'Live Tracking',     desc: 'See your cab move in real-time and know the exact arrival time.' },
    { icon: '💳', title: 'Clear Pricing',     desc: 'Know your fare before you book. Calculated by distance — always transparent.' },
    { icon: '🛡️', title: 'Safe & Screened',  desc: 'Every driver is background-checked, rated, and regularly reviewed.' },
    { icon: '🕐', title: '24/7 Support',      desc: 'Day or night, rain or shine — cabs available whenever you need one.' },
    { icon: '📱', title: 'Booking History',   desc: 'View past rides, reuse routes, and download receipts anytime.' },
  ];

  const cabTypes = [
    { icon: '🚗', type: 'Mini',    desc: 'Perfect for solo trips or quick errands around the city.',    price: 'From $1.0/km' },
    { icon: '🚙', type: 'Sedan',   desc: 'Comfortable ride for up to 4 passengers with extra legroom.', price: 'From $1.8/km' },
    { icon: '🚐', type: 'SUV',     desc: 'Spacious 7-seater for families, groups, or heavy luggage.',   price: 'From $2.5/km' },
  ];

  const steps = [
    { icon: '📝', title: 'Create Account',  desc: 'Sign up free in under a minute. No credit card required.' },
    { icon: '🚗', title: 'Choose Your Cab', desc: 'Browse available cabs, compare prices, and pick the best fit.' },
    { icon: '🏁', title: 'Ride & Arrive',   desc: 'Track live, reach your destination, and pay transparently.' },
  ];

  const stats = [
    { num: '50K+',  label: 'Happy Riders' },
    { num: '1,200+',label: 'Verified Drivers' },
    { num: '99.2%', label: 'On-time Arrival' },
    { num: '4.9★',  label: 'Average Rating' },
    { num: '24/7',  label: 'Availability' },
  ];

  return (
    <div className="home-page">

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="container">
          <Link to="/" className="navbar-brand"><span>🚖</span> Ucab</Link>
          <div className="navbar-links">
            {user ? (
              user.role === 'admin'
                ? <Link to="/admin/home" className="btn btn-primary btn-sm">Admin Panel</Link>
                : <>
                    <Link to="/cabs"  className="nav-link">Browse Cabs</Link>
                    <Link to="/uhome" className="btn btn-primary btn-sm">Dashboard</Link>
                  </>
            ) : (
              <>
                <Link to="/login"    className="nav-link">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-video-wrap">
          <video
            ref={bgVideoRef}
            src="/homebg.mp4"
            autoPlay
            muted
            playsInline
            onError={e => e.target.style.display = 'none'}
          />
          <div className="hero-video-overlay" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal direction="left" delay={100}>
            <div className="hero-content">
              <div className="hero-eyebrow">⚡ Fast · Reliable · Affordable</div>
              <h1>
                Ride Smarter,<br />
                <span className="highlight">Arrive Faster</span>
              </h1>
              <p>
                Book a verified cab in seconds. Real-time tracking, transparent pricing,
                and 24/7 availability — all in one app.
              </p>
              <div className="hero-actions">
                {user ? (
                  <Link to="/cabs" className="btn btn-primary">Book a Ride Now →</Link>
                ) : (
                  <>
                    <Link to="/register" className="btn btn-primary">Start Riding Free →</Link>
                    <Link to="/login"    className="btn btn-ghost">Login</Link>
                  </>
                )}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={200}>
            <div className="hero-visual">
              <div className="hero-emoji-ring">🚖</div>
              <div className="hero-badge hero-badge-1">
                <span className="badge-icon">⚡</span>
                <div className="badge-info">
                  <span className="badge-num">2 min</span>
                  <span className="badge-label">Avg pickup time</span>
                </div>
              </div>
              <div className="hero-badge hero-badge-2">
                <span className="badge-icon">⭐</span>
                <div className="badge-info">
                  <span className="badge-num">4.9 / 5</span>
                  <span className="badge-label">Driver rating</span>
                </div>
              </div>
              <div className="hero-badge hero-badge-3">
                <span className="badge-icon">🛡️</span>
                <div className="badge-info">
                  <span className="badge-num">100%</span>
                  <span className="badge-label">Verified drivers</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="stats-bar">
        <div className="container">
          {stats.map(({ num, label }, i) => (
            <ScrollReveal key={label} direction="up" delay={i * 80} duration={600}>
              <div className="stat-item">
                <div className="stat-item-num">{num}</div>
                <div className="stat-item-label">{label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <section className="home-section">
        <div className="container">
          <ScrollReveal direction="up" delay={0}>
            <div className="section-header-row">
              <span className="section-eyebrow">Why Ucab</span>
              <h2 className="section-title">Everything you need in one ride</h2>
              <p className="section-sub">
                From booking to drop-off, Ucab handles every detail so you can focus on what matters.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {features.map(({ icon, title, desc }, i) => (
              <ScrollReveal key={title} direction="up" delay={i * 100} duration={650}>
                <div className="feature-card">
                  <div className="feature-icon-wrap">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cab types ── */}
      <section className="home-section home-section-alt">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="section-header-row">
              <span className="section-eyebrow">Fleet</span>
              <h2 className="section-title">Pick the ride that fits</h2>
              <p className="section-sub">From budget-friendly minis to premium sedans — choose what suits your journey.</p>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {cabTypes.map(({ icon, type, desc, price }, i) => (
              <ScrollReveal key={type} direction="scale" delay={i * 120} duration={700}>
                <div className="type-card">
                  <span className="type-icon">{icon}</span>
                  <h3>{type}</h3>
                  <p>{desc}</p>
                  <span className="type-price">{price}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="home-section">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="section-header-row">
              <span className="section-eyebrow">How it works</span>
              <h2 className="section-title">Ride in 3 simple steps</h2>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {steps.map(({ icon, title, desc }, i) => (
              <ScrollReveal
                key={title}
                direction={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}
                delay={i * 150}
                duration={700}
              >
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    margin: '0 auto 1.25rem',
                    background: 'linear-gradient(135deg,#f59e0b,#fbbf24)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.75rem', boxShadow: '0 8px 24px rgba(245,158,11,.35)',
                  }}>
                    {icon}
                  </div>
                  <div style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '.75rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>
                    STEP 0{i + 1}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '.5rem' }}>{title}</h3>
                  <p style={{ color: 'var(--gray)', fontSize: '.9rem', lineHeight: 1.6 }}>{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <ScrollReveal direction="up" duration={800}>
        <section className="cta-section">
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <h2>Ready for your first ride?</h2>
            <p>Join thousands of happy riders. No subscription, no hidden fees.</p>
            {user ? (
              <Link to="/cabs" className="btn btn-primary" style={{ padding: '.9rem 2.5rem', fontSize: '1.05rem' }}>
                Book a Cab Now →
              </Link>
            ) : (
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn btn-primary" style={{ padding: '.9rem 2.5rem', fontSize: '1.05rem' }}>
                  Sign Up Free →
                </Link>
                <Link to="/admin/login" className="btn btn-ghost" style={{ padding: '.9rem 2rem' }}>
                  Admin Login
                </Link>
              </div>
            )}
          </div>
        </section>
      </ScrollReveal>

      <footer className="home-footer">
        &copy; 2024 <span>Ucab</span>. All rights reserved. &nbsp;|&nbsp; Fast · Reliable · Comfortable
      </footer>
    </div>
  );
}
