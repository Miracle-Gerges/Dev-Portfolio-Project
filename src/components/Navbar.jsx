import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../utils/scroll';

const LINKS = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'عني' },
  { id: 'projects', label: 'المشاريع' },
  { id: 'blog', label: 'المدونة' },
  { id: 'contact', label: 'تواصل' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const goTo = (e, id) => {
    scrollToSection(e, id);
    setOpen(false);
  };

  return (
    <header ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
     <a href="#home" className="logo">
  (De<span className="logo-highlight">V</span>portfolio/)
       </a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {LINKS.map((link) => <a key={link.id} href={`#${link.id}`} onClick={(e) => goTo(e, link.id)}>{link.label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label="تغيير الوضع">{theme === 'dark' ? '☀️' : '🌙'}</button>
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="فتح القائمة">{open ? '✕' : '☰'}</button>
      </div>
    </header>
  );
}
