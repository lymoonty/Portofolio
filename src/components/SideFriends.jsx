import { useEffect, useState } from 'react';
import Stars from './Stars';

// Cinnamoroll di sisi kiri-kanan dan yang jalan-jalan di bawah (hanya di layar lebar).
export default function SideFriends({ left, right, walker }) {
  const [show, setShow] = useState(false); // muncul setelah bagian atas terlewati

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={show ? 'friends show' : 'friends'} aria-hidden="true">
      {['left', 'right'].map(side => (
        <div className={`side ${side}`} key={side}>
          <Stars count={12} />
          {(side === 'left' ? left : right).map((buddy, i) => (
            <span className={i ? 'buddy bottom' : 'buddy top'} key={buddy.src}>
              <img src={buddy.src} alt="" />
            </span>
          ))}
        </div>
      ))}
      <span className="walker"><img src={walker} alt="" /></span>
    </div>
  );
}
