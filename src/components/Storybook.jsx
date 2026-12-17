import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { STORYBOOK_SCENES } from '../data/storybook';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Storybook() {
  const [pageIndex, setPageIndex] = useState(0);
  const [ref, isVisible] = useScrollReveal();

  const scene = STORYBOOK_SCENES[pageIndex] || STORYBOOK_SCENES[0];

  const handlePrev = () => {
    setPageIndex(
      (prev) => (prev - 1 + STORYBOOK_SCENES.length) % STORYBOOK_SCENES.length
    );
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % STORYBOOK_SCENES.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="storybook"
      ref={ref}
      className={`section storybook-section reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="storybook-heading"
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow section-eyebrow--gold">
            <BookOpen size={14} aria-hidden="true" />
            <span>Illustrated Storybook • Website Showcase</span>
          </span>
          <h2 id="storybook-heading" className="section-title">
            Pages from the Meadow
          </h2>
          <p className="section-lead">
            Turn through five illustrated scenes showcasing official promotional
            and environment artwork from Sprouts and Lands.
          </p>
        </div>

        <div
          className="storybook-book"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Interactive Storybook—use Left and Right arrows or buttons to turn pages"
        >
          <div className="storybook-book__pages">
            <div className="storybook-page storybook-page--art">
              <div className="storybook-art-frame">
                <img
                  key={scene.id}
                  src={scene.image}
                  alt={scene.alt}
                  className="storybook-art-img"
                  loading="lazy"
                />
              </div>
              <div className="storybook-art-meta">
                <span>{scene.chapter}</span>
                <span>{scene.subtitle}</span>
              </div>
            </div>

            <div className="storybook-spine" aria-hidden="true" />

            <div key={`${scene.id}-text`} className="storybook-page storybook-page--text">
              <span className="storybook-chapter-pill">{scene.chapter}</span>
              <h3 className="storybook-title">{scene.title}</h3>
              <p className="storybook-desc">{scene.description}</p>

              <div className="storybook-cameo">
                <img
                  src={scene.companionSprite}
                  alt={scene.companionName}
                  className="pixel-art storybook-cameo__sprite"
                />
                <div>
                  <span className="storybook-cameo__label">Featured Companion</span>
                  <span className="storybook-cameo__name">{scene.companionName}</span>
                </div>
              </div>

              <div className="storybook-controls">
                <button
                  type="button"
                  className="btn btn-parchment"
                  style={{ padding: '9px 14px' }}
                  onClick={handlePrev}
                  aria-label="Previous storybook page"
                >
                  <ChevronLeft size={17} aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <div className="storybook-dots" role="tablist" aria-label="Storybook pages">
                  {STORYBOOK_SCENES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === pageIndex}
                      aria-label={`Go to ${item.chapter}: ${item.title}`}
                      className={`storybook-dot ${idx === pageIndex ? 'is-active' : ''}`}
                      onClick={() => setPageIndex(idx)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '9px 14px' }}
                  onClick={handleNext}
                  aria-label="Next storybook page"
                >
                  <span>Next</span>
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
