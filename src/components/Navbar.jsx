import React, { useState, useEffect } from 'react';
import { Menu, X, Sprout, BookOpen } from 'lucide-react';
import gameLogo from '../assets/logo/GAME_LOGO.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Characters', href: '#characters' },
  { label: 'Worlds', href: '#worlds' },
  { label: 'Garden', href: '#garden' },
  { label: 'Story', href: '#storybook' },
  { label: 'Gallery', href: '#gallery' },
];

export default function Navbar({
  collectibleCount = 0,
  collectibleTotal = 8,
  onOpenCollectionBook,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Sprouts and Lands Home">
          <img
            src={gameLogo}
            alt="Sprouts and Lands official logo"
            className="navbar__logo"
          />
          <span className="navbar__brand-text">
            <span className="navbar__title">SPROUTS AND LANDS</span>
            <span className="navbar__studio">by Mosslight Studio</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="navbar__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          {onOpenCollectionBook && (
            <button
              type="button"
              className="btn btn-parchment navbar__collect-btn"
              onClick={onOpenCollectionBook}
              aria-label={`Open Collection Book (${collectibleCount} of ${collectibleTotal} discovered)`}
              title="Meadow Collection Book"
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>
                {collectibleCount}/{collectibleTotal}
              </span>
            </button>
          )}

          <a href="#prebook" className="btn btn-primary navbar__cta">
            <Sprout size={16} aria-hidden="true" />
            <span>Pre-book</span>
          </a>

          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-drawer__list">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="mobile-drawer__link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {onOpenCollectionBook && (
            <button
              type="button"
              className="btn btn-parchment"
              style={{ width: '100%' }}
              onClick={() => {
                setMenuOpen(false);
                onOpenCollectionBook();
              }}
            >
              <BookOpen size={17} aria-hidden="true" />
              <span>
                Collection Book ({collectibleCount}/{collectibleTotal})
              </span>
            </button>
          )}
          <a
            href="#prebook"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleLinkClick}
          >
            <Sprout size={18} aria-hidden="true" />
            <span>Pre-Book Your Adventure</span>
          </a>
        </div>
      </div>
    </header>
  );
}
