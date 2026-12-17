import React from 'react';
import { Leaf } from 'lucide-react';
import { FEATURES } from '../data/features';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Features() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section
      id="features"
      ref={ref}
      className={`section features reveal-block ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Leaf size={14} aria-hidden="true" />
            <span>Gameplay Pillars</span>
          </span>
          <h2 id="features-heading" className="section-title">
            Handcrafted for Quiet Discovery
          </h2>
          <p className="section-lead">
            Explore pixel landscapes, team up with five colorful companions,
            nurture seedlings, and uncover peaceful valleys.
          </p>
        </div>

        <div className="features__stack">
          {FEATURES.map((feature, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={feature.id}
                className={`feature-row ${
                  isReversed ? 'feature-row--reversed' : ''
                }`}
              >
                <div className="feature-row__media">
                  <img src={feature.image} alt={feature.alt} loading="lazy" />
                </div>

                <div className="feature-row__body">
                  <span className="feature-row__num">
                    <span>FEATURE {feature.number}</span>
                  </span>
                  <h3 className="feature-row__title">{feature.title}</h3>
                  <p className="feature-row__desc">{feature.description}</p>
                  <span className="feature-row__tag">
                    <Leaf size={14} aria-hidden="true" />
                    <span>{feature.badge}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
