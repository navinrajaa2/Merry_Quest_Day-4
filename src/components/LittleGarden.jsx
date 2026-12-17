import React, { useState, useEffect } from 'react';
import { Sprout, Droplets, RotateCcw, Sparkles } from 'lucide-react';
import {
  getGardenProgress,
  saveGardenProgress,
  resetGardenProgress,
} from '../utils/worldProgressStorage';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GARDEN_STAGES = [
  {
    stage: 0,
    name: 'Empty Soil',
    status: 'The meadow planter is tilled and waiting. Plant a seed to begin!',
  },
  {
    stage: 1,
    name: 'Planted Seed',
    status: 'Your seed is tucked warmly in the soil. Give it water to help it sprout.',
  },
  {
    stage: 2,
    name: 'Small Sprout',
    status: 'Two fresh green leaves have appeared! Water again to nurture its growth.',
  },
  {
    stage: 3,
    name: 'Growing Plant',
    status: 'A sturdy leafy stem is reaching upward. One more watering will bring the bloom!',
  },
  {
    stage: 4,
    name: 'Magical Flower',
    status: 'In full bloom! Your little sprout has blossomed into a radiant meadow flower.',
  },
];

function PixelGardenStageArt({ stage, isWatering }) {
  const soilColor = isWatering || stage >= 2 ? '#5A3E28' : '#795A40';
  const soilLight = isWatering || stage >= 2 ? '#6D4B32' : '#957051';

  return (
    <svg
      viewBox="0 0 40 36"
      width="240"
      height="216"
      shapeRendering="crispEdges"
      className={`garden-stage__svg ${stage === 3 || stage === 4 ? 'is-swaying' : ''}`}
      aria-hidden="true"
    >
      {/* Wooden planter box */}
      <rect x="4" y="25" width="32" height="9" fill="#795A40" />
      <rect x="3" y="24" width="34" height="2" fill="#4A3321" />
      <rect x="3" y="34" width="34" height="2" fill="#4A3321" />
      <rect x="4" y="26" width="2" height="8" fill="#4A3321" />
      <rect x="34" y="26" width="2" height="8" fill="#4A3321" />

      {/* Soil top */}
      <rect x="6" y="23" width="28" height="3" fill={soilColor} />
      <rect x="8" y="22" width="24" height="2" fill={soilLight} />

      {/* Stage 1: Planted Seed Mound */}
      {stage === 1 && (
        <g>
          <rect x="17" y="20" width="6" height="2" fill={soilColor} />
          <rect x="19" y="18" width="2" height="2" fill="#EACB77" />
          <rect x="18" y="19" width="4" height="2" fill="#C99C3B" />
        </g>
      )}

      {/* Stage 2: Small Sprout */}
      {stage === 2 && (
        <g>
          <rect x="19" y="16" width="2" height="6" fill="#244B35" />
          <rect x="16" y="15" width="3" height="2" fill="#91B77B" />
          <rect x="21" y="15" width="3" height="2" fill="#91B77B" />
          <rect x="15" y="14" width="2" height="1" fill="#C7DBAE" />
          <rect x="23" y="14" width="2" height="1" fill="#C7DBAE" />
        </g>
      )}

      {/* Stage 3: Growing Plant */}
      {stage === 3 && (
        <g>
          <rect x="19" y="10" width="2" height="12" fill="#244B35" />
          <rect x="14" y="15" width="5" height="3" fill="#5B7E52" />
          <rect x="21" y="13" width="5" height="3" fill="#91B77B" />
          <rect x="16" y="10" width="3" height="2" fill="#91B77B" />
          <rect x="21" y="9" width="3" height="2" fill="#C7DBAE" />
          <rect x="19" y="8" width="2" height="2" fill="#C7DBAE" />
        </g>
      )}

      {/* Stage 4: Fully Grown Magical Flower */}
      {stage === 4 && (
        <g>
          {/* Stem & lush leaves */}
          <rect x="19" y="11" width="2" height="11" fill="#244B35" />
          <rect x="13" y="16" width="6" height="3" fill="#5B7E52" />
          <rect x="21" y="14" width="6" height="3" fill="#91B77B" />
          <rect x="15" y="15" width="3" height="1" fill="#C7DBAE" />
          <rect x="22" y="13" width="3" height="1" fill="#C7DBAE" />

          {/* Blossom petals */}
          <rect x="17" y="2" width="6" height="3" fill="#EA9AB8" />
          <rect x="17" y="9" width="6" height="3" fill="#EA9AB8" />
          <rect x="13" y="4" width="4" height="5" fill="#EA9AB8" />
          <rect x="23" y="4" width="4" height="5" fill="#EA9AB8" />
          <rect x="15" y="3" width="2" height="2" fill="#F9CFE0" />
          <rect x="23" y="3" width="2" height="2" fill="#F9CFE0" />

          {/* Golden center */}
          <rect x="17" y="5" width="6" height="4" fill="#EACB77" />
          <rect x="18" y="6" width="2" height="2" fill="#FCF8EB" />

          {/* Magical sparkles */}
          <rect x="9" y="4" width="2" height="2" fill="#EACB77" />
          <rect x="29" y="5" width="2" height="2" fill="#9ACCEB" />
          <rect x="11" y="11" width="1" height="1" fill="#FCF8EB" />
          <rect x="28" y="11" width="1" height="1" fill="#EACB77" />
        </g>
      )}
    </svg>
  );
}

export default function LittleGarden() {
  const [garden, setGarden] = useState(() => getGardenProgress());
  const [isWatering, setIsWatering] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (!isWatering) return undefined;
    const timer = window.setTimeout(() => setIsWatering(false), 620);
    return () => window.clearTimeout(timer);
  }, [isWatering]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = window.setTimeout(() => setFeedback(''), 2600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  const currentStageMeta = GARDEN_STAGES[garden.stage] || GARDEN_STAGES[0];

  const handlePlantSeed = () => {
    if (garden.stage !== 0) return;
    const next = saveGardenProgress({
      stage: 1,
      waterCount: 0,
    });
    setGarden(next);
    setFeedback('Seed planted! Now water it to help it sprout.');
  };

  const handleWater = () => {
    if (garden.stage < 1 || garden.stage >= 4 || isWatering) return;
    setIsWatering(true);
    const nextStage = Math.min(4, garden.stage + 1);
    const next = saveGardenProgress({
      stage: nextStage,
      waterCount: garden.waterCount + 1,
    });
    setGarden(next);
    setFeedback(
      nextStage === 4
        ? 'Your magical flower has bloomed!'
        : `Watered! Grown to ${GARDEN_STAGES[nextStage].name}.`
    );
  };

  const handleReset = () => {
    setIsWatering(false);
    const clean = resetGardenProgress();
    setGarden(clean);
    setFeedback('Soil cleared—ready for a fresh seed.');
  };

  return (
    <section
      id="garden"
      ref={ref}
      className={`section garden-section reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="garden-heading"
    >
      <div className="container">
        <div className="section-header section-header--center">
          <span className="section-eyebrow">
            <Sprout size={14} aria-hidden="true" />
            <span>The Little Garden • Website Interactive Demo</span>
          </span>
          <h2 id="garden-heading" className="section-title">
            Grow Your Own Meadow Sprout
          </h2>
          <p className="section-lead">
            Plant a virtual seed, water it step by step, and watch it blossom
            into a magical flower. Your planter progress stays saved in your
            browser.
          </p>
        </div>

        <div className="garden-board">
          <div className="garden-board__inner">
            <div className="garden-stage">
              <div className="garden-stage__sky" aria-hidden="true">
                <span className="garden-stage__sun" />
              </div>

              {isWatering && (
                <div className="garden-droplets" aria-hidden="true">
                  <span className="garden-drop garden-drop--1" />
                  <span className="garden-drop garden-drop--2" />
                  <span className="garden-drop garden-drop--3" />
                </div>
              )}

              <PixelGardenStageArt stage={garden.stage} isWatering={isWatering} />

              {garden.stage === 4 && (
                <span className="garden-stage__bloom-badge">
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Full Bloom Unlocked!</span>
                </span>
              )}
            </div>

            <div className="garden-controls">
              <div className="garden-stepper" aria-label="Growth stages">
                {GARDEN_STAGES.map((item) => {
                  const isDone = garden.stage >= item.stage;
                  const isCurrent = garden.stage === item.stage;
                  return (
                    <div
                      key={item.stage}
                      className={`garden-step ${isDone ? 'is-done' : ''} ${
                        isCurrent ? 'is-current' : ''
                      }`}
                    >
                      <span className="garden-step__num">{item.stage + 1}</span>
                      <span className="garden-step__name">{item.name}</span>
                    </div>
                  );
                })}
              </div>

              <div className="garden-status-box">
                <h3 className="garden-status-box__title">
                  Stage {garden.stage + 1} of 5: {currentStageMeta.name}
                </h3>
                <p className="garden-status-box__text">
                  {currentStageMeta.status}
                </p>
                {feedback && (
                  <p className="garden-status-box__feedback" role="status" aria-live="polite">
                    {feedback}
                  </p>
                )}
              </div>

              <div className="garden-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePlantSeed}
                  disabled={garden.stage !== 0}
                >
                  <Sprout size={17} aria-hidden="true" />
                  <span>Plant Seed</span>
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleWater}
                  disabled={garden.stage < 1 || garden.stage >= 4 || isWatering}
                >
                  <Droplets size={17} aria-hidden="true" />
                  <span>
                    {isWatering
                      ? 'Watering...'
                      : garden.stage >= 4
                        ? 'Fully Grown'
                        : 'Water Plant'}
                  </span>
                </button>

                <button
                  type="button"
                  className="btn btn-parchment"
                  onClick={handleReset}
                  disabled={garden.stage === 0}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>Restart Garden</span>
                </button>
              </div>

              <p className="garden-note">
                Website demonstration • Waterings recorded: {garden.waterCount} •
                Saved in localStorage
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
