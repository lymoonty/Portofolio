import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CalendarDays, X } from 'lucide-react';
import Gallery from './Gallery';
import Tags from './Tags';

// Jendela detail project. Tutup lewat tombol X, tombol Esc, atau klik area gelap.
export default function ProjectModal({ project, start, onClose }) {
  const dialog = useRef(null);
  const [closing, setClosing] = useState(false);

  // mainkan animasi tutup dulu, baru jendelanya benar-benar ditutup
  const close = () => setClosing(true);
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => dialog.current.close(), 200);
    return () => clearTimeout(timer);
  }, [closing]);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <dialog className={closing ? 'modal closing' : 'modal'} ref={dialog} onClose={onClose} aria-labelledby="modal-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === dialog.current && close()}>
      <button className="modal-close" onClick={close} aria-label="Tutup"><X size={20} /></button>
      <div className="modal-media">
        <Gallery images={project.images} ratio={project.ratio} start={start} />
      </div>
      <div className="modal-body" tabIndex={0}>
        <span className="date"><CalendarDays size={14} /> Dikerjakan {project.period}</span>
        <h3 id="modal-title">{project.title}</h3>
        <p className="modal-meta">{project.category} · {project.context}</p>
        <h4>Tentang project</h4>
        {project.details.map(text => <p key={text}>{text}</p>)}
        <h4>Fitur</h4>
        <ul className="bullets">{project.features.map(x => <li key={x}>{x}</li>)}</ul>
        <h4>Yang aku kerjakan</h4>
        <ul className="bullets">{project.points.map(x => <li key={x}>{x}</li>)}</ul>
        <Tags items={project.stack} />
        {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Lihat repository <ArrowUpRight size={16} /></a>}
      </div>
    </dialog>
  );
}
