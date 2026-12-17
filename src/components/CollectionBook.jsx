import React, { useEffect } from 'react';
import { BookOpen, X, RotateCcw, Sparkles, Lock } from 'lucide-react';
import { COLLECTIBLES } from '../data/collectibles';

export function CollectibleSprite({ category, color, accent, muted = false }) {
  const fill = muted ? '#6D6557' : color;
  const hi = muted ? '#8B8273' : accent;
  const stroke = '#2B2219';

  if (category === 'Magical Seed') {
    return (
      <svg width="28" height="28" viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="6" y="1" width="2" height="2" fill={hi} />
        <rect x="5" y="3" width="4" height="2" fill={fill} />
        <rect x="4" y="5" width="6" height="5" fill={fill} />
        <rect x="5" y="10" width="4" height="2" fill={stroke} />
        <rect x="5" y="5" width="2" height="3" fill={hi} />
      </svg>
    );
  }

  if (category === 'Tiny Star') {
    return (
      <svg width="28" height="28" viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="6" y="1" width="2" height="3" fill={fill} />
        <rect x="2" y="5" width="10" height="2" fill={fill} />
        <rect x="4" y="4" width="6" height="4" fill={hi} />
        <rect x="4" y="8" width="2" height="3" fill={fill} />
        <rect x="8" y="8" width="2" height="3" fill={fill} />
        <rect x="3" y="11" width="2" height="2" fill={stroke} />
        <rect x="9" y="11" width="2" height="2" fill={stroke} />
      </svg>
    );
  }

  if (category === 'Glowing Crystal') {
    return (
      <svg width="28" height="28" viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="6" y="1" width="2" height="2" fill={hi} />
        <rect x="5" y="3" width="4" height="2" fill={fill} />
        <rect x="4" y="5" width="6" height="5" fill={fill} />
        <rect x="5" y="10" width="4" height="2" fill={fill} />
        <rect x="6" y="12" width="2" height="1" fill={stroke} />
        <rect x="5" y="4" width="1" height="5" fill={hi} />
      </svg>
    );
  }

  // Hidden Flower
  return (
    <svg width="28" height="28" viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="8" width="2" height="5" fill={muted ? '#5B554B' : '#244B35'} />
      <rect x="5" y="1" width="4" height="2" fill={fill} />
      <rect x="5" y="6" width="4" height="2" fill={fill} />
      <rect x="3" y="3" width="2" height="3" fill={fill} />
      <rect x="9" y="3" width="2" height="3" fill={fill} />
      <rect x="5" y="3" width="4" height="3" fill={hi} />
    </svg>
  );
}

export default function CollectionBook({
  isOpen,
  onClose,
  discoveredIds,
  onResetCollection,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const foundSet = new Set(discoveredIds);
  const foundCount = discoveredIds.length;
  const totalCount = COLLECTIBLES.length;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="collection-book-title"
      onClick={onClose}
    >
      <div
        className="collection-book"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="collection-book__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={22} color="var(--golden-yellow)" aria-hidden="true" />
            <div>
              <h3 id="collection-book-title" className="collection-book__title">
                Meadow Collection Book
              </h3>
              <p className="collection-book__sub">
                Website Discovery Journal • {foundCount} of {totalCount} Found
              </p>
            </div>
          </div>

          <button
            type="button"
            className="lightbox__close"
            aria-label="Close Collection Book"
            onClick={onClose}
            autoFocus
          >
            <X size={18} />
          </button>
        </div>

        <div className="collection-book__progress-wrap">
          <div className="collection-book__progress-bar">
            <div
              className="collection-book__progress-fill"
              style={{ width: `${(foundCount / totalCount) * 100}%` }}
            />
          </div>
          {foundCount === totalCount && (
            <span className="collection-book__complete-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>All Collectibles Found!</span>
            </span>
          )}
        </div>

        <div className="collection-book__grid">
          {COLLECTIBLES.map((item) => {
            const isFound = foundSet.has(item.id);
            return (
              <div
                key={item.id}
                className={`collect-card ${isFound ? 'is-found' : 'is-locked'}`}
              >
                <div className="collect-card__icon">
                  <CollectibleSprite
                    category={item.category}
                    color={item.color}
                    accent={item.accent}
                    muted={!isFound}
                  />
                </div>
                <div className="collect-card__body">
                  <span className="collect-card__cat">
                    {isFound ? item.category : (
                      <>
                        <Lock size={11} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4 }} aria-hidden="true" />
                        Undiscovered
                      </>
                    )}
                  </span>
                  <h4 className="collect-card__name">
                    {isFound ? item.name : 'Mystery Collectible'}
                  </h4>
                  <p className="collect-card__desc">
                    {isFound ? item.note : `Hint: ${item.hint}`}
                  </p>
                  <span className="collect-card__world">{item.worldTitle}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="collection-book__footer">
          <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
            Original website exploration feature—saved automatically in your
            browser.
          </span>
          {foundCount > 0 && (
            <button
              type="button"
              className="btn btn-parchment"
              style={{ padding: '7px 12px', fontSize: '0.76rem' }}
              onClick={onResetCollection}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset Journal</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
