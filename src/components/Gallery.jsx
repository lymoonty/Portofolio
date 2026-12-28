import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Deretan screenshot yang bisa digeser (swipe, scroll, atau tombol panah).
export default function Gallery({ images, ratio, start = 0, onOpen }) {
  const track = useRef(null);
  const [index, setIndex] = useState(start);

  // saat pertama tampil, langsung loncat ke gambar yang tadi diklik
  // (ditunda satu frame karena lebar jendela detail belum ada saat baru dipasang)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      track.current.scrollTo({ left: start * track.current.clientWidth, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [start]);

  const go = (i) => track.current.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' });
  const onScroll = (e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth));
  const many = images.length > 1;

  return (
    <div className={ratio < 1.3 ? 'gallery tall' : 'gallery'} style={{ '--r': ratio }}>
      <div className="gallery-track" ref={track} onScroll={onScroll}>
        {images.map((image, i) => {
          const picture = <img src={`${import.meta.env.BASE_URL}images/${image.file}`} alt={image.alt} />;
          return onOpen
            ? <button className="gallery-slide" key={image.file} onClick={() => onOpen(i)} aria-label={`Lihat detail: ${image.alt}`}>{picture}</button>
            : <div className="gallery-slide" key={image.file}>{picture}</div>;
        })}
      </div>
      {many && (
        <>
          <button className="gallery-nav prev" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Gambar sebelumnya"><ChevronLeft size={20} /></button>
          <button className="gallery-nav next" onClick={() => go(index + 1)} disabled={index === images.length - 1} aria-label="Gambar berikutnya"><ChevronRight size={20} /></button>
          <span className="gallery-count">{index + 1} / {images.length}</span>
        </>
      )}
    </div>
  );
}
