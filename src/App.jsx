import { useState } from 'react';
import {
  UserRound, BriefcaseBusiness, FolderGit2, Code2, GraduationCap,
  MapPin, Mail, Instagram, Github, ArrowUpRight, Menu, X
} from 'lucide-react';
import { profile, projects, skillGroups } from './data';
import SectionCard from './components/SectionCard';
import Splash from './components/Splash';
import Stars from './components/Stars';
import Effects from './components/Effects';
import SideFriends from './components/SideFriends';
import Gallery from './components/Gallery';
import ProjectModal from './components/ProjectModal';
import Tags from './components/Tags';

const img = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const images = {
  photo: img('foto_bingkai.jpg'),
  frame: img('bingkai.webp'),
  flying: img('cinna_terbang.webp'),
  berry: img('cinna_stroberi.webp'),
  happy: img('cinna_senang.webp'),
  flower: img('cinna_bunga.webp'),
  sitting: img('cinna_duduk.webp')
};

const icons = {
  cherrybomb: img('icon_cherrybomb.webp'),
  karirmatch: img('icon_karirmatch.webp'),
  bunga: img('icon_bunga.webp')
};

const sections = [
  { id: 'about', title: 'About Me', subtitle: 'Semua tentang aku', icon: UserRound, tone: 'sky' },
  { id: 'projects', title: 'Projects', subtitle: 'Project apa saja yang pernah dibuat?', icon: FolderGit2, tone: 'butter' },
  { id: 'experience', title: 'Experience', subtitle: 'Bagaimana pengalamanku?', icon: BriefcaseBusiness, tone: 'mint' },
  { id: 'skills', title: 'Skills & Tech Stack', subtitle: 'Apa saja tech stack yang dikuasai?', icon: Code2, tone: 'lilac' },
  { id: 'education', title: 'Education', subtitle: 'Cerita tentang pendidikanku', icon: GraduationCap, tone: 'blush' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [detail, setDetail] = useState(null); // project yang detailnya sedang dibuka

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  };

  return (
    <>
      <Splash image={images.flying} onDone={() => setReady(true)} />
      <Effects mascot={images.flying} toTop={images.berry} />
      <SideFriends
        left={[{ src: images.happy }, { src: images.flower }]}
        right={[{ src: images.sitting }, { src: images.berry }]}
        walker={images.flying}
      />
      <header className="topbar">
        <div className="wrap">
          <button className="brand" onClick={() => window.scrollTo({ top: 0 })}>Nabila's Portfolio</button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {sections.map(s => <button key={s.id} onClick={() => goTo(s.id)}>{s.title}</button>)}
          </nav>
        </div>
      </header>

      <main>
        <section className={ready ? 'hero wrap ready' : 'hero wrap'}>
          <Stars count={14} />
          <div className="hero-copy">
            <h1 aria-label="Hai, aku Nabila!">
              {'Hai, aku Nabila!'.split(' ').map((word, w, words) => (
                <span className="word" aria-hidden="true" key={word}>
                  {[...word].map((letter, i) => (
                    <span className="letter" key={i} style={{ '--i': words.slice(0, w).join('').length + i }}>{letter}</span>
                  ))}
                </span>
              ))}
            </h1>
            <p>Mahasiswi Informatika yang tertarik dengan dunia teknologi dan pengembangan perangkat lunak. Aku suka mengeksplorasi ide, mempelajari hal baru, dan mengubahnya menjadi karya digital melalui pengembangan web maupun aplikasi.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => goTo('projects')}>Lihat project-ku</button>
              <a className="ghost-btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            </div>
            <p className="hero-location"><MapPin size={16} /> {profile.location}</p>
          </div>
          <div className="frame-area">
          <figure className="photo-frame">
            <img className="photo" src={images.photo} alt="Foto Nabila Putri Karni" />
            <img className="frame" src={images.frame} alt="" />
          </figure>
          <img className="hero-flyer" src={images.flying} alt="" />
          </div>
        </section>

        <div className="sheet">
          <section className="directory wrap">
            <img className="sticker flying" src={images.flying} alt="" />
            <h2>A Little About Me</h2>
            <div className="section-list">
              {sections.map(s => <SectionCard key={s.id} {...s} onClick={() => goTo(s.id)} />)}
            </div>
          </section>

          <section className="content wrap" id="about">
            <h2>About me</h2>
            <div className="card"><p>{profile.summary}</p></div>
          </section>

          <section className="content wrap" id="projects">
            <h2>Projects</h2>
            <div className="project-grid">
              {projects.map(p => (
                <article className="card project" key={p.title}>
                  <Gallery images={p.images} ratio={p.ratio} onOpen={(start) => setDetail({ project: p, start })} />
                  <img className="project-mark" src={icons[p.icon]} alt="" />
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Tags items={p.stack} />
                  <div className="project-actions">
                    <button className="project-link" onClick={() => setDetail({ project: p, start: 0 })}>Lihat detail</button>
                    {p.link && <a className="project-link" href={p.link} target="_blank" rel="noreferrer">Lihat repository <ArrowUpRight size={16} /></a>}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="content wrap" id="experience">
            <h2>Experience</h2>
            <p className="intro">Pengalaman dari proyek akademik.</p>
            <ol className="timeline">
              {[...projects].sort((a, b) => order(a) - order(b)).map(p => (
                <li className="card" key={p.title}>
                  <span className="date">{p.period}</span>
                  <h3>{p.title}</h3>
                  <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="content wrap" id="skills">
            <h2>Skills & tech stack</h2>
            <div className="card">
              {skillGroups.map(g => (
                <div className="skill-row" key={g.title}><h3>{g.title}</h3><Tags items={g.items} /></div>
              ))}
            </div>
          </section>

          <section className="content wrap" id="education">
            <h2>Education</h2>
            <div className="card">
              <span className="date">Juli 2024 – Juni 2028</span>
              <h3>Universitas Mulawarman</h3>
              <p>S1 Informatika · Samarinda, Kalimantan Timur</p>
            </div>
          </section>

          <section className="contact wrap" id="contact">
            <img className="sticker berry" src={images.berry} alt="" />
            <h2>Terima kasih telah mengunjungi portofolio saya!</h2>
            <p>Mari terhubung dan menciptakan sesuatu bersama!</p>
            <div className="contact-links">
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer" > {profile.email} </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /> instagram.com/na_bilapk</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> github.com/lymoonty</a>
            </div>
          </section>
        </div>
      </main>
      {detail && <ProjectModal {...detail} onClose={() => setDetail(null)} />}
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}

const order = (p) => p.title.startsWith('Klasifikasi') ? 0 : p.title.startsWith('CherryBomb') ? 1 : 2;

export default App;
