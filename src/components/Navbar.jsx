import { useCallback, useEffect, useState } from 'react';
import Brand from './Brand.jsx';
import { CloseIcon, MenuIcon } from './Icons.jsx';
import AuthDialog from './AuthDialog.jsx';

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
  const [authMode, setAuthMode] = useState(null);

  const closeAuth = useCallback(() => setAuthMode(null), []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    document.body.classList.add('menu-open');

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleNavClick = (label) => {
    setActiveLink(label);
    setMenuOpen(false);
  };

  const openAuth = (mode) => {
    setMenuOpen(false);
    setAuthMode(mode);
  };

  return (
    <>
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
            onClick={() => handleNavClick('Home')}
          >
            <Brand />
          </a>

          <div className="navbar__links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                className={`navbar__link ${activeLink === link.label ? 'is-active' : ''}`}
                href={link.href}
                aria-current={activeLink === link.label ? 'page' : undefined}
                onClick={() => handleNavClick(link.label)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar__actions">
            <button type="button" className="navbar__signin" onClick={() => openAuth('signin')}>
              Sign In
            </button>
            <button type="button" className="navbar__signup" onClick={() => openAuth('signup')}>
              Sign Up
            </button>
          </div>
        </nav>

        <div
          className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
          id="mobile-navigation"
          aria-hidden={!menuOpen}
        >
          <nav className="container mobile-nav__inner" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                className={`mobile-nav__link ${activeLink === link.label ? 'is-active' : ''}`}
                href={link.href}
                onClick={() => handleNavClick(link.label)}
              >
                <span>{link.label}</span>
                <span className="mobile-nav__index" aria-hidden="true">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      {authMode && (
        <AuthDialog
          mode={authMode}
          onClose={closeAuth}
          onSwitchMode={() => setAuthMode((current) => (current === 'signin' ? 'signup' : 'signin'))}
        />
      )}
    </>
  );
}
