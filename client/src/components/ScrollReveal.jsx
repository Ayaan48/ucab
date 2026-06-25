import { useEffect, useRef } from 'react';

export default function ScrollReveal({
  children,
  direction = 'up',   // up | down | left | right | scale | none
  delay     = 0,      // ms
  duration  = 700,    // ms
  threshold = 0.12,
  className = '',
  style     = {},
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('sr-visible');
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`sr sr-${direction} ${className}`}
      style={{ '--sr-delay': `${delay}ms`, '--sr-dur': `${duration}ms`, ...style }}
    >
      {children}
    </div>
  );
}
