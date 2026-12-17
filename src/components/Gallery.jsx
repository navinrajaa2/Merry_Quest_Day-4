import React, { useState, useEffect, useCallback } from 'react';
import {
  Camera,
  Maximize2,
  Minimize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Gallery() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [ref, isVisible] = useScrollReveal();

  const isOpen = lightboxIndex !== null;

  const openLightbox = (idx) => {
    setFeaturedIndex(idx);
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    setIsFullscreen(false);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      const next =
        prev === null
          ? 0
          : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      setFeaturedIndex(next);
      return next;
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      const next = prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length;
      setFeaturedIndex(next);
      return next;
    });
  }, []);

  const stepGridHighlight = (delta) => {
    setFeaturedIndex(
      (prev) => (prev + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeLightbox, showPrev, showNext]);

  const activeItem = isOpen ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      ref={ref}
      className={`section gallery reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery__header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <Camera size={14} aria-hidden="true" />
              <span>Gameplay Screenshots</span>
            </span>
            <h2 id="gallery-heading" className="section-title">
              Inside the Pocket Adventure
            </h2>
            <p className="section-lead">
              View all four official gameplay screenshots in their original
              portrait framing. Click any frame for fullscreen lightbox viewing
              and keyboard navigation.
            </p>
          </div>

          <div className="gallery__quick-nav" aria-label="Cycle gallery highlights">
            <button
              type="button"
              className="btn btn-parchment"
              style={{ padding: '9px 12px' }}
              onClick={() => stepGridHighlight(-1)}
              aria-label="Highlight previous screenshot"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '9px 14px', fontSize: '0.78rem' }}
              onClick={() => openLightbox(featuredIndex)}
            >
              <Maximize2 size={14} aria-hidden="true" />
              <span>View Screen {featuredIndex + 1}</span>
            </button>
            <button
              type="button"
              className="btn btn-parchment"
              style={{ padding: '9px 12px' }}
              onClick={() => stepGridHighlight(1)}
              aria-label="Highlight next screenshot"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="gallery__grid" style={{ marginTop: '34px' }}>
          {GALLERY_ITEMS.map((item, idx) => {
            const isHighlighted = idx === featuredIndex;
            return (
              <button
                key={item.id}
                type="button"
                className={`gallery-shot ${isHighlighted ? 'is-highlighted' : ''}`}
                onClick={() => openLightbox(idx)}
                aria-label={`Open screenshot ${idx + 1}: ${item.title}`}
              >
                <div className="gallery-shot__frame">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="gallery-shot__overlay">
                    <Maximize2 size={12} aria-hidden="true" />
                    <span>Expand</span>
                  </span>
                </div>
                <div className="gallery-shot__caption">
                  <span className="gallery-shot__title">{item.title}</span>
                  <span className="gallery-shot__desc">{item.caption}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {isOpen && activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={closeLightbox}
        >
          <div
            className={`lightbox__dialog ${isFullscreen ? 'is-fullscreen' : ''}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox__top">
              <span className="lightbox__counter">
                GAMEPLAY {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="lightbox__close"
                  aria-label={isFullscreen ? 'Exit expanded view' : 'Expand view'}
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  title={isFullscreen ? 'Standard view' : 'Fullscreen view'}
                >
                  {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
                </button>
                <button
                  type="button"
                  className="lightbox__close"
                  aria-label="Close gallery lightbox"
                  onClick={closeLightbox}
                  autoFocus
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox__media">
              <img
                key={activeItem.id}
                src={activeItem.image}
                alt={activeItem.alt}
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__footer">
              <div className="lightbox__meta">
                <h3 id="lightbox-title">{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
              <div className="lightbox__nav">
                <button
                  type="button"
                  className="btn btn-parchment"
                  style={{ padding: '8px 12px' }}
                  aria-label="Previous screenshot"
                  onClick={showPrev}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn-parchment"
                  style={{ padding: '8px 12px' }}
                  aria-label="Next screenshot"
                  onClick={showNext}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
