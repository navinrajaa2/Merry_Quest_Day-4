import React, { useState } from 'react';
import { Compass, Sprout, Calendar, Monitor } from 'lucide-react';
import heroBackdrop from '../assets/promo/frame-1.png';
import gameLogo from '../assets/logo/GAME_LOGO.png';
import { PixelFlower } from './PixelFlora';

export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({
      x: Math.round(normX * 10),
      y: Math.round(normY * 6),
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={heroBackdrop}
        alt="The five companions tending glowing sprouts in a golden pixel-art meadow"
        className="hero__backdrop"
        style={{
          transform: `scale(1.04) translate3d(${-parallax.x * 0.8}px, ${-parallax.y * 0.8}px, 0)`,
        }}
      />
      <div className="hero__scrim" aria-hidden="true" />

      {/* Layered pixel-style atmospheric scenery */}
      <div
        className="hero__atmosphere"
        aria-hidden="true"
        style={{
          transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
        }}
      >
        <span className="pixel-cloud" />
        <span className="pixel-cloud pixel-cloud--two" />
        <span className="pixel-leaf pixel-leaf--1" />
        <span className="pixel-leaf pixel-leaf--2" />
        <span className="pixel-leaf pixel-leaf--3" />
        <span className="pixel-firefly pixel-firefly--1" />
        <span className="pixel-firefly pixel-firefly--2" />
        <span className="pixel-firefly pixel-firefly--3" />
        <span className="pixel-firefly pixel-firefly--4" />
      </div>

      {/* Foreground meadow flower cluster */}
      <div className="hero__flora-strip" aria-hidden="true">
        <PixelFlower color="#EA9AB8" label="Pink meadow flower" />
        <PixelFlower color="#EACB77" center="#795A40" label="Golden meadow flower" />
        <PixelFlower color="#9ACCEB" label="Blue meadow flower" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__logo-wrap">
            <img
              src={gameLogo}
              alt="Sprouts and Lands official logo"
              className="hero__logo"
            />
          </div>

          <div className="hero__meta-pill">
            <span>MOSSLIGHT STUDIO</span>
            <span>•</span>
            <span>COZY PIXEL-ART ADVENTURE</span>
          </div>

          <h1 id="hero-title" className="hero__title">
            SPROUTS AND LANDS
          </h1>

          <p className="hero__tagline">&ldquo;A little sprout. A world of wonder.&rdquo;</p>

          <p className="hero__intro">
            A cozy, whimsical pixel-art adventure where five colorful
            companions explore vibrant lands, grow magical seedlings, discover
            beautiful environments and bring life back to peaceful meadows.
          </p>

          <div className="hero__ctas">
            <a href="#worlds" className="btn btn-parchment">
              <Compass size={18} aria-hidden="true" />
              <span>Explore the World</span>
            </a>
            <a href="#prebook" className="btn btn-primary">
              <Sprout size={18} aria-hidden="true" />
              <span>Pre-Book Your Adventure</span>
            </a>
          </div>

          <div className="hero__facts">
            <span className="hero__fact">
              <Calendar size={15} aria-hidden="true" />
              <span>24 February 2027 • 3:30 PM IST</span>
            </span>
            <span className="hero__fact">
              <Monitor size={15} aria-hidden="true" />
              <span>Steam &amp; Epic Games Store • Free • Single Player</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
