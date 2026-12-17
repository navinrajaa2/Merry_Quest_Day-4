import React from 'react';
import { Sprout, Compass } from 'lucide-react';
import ctaArtwork from '../assets/promo/frame-3.png';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FinalCTA() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      ref={ref}
      className={`final-cta reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="final-cta-heading"
    >
      <img
        src={ctaArtwork}
        alt="The five companions beneath a moonlit oak tree surrounded by sprouts"
        className="final-cta__bg"
        loading="lazy"
      />
      <div className="container">
        <div className="final-cta__box">
          <h2 id="final-cta-heading" className="final-cta__title">
            &ldquo;Every little sprout has a story.&rdquo;
          </h2>
          <p className="final-cta__sub">
            Your next adventure is waiting in the meadow.
          </p>
          <div className="final-cta__actions">
            <a href="#prebook" className="btn btn-primary">
              <Sprout size={18} aria-hidden="true" />
              <span>Pre-Book Your Adventure</span>
            </a>
            <a href="#worlds" className="btn btn-parchment">
              <Compass size={18} aria-hidden="true" />
              <span>Explore the World</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
