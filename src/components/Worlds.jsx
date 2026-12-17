import React, { useState } from 'react';
import { MapPin, Compass, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { WORLDS } from '../data/worlds';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Worlds() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentWorld = WORLDS[activeIndex] || WORLDS[0];
  const [activeHotspotId, setActiveHotspotId] = useState(
    currentWorld.hotspots[0]?.id || null
  );
  const [ref, isVisible] = useScrollReveal();

  const selectWorld = (index) => {
    const target = WORLDS[index];
    setActiveIndex(index);
    setActiveHotspotId(target.hotspots[0]?.id || null);
  };

  const handlePrevWorld = () => {
    const prevIdx = (activeIndex - 1 + WORLDS.length) % WORLDS.length;
    selectWorld(prevIdx);
  };

  const handleNextWorld = () => {
    const nextIdx = (activeIndex + 1) % WORLDS.length;
    selectWorld(nextIdx);
  };

  const selectedHotspot =
    currentWorld.hotspots.find((spot) => spot.id === activeHotspotId) ||
    currentWorld.hotspots[0];

  return (
    <section
      id="worlds"
      ref={ref}
      className={`section worlds reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="worlds-heading"
    >
      <div className="container">
        <div className="worlds__header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow section-eyebrow--gold">
              <Compass size={14} aria-hidden="true" />
              <span>Interactive World Explorer</span>
            </span>
            <h2 id="worlds-heading" className="section-title section-title--light">
              Explore the Lands
            </h2>
            <p className="section-lead section-lead--light">
              Select any of the four official environments and click the pixel
              markers on the landscape to inspect scenic landmarks.
            </p>
          </div>

          <div className="worlds__step-controls" aria-label="Cycle locations">
            <button
              type="button"
              className="btn btn-parchment"
              style={{ padding: '10px 14px' }}
              onClick={handlePrevWorld}
              aria-label="Previous environment"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="worlds__step-count">
              0{activeIndex + 1} / 0{WORLDS.length}
            </span>
            <button
              type="button"
              className="btn btn-parchment"
              style={{ padding: '10px 14px' }}
              onClick={handleNextWorld}
              aria-label="Next environment"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="worlds__explorer" style={{ marginTop: '34px' }}>
          <div className="worlds__stage">
            <div className="worlds__image-wrap">
              <img
                key={currentWorld.id}
                src={currentWorld.image}
                alt={`${currentWorld.title} environment illustration`}
                className="worlds__image"
              />

              {/* Subtle Interactive Pixel Hotspots */}
              {currentWorld.hotspots.map((spot) => {
                const isHotspotActive = selectedHotspot?.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    className={`world-hotspot ${isHotspotActive ? 'is-active' : ''}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    onClick={() => setActiveHotspotId(spot.id)}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isHotspotActive}
                  >
                    <span className="world-hotspot__pulse" aria-hidden="true" />
                    <span className="world-hotspot__dot" aria-hidden="true" />
                    <span className="world-hotspot__tag">{spot.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="worlds__info">
              <div className="worlds__info-top">
                <h3 className="worlds__name">{currentWorld.title}</h3>
                <span className="worlds__mood">{currentWorld.mood}</span>
              </div>
              <p className="worlds__desc">{currentWorld.description}</p>

              {selectedHotspot && (
                <div className="worlds__hotspot-note" aria-live="polite">
                  <Sparkles size={15} color="var(--forest-green)" aria-hidden="true" />
                  <div>
                    <strong>{selectedHotspot.label}:</strong>{' '}
                    <span>{selectedHotspot.detail}</span>
                  </div>
                </div>
              )}

              <p
                style={{
                  margin: '12px 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.74rem',
                  color: 'var(--earth-brown)',
                }}
              >
                <MapPin
                  size={13}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                  aria-hidden="true"
                />
                {currentWorld.highlights}
              </p>
            </div>
          </div>

          <div
            className="worlds__selector"
            role="tablist"
            aria-label="Select a world environment"
          >
            {WORLDS.map((world, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={world.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`world-card-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => selectWorld(idx)}
                >
                  <img
                    src={world.image}
                    alt=""
                    className="world-card-btn__thumb"
                    loading="lazy"
                  />
                  <span>
                    <span className="world-card-btn__title">{world.title}</span>
                    <span className="world-card-btn__sub">{world.shortDesc}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
