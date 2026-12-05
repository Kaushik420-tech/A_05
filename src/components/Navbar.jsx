import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Brand from './Brand.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    if (!menuOpen) return undefined;

    document.body.classList.add('menu-open');

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    function handleResize() {
      if (window.innerWidth > 960) setMenuOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  function followLink(label) {
    setActiveLink(label);
    setMenuOpen(false);
  }

  function showAccountNotice() {
    setMenuOpen(false);
    toast.info('No account is needed for this stack builder demo.');
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Primary navigation">
        <button
          type="button"
          className="navbar__menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <CloseIcon size={21} /> : <MenuIcon />}
        </button>

        <a
          className="navbar__brand"
          href="#home"
          aria-label="DevStack home"
          onClick={() => followLink('Home')}
        >
          <Brand />
        </a>

        <div className="navbar__links">
          {navLinks.map((link) => (
            <a
              key={link.label}
              className={`navbar__link${activeLink === link.label ? ' is-active' : ''}`}
              href={link.href}
              aria-current={activeLink === link.label ? 'page' : undefined}
              onClick={() => followLink(link.label)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar__actions">
          <button type="button" className="navbar__signin" onClick={showAccountNotice}>
            Sign In
          </button>
          <button type="button" className="navbar__signup" onClick={showAccountNotice}>
            Sign Up
          </button>
        </div>
      </nav>

      <div
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-nav__inner container" aria-label="Mobile navigation">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              className={`mobile-nav__link${activeLink === link.label ? ' is-active' : ''}`}
              href={link.href}
              onClick={() => followLink(link.label)}
            >
              <span>{link.label}</span>
              <span className="mobile-nav__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
