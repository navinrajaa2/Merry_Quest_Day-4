import React from 'react';
import { Globe, MessageSquare, Share2, Tv } from 'lucide-react';
import gameLogo from '../assets/logo/GAME_LOGO.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              <img
                src={gameLogo}
                alt="Sprouts and Lands logo"
                className="footer__logo"
                loading="lazy"
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--golden-yellow)',
                    fontSize: '1.05rem',
                  }}
                >
                  SPROUTS AND LANDS
                </div>
                <div style={{ fontSize: '0.88rem', opacity: 0.8 }}>
                  Developed by Mosslight Studio
                </div>
              </div>
            </div>
            <p style={{ margin: '0 0 16px', fontSize: '0.94rem', opacity: 0.82 }}>
              A cozy single-player pixel-art adventure where five colorful
              companions explore vibrant lands and grow magical seedlings.
            </p>
            <div className="footer__socials" aria-label="Community placeholders">
              <a
                href="#prebook"
                className="social-pill"
                aria-label="Mosslight Studio Journal (placeholder)"
                title="Mosslight Studio Journal"
              >
                <Globe size={17} />
              </a>
              <a
                href="#prebook"
                className="social-pill"
                aria-label="Community Forum (placeholder)"
                title="Community Forum"
              >
                <MessageSquare size={17} />
              </a>
              <a
                href="#prebook"
                className="social-pill"
                aria-label="Gameplay Clips (placeholder)"
                title="Gameplay Clips"
              >
                <Tv size={17} />
              </a>
              <a
                href="#prebook"
                className="social-pill"
                aria-label="Share Sprouts and Lands (placeholder)"
                title="Share"
              >
                <Share2 size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#characters">Characters</a>
              </li>
              <li>
                <a href="#features">Gameplay</a>
              </li>
              <li>
                <a href="#worlds">Worlds</a>
              </li>
              <li>
                <a href="#garden">The Little Garden</a>
              </li>
              <li>
                <a href="#storybook">Storybook</a>
              </li>
              <li>
                <a href="#gallery">Gallery</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Official Release</h3>
            <ul className="footer__list">
              <li>Genre: Cozy Pixel-Art Adventure</li>
              <li>Release: 24 February 2027</li>
              <li>Time: 3:30 PM IST</li>
              <li>Price: Free</li>
              <li>Mode: Single Player</li>
              <li>Platforms: Steam &amp; Epic Games Store</li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Launch Pass</h3>
            <ul className="footer__list">
              <li>
                <a href="#prebook">Pre-Book Adventure</a>
              </li>
              <li>
                <a href="#prebook">Booking Lookup</a>
              </li>
              <li>
                <a href="#countdown">Release Countdown</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; 2026–2027 Mosslight Studio. Sprouts and Lands.
          </span>
          <span>Free • Single Player • Steam &amp; Epic Games Store</span>
        </div>
      </div>
    </footer>
  );
}
