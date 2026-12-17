import React from 'react';
import { Users, Sparkles, Sprout, Compass } from 'lucide-react';
import promoWalk from '../assets/promo/frame-4.png';
import promoBrook from '../assets/promo/frame-2.png';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MeadowDivider } from './PixelFlora';

const STORY_PILLARS = [
  {
    icon: Users,
    title: 'Five Companions',
    text: 'Pink, Light Blue, Black, Yellow, and Rainbow companions set out side by side across vibrant valleys.',
  },
  {
    icon: Sparkles,
    title: 'Magical Natural World',
    text: 'Sunlight, fireflies, quiet streams, and ancient lantern trees shape a handcrafted pixel-art universe.',
  },
  {
    icon: Sprout,
    title: 'Growing & Nurturing',
    text: 'Plant, water, and care for magical seedlings to bring fresh color and life back to peaceful meadows.',
  },
  {
    icon: Compass,
    title: 'Peaceful Exploration',
    text: 'A cozy single-player adventure built around gentle discovery, winding trails, and scenic viewpoints.',
  },
];

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section about reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about__grid">
          <div className="about__story">
            <span className="section-eyebrow">
              <Sprout size={14} aria-hidden="true" />
              <span>Field Journal • Story</span>
            </span>
            <h2 id="about-heading" className="section-title">
              A Peaceful World Waiting to Sprout
            </h2>
            <p>
              In <strong>Sprouts and Lands</strong>, five colorful companions
              step onto sunlit trails and twilight groves to tend magical
              seedlings and restore life to serene meadows.
            </p>
            <p>
              Developed by <strong>Mosslight Studio</strong>, this single-player
              cozy pixel-art adventure invites players to slow down, explore
              handcrafted landscapes, and watch small sprouts grow into thriving
              corners of wonder.
            </p>

            <div className="about__pillars">
              {STORY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="about__pillar">
                    <h3 className="about__pillar-title">
                      <Icon size={16} aria-hidden="true" />
                      <span>{pillar.title}</span>
                    </h3>
                    <p>{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="about__visuals">
            <div className="wood-frame">
              <img
                src={promoWalk}
                alt="All five companions walking along a sunlit valley trail toward windmills"
                loading="lazy"
              />
              <div className="about__caption">
                <span>FIVE COMPANIONS ON THE TRAIL</span>
                <span>SUNLIT VALLEY</span>
              </div>
            </div>

            <div className="wood-frame about__secondary-frame">
              <img
                src={promoBrook}
                alt="Companions gathered around a large sprout beside a meadow stream"
                loading="lazy"
              />
              <div className="about__caption">
                <span>GROWING TOGETHER</span>
                <span>BROOK CLEARING</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '48px' }}>
          <MeadowDivider />
        </div>
      </div>
    </section>
  );
}
