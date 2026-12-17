import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Compass,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Check,
} from 'lucide-react';
import { WORLDS, WORLD_IDS } from '../data/worlds';
import { COLLECTIBLES } from '../data/collectibles';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CollectibleSprite } from './CollectionBook';

export default function Worlds({
  visitedWorldIds,
  onVisitWorld,
  discoveredCollectibleIds,
  onDiscoverCollectible,
  onOpenCollectionBook,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentWorld = WORLDS[activeIndex] || WORLDS[0];
  const [activeHotspotId, setActiveHotspotId] = useState(
    currentWorld.hotspots[0]?.id || null
  );
  const [discoveryToast, setDiscoveryToast] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (!discoveryToast) return undefined;
    const timer = window.setTimeout(() => setDiscoveryToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [discoveryToast]);

  const selectWorld = (index) => {
    const target = WORLDS[index];
    setActiveIndex(index);
    setActiveHotspotId(target.hotspots[0]?.id || null);
    if (onVisitWorld) {
      onVisitWorld(target.id);
    }
  };

  const handlePrevWorld = () => {
    const prevIdx = (activeIndex - 1 + WORLDS.length) % WORLDS.length;
    selectWorld(prevIdx);
  };

  const handleNextWorld = () => {
    const nextIdx = (activeIndex + 1) % WORLDS.length;
    selectWorld(nextIdx);
  };

  const handleCollectibleClick = (collectible) => {
    const result = onDiscoverCollectible(collectible.id);
    setDiscoveryToast({
      id: collectible.id,
      name: collectible.name,
      category: collectible.category,
      isNew: result?.isNew ?? false,
    });
  };

  const selectedHotspot =
    currentWorld.hotspots.find((spot) => spot.id === activeHotspotId) ||
    currentWorld.hotspots[0];

  const worldCollectibles = COLLECTIBLES.filter(
    (item) => item.worldId === currentWorld.id
  );
  const foundSet = new Set(discoveredCollectibleIds);
  const visitedSet = new Set(visitedWorldIds);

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
              <span>Interactive Pixel Overworld • Website Demo</span>
            </span>
            <h2 id="worlds-heading" className="section-title section-title--light">
              Explore the Living World Map
            </h2>
            <p className="section-lead section-lead--light">
              Click any region node on the meadow map below to travel between
              the four official environments, inspect landmarks, and uncover
              hidden website collectibles.
            </p>
          </div>

          <div className="worlds__header-actions">
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '10px 16px', fontSize: '0.8rem' }}
              onClick={onOpenCollectionBook}
            >
              <BookOpen size={16} aria-hidden="true" />
              <span>
                Collection ({discoveredCollectibleIds.length}/{COLLECTIBLES.length})
              </span>
            </button>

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
        </div>

        {/* Interactive Pixel-Art Overworld Map */}
        <div className="overworld-map" role="region" aria-label="Interactive overworld map">
          <div className="overworld-map__topbar">
            <span className="overworld-map__title">
              OVERWORLD TRAIL • DISCOVERED {visitedSet.size}/{WORLD_IDS.length} REGIONS
            </span>
            <span className="overworld-map__legend">
              Click a map node to visit • Look for shimmering items inside each scene
            </span>
          </div>

          <div className="overworld-map__canvas">
            <span className="overworld-map__cloud overworld-map__cloud--1" aria-hidden="true" />
            <span className="overworld-map__cloud overworld-map__cloud--2" aria-hidden="true" />

            {/* Winding dotted overworld trail SVG */}
            <svg
              className="overworld-map__trail"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 16 58 Q 27 42 39 34 T 63 60 T 84 36"
                fill="none"
                stroke="#795A40"
                strokeWidth="2.4"
                strokeDasharray="3 2.5"
              />
            </svg>

            {WORLDS.map((world, idx) => {
              const isCurrent = idx === activeIndex;
              const isVisited = visitedSet.has(world.id);
              const worldFoundCount = COLLECTIBLES.filter(
                (c) => c.worldId === world.id && foundSet.has(c.id)
              ).length;

              return (
                <button
                  key={world.id}
                  type="button"
                  className={`map-node ${isCurrent ? 'is-current' : ''} ${
                    isVisited ? 'is-visited' : ''
                  }`}
                  style={{ left: `${world.mapPos.x}%`, top: `${world.mapPos.y}%` }}
                  onClick={() => selectWorld(idx)}
                  aria-label={`${world.title}${isVisited ? ' (Discovered)' : ''}`}
                  aria-pressed={isCurrent}
                >
                  <span className="map-node__thumb-wrap">
                    <img src={world.image} alt="" className="map-node__thumb" />
                    {isVisited && (
                      <span className="map-node__badge" title="Discovered">
                        <Check size={10} strokeWidth={3} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span className="map-node__label">{world.title}</span>
                  <span className="map-node__stars">
                    {worldFoundCount}/2 items
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Environment Stage + Hotspots + Hidden Collectibles */}
        <div className="worlds__explorer" style={{ marginTop: '24px' }}>
          <div className="worlds__stage">
            <div className="worlds__image-wrap">
              <img
                key={currentWorld.id}
                src={currentWorld.image}
                alt={`${currentWorld.title} environment illustration`}
                className="worlds__image"
              />

              {/* Landmark Hotspots */}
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

              {/* Hidden Collectibles */}
              {worldCollectibles.map((item) => {
                const isFound = foundSet.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`world-collectible ${isFound ? 'is-found' : ''}`}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    onClick={() => handleCollectibleClick(item)}
                    aria-label={
                      isFound
                        ? `${item.name} already collected`
                        : `Discover hidden collectible: ${item.name}`
                    }
                    title={isFound ? `${item.name} (Collected)` : 'Click to collect!'}
                  >
                    <span className="world-collectible__glow" aria-hidden="true" />
                    <CollectibleSprite
                      category={item.category}
                      color={item.color}
                      accent={item.accent}
                    />
                    {isFound && (
                      <span className="world-collectible__check" aria-hidden="true">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}

              {discoveryToast && (
                <div className="discovery-toast" role="status" aria-live="polite">
                  <Sparkles size={16} aria-hidden="true" />
                  <span>
                    {discoveryToast.isNew
                      ? `Discovered ${discoveryToast.category}: ${discoveryToast.name}!`
                      : `Already in Collection Book: ${discoveryToast.name}`}
                  </span>
                </div>
              )}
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

              <div className="worlds__info-bottom">
                <span
                  style={{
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
                </span>

                <span className="worlds__collect-pill">
                  Hidden items in scene:{' '}
                  {worldCollectibles.filter((c) => foundSet.has(c.id)).length} /{' '}
                  {worldCollectibles.length}
                </span>
              </div>
            </div>
          </div>

          <div
            className="worlds__selector"
            role="tablist"
            aria-label="Select a world environment"
          >
            {WORLDS.map((world, idx) => {
              const isSelected = idx === activeIndex;
              const isVisited = visitedSet.has(world.id);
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
                    <span className="world-card-btn__title">
                      {world.title}{' '}
                      {isVisited && (
                        <span className="world-card-btn__visited">• Discovered</span>
                      )}
                    </span>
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
