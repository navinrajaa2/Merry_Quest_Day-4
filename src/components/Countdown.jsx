import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

// Official Launch Instant: 24 February 2027, 3:30 PM IST (Asia/Kolkata, +05:30)
const RELEASE_ISO_IST = '2027-02-24T15:30:00+05:30';
const RELEASE_TIMESTAMP_MS = new Date(RELEASE_ISO_IST).getTime();

const RELEASE_FACTS = [
  { label: 'Game', value: 'SPROUTS AND LANDS' },
  { label: 'Developer', value: 'Mosslight Studio' },
  { label: 'Genre', value: 'Cozy Pixel-Art Adventure' },
  { label: 'Release Date', value: '24 February 2027' },
  { label: 'Release Time', value: '3:30 PM IST' },
  { label: 'Platforms', value: 'Steam and Epic Games Store' },
  { label: 'Price', value: 'Free' },
  { label: 'Mode', value: 'Single Player' },
];

export function computeTimeLeft(nowMs = Date.now()) {
  const diff = Math.max(0, RELEASE_TIMESTAMP_MS - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isLaunched: diff === 0,
    days,
    hours,
    minutes,
    seconds,
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

function formatKolkataCheck() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(RELEASE_TIMESTAMP_MS));
  } catch {
    return '24 February 2027, 3:30 pm';
  }
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(Date.now()));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(Date.now()));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds), isSeconds: true },
  ];

  const kolkataFormatted = formatKolkataCheck();

  return (
    <section
      id="countdown"
      className="section countdown-section"
      aria-labelledby="countdown-heading"
    >
      <div className="container">
        <span className="section-eyebrow section-eyebrow--gold">
          <Clock size={14} aria-hidden="true" />
          <span>
            {timeLeft.isLaunched
              ? 'Launch Day Has Arrived!'
              : 'Official Release Clock • Asia/Kolkata'}
          </span>
        </span>
        <h2
          id="countdown-heading"
          className="section-title section-title--light"
        >
          {timeLeft.isLaunched
            ? 'Sprouts and Lands Is Now Live!'
            : 'Counting Down to Launch Day'}
        </h2>
        <p
          className="section-lead section-lead--light"
          style={{ margin: '0 auto', maxWidth: '58ch' }}
        >
          Anchored to Indian Standard Time ({kolkataFormatted} IST) for
          simultaneous worldwide release on Steam and Epic Games Store.
        </p>

        <div className="countdown-badges">
          <span className="countdown-badge">24 FEBRUARY 2027</span>
          <span className="countdown-badge">3:30 PM IST</span>
          <span className="countdown-badge">FREE TO PLAY</span>
          <span className="countdown-badge">STEAM + EPIC GAMES STORE</span>
        </div>

        <div className="countdown-grid" role="timer" aria-live="off">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-unit">
              <div className="countdown-unit__inner">
                <span
                  className={`countdown-unit__val ${
                    unit.isSeconds && !timeLeft.isLaunched ? 'is-ticking' : ''
                  }`}
                >
                  {unit.value}
                </span>
                <span className="countdown-unit__label">{unit.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="release-spec-board" aria-label="Official Release Information">
          {RELEASE_FACTS.map((fact) => (
            <div key={fact.label} className="release-spec-item">
              <span className="release-spec-item__label">{fact.label}</span>
              <span className="release-spec-item__value">{fact.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
