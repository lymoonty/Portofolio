import { useEffect, useState } from 'react';
import Stars from './Stars';

// Layar pembuka. Ubah DURASI (milidetik) kalau mau lebih lama atau lebih cepat.
const DURASI = 2800;

export default function Splash({ image, onDone }) {
  const [phase, setPhase] = useState('show'); // show -> leave -> gone

  useEffect(() => {
    if (phase !== 'show') onDone();
    if (phase === 'gone') return;
    const t = setTimeout(
      () => setPhase(phase === 'show' ? 'leave' : 'gone'),
      phase === 'show' ? DURASI : 600
    );
    document.body.style.overflow = phase === 'show' ? 'hidden' : '';
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <button className={`splash ${phase}`} onClick={() => setPhase('leave')} aria-label="Lewati layar pembuka">
      <Stars count={28} />
      <span className="splash-flyer"><img src={image} alt="" /></span>
      <span className="splash-title">Nabila's Portfolio</span>
      <span className="splash-dots"><i /><i /><i /></span>
    </button>
  );
}
