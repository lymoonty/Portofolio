import { useEffect, useState } from 'react';

// Elemen yang muncul saat digulir, beserta gaya animasinya.
const REVEAL = [
  ['.content h2, .directory h2, .contact h2', 'pop'],
  ['.section-card', 'side'],
  ['.content .card:not(.project)', 'rise'],
  ['.intro, .contact p', 'rise'],
  ['.tags li', 'bounce'],
  ['.timeline li li', 'side'],
  ['.project', 'rise'],
  ['.project .gallery', 'pop'],
  ['.project-mark', 'spin'],
  ['.contact-links a', 'bounce']
];
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Effects({ mascot, toTop }) {
  const [progress, setProgress] = useState(0);

  // muncul saat digulir
  useEffect(() => {
    if (calm()) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--d', `${Math.min(i * 70, 700)}ms`);
        e.target.classList.add('in');
        observer.unobserve(e.target);
      });
    }, { threshold: 0.1 });
    REVEAL.forEach(([selector, style]) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        el.classList.add('reveal', `reveal-${style}`);
        if (style === 'side' && i % 2) el.classList.add('from-right');
        observer.observe(el);
      });
    });
    return () => observer.disconnect();
  }, []);

  // posisi gulir: untuk garis progres, tombol ke atas, dan awan
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      document.documentElement.style.setProperty('--scroll', window.scrollY);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // percikan bintang saat diklik atau disentuh
  useEffect(() => {
    const burst = (e) => {
      if (calm()) return;
      for (let i = 0; i < 8; i++) {
        const star = document.createElement('i');
        const angle = (Math.PI * 2 * i) / 8;
        star.className = 'spark';
        star.style.left = `${e.clientX}px`;
        star.style.top = `${e.clientY}px`;
        star.style.setProperty('--x', `${Math.cos(angle) * 55}px`);
        star.style.setProperty('--y', `${Math.sin(angle) * 55}px`);
        star.style.background = ['#ffd85e', '#ffb3c8', '#8fb4ee'][i % 3];
        star.addEventListener('animationend', () => star.remove());
        document.body.appendChild(star);
      }
    };
    window.addEventListener('click', burst);
    return () => window.removeEventListener('click', burst);
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true" style={{ '--p': progress }}>
        <span className="progress-bar" />
        <img src={mascot} alt="" />
      </div>
      <div className="clouds" aria-hidden="true">
        {[0, 1, 2, 3].map(i => <i key={i} />)}
      </div>
      <span className="shooting-star" aria-hidden="true" />
      <button className={progress > 0.12 ? 'to-top show' : 'to-top'} aria-label="Kembali ke atas" onClick={() => window.scrollTo({ top: 0 })}>
        <img src={toTop} alt="" />
      </button>
    </>
  );
}
