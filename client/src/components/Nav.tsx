import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

const SECTION_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#listen', label: 'Listen' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // On the home page these are same-page anchor jumps; anywhere else they
  // need to route back to "/" first before the browser can jump to the hash.
  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header className={`nav ${scrolled || !isHome ? 'nav--solid' : ''}`}>
      <div className="wrap nav__row">
        <a href={sectionHref('#top')} className="nav__mark">

          <span className="nav__mark-text">
            The Higher Keys
            <em>Est. Brown University</em>
          </span>
        </a>

        <nav className="nav__links">
          {SECTION_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)} className="nav__link">
              {link.label}
            </a>
          ))}
          <Link to="/news" className="nav__link">
            What's New
          </Link>
          <Link to="/members" className="nav__link">
            Members
          </Link>
        </nav>

        <a href={sectionHref('#contact')} className="btn btn-outline nav__cta">
          Book Us
        </a>

        <button
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav__sheet">
          {SECTION_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <Link to="/news" onClick={() => setOpen(false)}>
            What's New
          </Link>
          <Link to="/members" onClick={() => setOpen(false)}>
            Members
          </Link>
          <a href={sectionHref('#contact')} onClick={() => setOpen(false)} className="nav__sheet-cta">
            Book Us
          </a>
        </div>
      )}
    </header>
  );
}
