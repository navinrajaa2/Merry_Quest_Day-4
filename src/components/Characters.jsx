import React, { useState, useEffect } from 'react';
import { Eye, ArrowRight, Footprints, Pause, Play, Sparkles, MessageCircle } from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { WORLD_IDS } from '../data/worlds';
import { getWorldPreferences, saveWorldPreferences } from '../utils/worldProgressStorage';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PixelFlower } from './PixelFlora';

const POSES = [
  { id: 'front', label: 'Front', icon: Eye },
  { id: 'side', label: 'Side', icon: ArrowRight },
  { id: 'walk', label: 'Walking', icon: Footprints },
];

function CompanionReactionBurst({ reactionType }) {
  if (reactionType === 'droplets') {
    return (
      <svg width="44" height="26" viewBox="0 0 22 13" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="2" width="2" height="3" fill="#1B9CE2" />
        <rect x="3" y="5" width="4" height="3" fill="#9ACCEB" />
        <rect x="15" y="1" width="2" height="3" fill="#1B9CE2" />
        <rect x="14" y="4" width="4" height="3" fill="#9ACCEB" />
        <rect x="10" y="6" width="2" height="3" fill="#FCF8EB" />
      </svg>
    );
  }
  if (reactionType === 'stars') {
    return (
      <svg width="44" height="26" viewBox="0 0 22 13" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="4" y="2" width="2" height="4" fill="#EACB77" />
        <rect x="3" y="3" width="4" height="2" fill="#EACB77" />
        <rect x="15" y="1" width="2" height="4" fill="#FCF8EB" />
        <rect x="14" y="2" width="4" height="2" fill="#FCF8EB" />
        <rect x="10" y="6" width="2" height="2" fill="#9ACCEB" />
      </svg>
    );
  }
  if (reactionType === 'sunbeams') {
    return (
      <svg width="44" height="26" viewBox="0 0 22 13" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="9" y="1" width="4" height="4" fill="#EACB77" />
        <rect x="5" y="3" width="2" height="2" fill="#FCF8EB" />
        <rect x="15" y="3" width="2" height="2" fill="#FCF8EB" />
        <rect x="10" y="7" width="2" height="3" fill="#E5971A" />
      </svg>
    );
  }
  if (reactionType === 'prism') {
    return (
      <svg width="44" height="26" viewBox="0 0 22 13" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="3" width="3" height="3" fill="#F06262" />
        <rect x="7" y="1" width="3" height="3" fill="#EACB77" />
        <rect x="11" y="2" width="3" height="3" fill="#7BD88F" />
        <rect x="15" y="1" width="3" height="3" fill="#6EC6F0" />
        <rect x="18" y="4" width="3" height="3" fill="#9B7CE8" />
      </svg>
    );
  }
  // petals (default for Lily)
  return (
    <svg width="44" height="26" viewBox="0 0 22 13" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="2" width="3" height="3" fill="#EA9AB8" />
      <rect x="14" y="1" width="3" height="3" fill="#F9CFE0" />
      <rect x="9" y="5" width="3" height="3" fill="#EC3E82" />
      <rect x="10" y="6" width="1" height="1" fill="#FCF8EB" />
    </svg>
  );
}

export default function Characters() {
  const [initialPrefs] = useState(() => getWorldPreferences(WORLD_IDS));
  const [selectedId, setSelectedId] = useState(initialPrefs.selectedCompanionId);
  const [pose, setPose] = useState(initialPrefs.preferredPose);
  const [isAnimating, setIsAnimating] = useState(true);
  const [reactionTick, setReactionTick] = useState(0);
  const [isReacting, setIsReacting] = useState(false);
  const [speechIndex, setSpeechIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [ref, isVisible] = useScrollReveal();

  const activeCharacter =
    CHARACTERS.find((char) => char.id === selectedId) || CHARACTERS[0];

  useEffect(() => {
    if (reactionTick === 0) return undefined;
    setIsReacting(true);
    const timer = window.setTimeout(() => setIsReacting(false), 680);
    return () => window.clearTimeout(timer);
  }, [reactionTick]);

  const triggerReaction = () => {
    setReactionTick((prev) => prev + 1);
    setShowBubble(true);
    setSpeechIndex((prev) => (prev + 1) % activeCharacter.speechLines.length);
  };

  const handleSelectCharacter = (id) => {
    setSelectedId(id);
    setSpeechIndex(0);
    setShowBubble(true);
    setReactionTick((prev) => prev + 1);
    saveWorldPreferences({ selectedCompanionId: id }, WORLD_IDS);
  };

  const handlePoseChange = (nextPose) => {
    setPose(nextPose);
    if (nextPose === 'walk') {
      setIsAnimating(true);
    }
    saveWorldPreferences({ preferredPose: nextPose }, WORLD_IDS);
  };

  const handleRosterKeyDown = (event, index) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = CHARACTERS[(index + 1) % CHARACTERS.length];
      handleSelectCharacter(next.id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = CHARACTERS[(index - 1 + CHARACTERS.length) % CHARACTERS.length];
      handleSelectCharacter(prev.id);
    }
  };

  const spriteSrc = activeCharacter.sprites[pose] || activeCharacter.sprites.front;
  const currentLine =
    activeCharacter.speechLines[speechIndex % activeCharacter.speechLines.length];

  const spriteAnimationClass = isReacting
    ? 'char-stage__sprite--react'
    : !isAnimating
      ? ''
      : pose === 'walk'
        ? 'char-stage__sprite--walk'
        : 'char-stage__sprite--idle';

  const statusText = isReacting
    ? `${activeCharacter.name}: ${activeCharacter.reactionLabel}!`
    : pose === 'walk' && isAnimating
      ? 'Walking along the meadow path'
      : pose === 'side'
        ? 'Side profile view'
        : isAnimating
          ? 'Gentle idle in the meadow'
          : 'Animation paused';

  return (
    <section
      id="characters"
      ref={ref}
      className={`section characters reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="characters-heading"
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow section-eyebrow--gold">
            <Sparkles size={14} aria-hidden="true" />
            <span>Interactive Companion Showcase</span>
          </span>
          <h2 id="characters-heading" className="section-title">
            Meet the Five Companions
          </h2>
          <p className="section-lead">
            Select a companion (saved automatically in your browser), switch
            between Front, Side, and Walking poses, and click or hover them on
            stage for character-specific reactions and dialogue.
          </p>
        </div>

        <div className="characters__layout">
          <div
            className="characters__roster"
            role="tablist"
            aria-label="Choose a companion"
          >
            {CHARACTERS.map((char, index) => {
              const isActive = char.id === activeCharacter.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="character-stage-panel"
                  className={`char-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCharacter(char.id)}
                  onKeyDown={(e) => handleRosterKeyDown(e, index)}
                >
                  <span className="char-tab__thumb">
                    <img
                      src={char.sprites.front}
                      alt=""
                      className="pixel-art"
                    />
                  </span>
                  <span className="char-tab__meta">
                    <span className="char-tab__name">{char.name}</span>
                    <span className="char-tab__color">
                      <span
                        className="color-swatch"
                        style={{
                          background:
                            char.colorName === 'Rainbow'
                              ? 'linear-gradient(135deg, #F06262, #EACB77, #7BD88F, #6EC6F0, #9B7CE8)'
                              : char.accentColor,
                        }}
                      />
                      <span>{char.colorName}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="character-stage-panel"
            role="tabpanel"
            aria-label={`${activeCharacter.name} character preview`}
            className="char-stage"
          >
            <div className="char-stage__inner">
              <div className="char-stage__pedestal-wrap">
                {showBubble && (
                  <div className="speech-bubble" aria-live="polite">
                    <MessageCircle
                      size={14}
                      color="var(--forest-green)"
                      style={{ flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span>&ldquo;{currentLine}&rdquo;</span>
                  </div>
                )}

                <button
                  type="button"
                  className={`char-stage__backdrop ${
                    pose === 'walk' && isAnimating ? 'is-walking' : ''
                  }`}
                  onClick={triggerReaction}
                  onMouseEnter={() => setShowBubble(true)}
                  aria-label={`Interact with ${activeCharacter.name}`}
                  title={`Click ${activeCharacter.name} for ${activeCharacter.reactionLabel}`}
                >
                  <span className="char-stage__sky-sun" aria-hidden="true" />

                  <div className="char-stage__flora" aria-hidden="true">
                    <PixelFlower
                      color={
                        activeCharacter.colorName === 'Rainbow'
                          ? '#EACB77'
                          : activeCharacter.accentColor
                      }
                      label="Companion meadow flower"
                    />
                  </div>

                  <div
                    className={`char-stage__track ${
                      pose === 'walk' && isAnimating ? 'is-moving' : ''
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`char-stage__ground ${
                      isAnimating && pose === 'walk'
                        ? 'char-stage__ground--walking'
                        : ''
                    }`}
                    aria-hidden="true"
                  />

                  {isReacting && (
                    <span
                      key={reactionTick}
                      className="char-stage__spark-pop"
                      aria-hidden="true"
                    >
                      <CompanionReactionBurst
                        reactionType={activeCharacter.reactionType}
                      />
                    </span>
                  )}

                  <img
                    key={`${activeCharacter.id}-${pose}`}
                    src={spriteSrc}
                    alt={`${activeCharacter.name} (${activeCharacter.colorName}) in ${pose} pose`}
                    className={`pixel-art char-stage__sprite ${spriteAnimationClass}`}
                  />

                  <span className="char-stage__hint" aria-live="polite">
                    {statusText}
                  </span>
                </button>

                <div
                  className="char-stage__pose-controls"
                  role="group"
                  aria-label="Character pose switcher"
                >
                  {POSES.map((poseOption) => {
                    const Icon = poseOption.icon;
                    const isPoseActive = pose === poseOption.id;
                    return (
                      <button
                        key={poseOption.id}
                        type="button"
                        className={`pose-btn ${isPoseActive ? 'is-active' : ''}`}
                        aria-pressed={isPoseActive}
                        onClick={() => handlePoseChange(poseOption.id)}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{poseOption.label}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    className={`pose-btn ${isAnimating ? 'is-active' : ''}`}
                    aria-pressed={isAnimating}
                    onClick={() => setIsAnimating((prev) => !prev)}
                    title={isAnimating ? 'Pause animation' : 'Play animation'}
                  >
                    {isAnimating ? (
                      <>
                        <Pause size={14} aria-hidden="true" />
                        <span>Idle / Walk On</span>
                      </>
                    ) : (
                      <>
                        <Play size={14} aria-hidden="true" />
                        <span>Paused</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div key={activeCharacter.id} className="char-stage__info char-stage__info--fade">
                <div className="char-stage__badges">
                  <span className="char-badge">
                    <span
                      className="color-swatch"
                      style={{
                        background:
                          activeCharacter.colorName === 'Rainbow'
                            ? 'linear-gradient(135deg, #F06262, #EACB77, #7BD88F, #6EC6F0, #9B7CE8)'
                            : activeCharacter.accentColor,
                      }}
                    />
                    <span>{activeCharacter.colorName} Companion</span>
                  </span>
                  <span className="char-badge">Pose: {pose.toUpperCase()}</span>
                </div>

                <h3 className="char-stage__name">{activeCharacter.name}</h3>
                <p className="char-stage__desc">{activeCharacter.description}</p>

                <div className="char-stage__details">
                  <div className="char-detail">
                    <span className="char-detail__label">Companion Reaction</span>
                    <span className="char-detail__val">
                      {activeCharacter.reactionLabel}
                    </span>
                  </div>
                  <div className="char-detail">
                    <span className="char-detail__label">Official Asset</span>
                    <span className="char-detail__val">
                      {activeCharacter.visualNote}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-parchment"
                  style={{ alignSelf: 'flex-start', padding: '9px 15px', fontSize: '0.8rem' }}
                  onClick={triggerReaction}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Wave to {activeCharacter.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
