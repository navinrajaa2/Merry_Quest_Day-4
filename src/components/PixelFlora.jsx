import React from 'react';

/**
 * Handcrafted pixel-art flower & sprout SVG elements that subtly react on hover.
 */
export function PixelFlower({ color = '#EA9AB8', center = '#EACB77', label = 'Meadow blossom' }) {
  return (
    <span className="pixel-flower" title={label} aria-hidden="true">
      <svg width="26" height="28" viewBox="0 0 13 14" shapeRendering="crispEdges">
        {/* Stem & leaves */}
        <rect x="6" y="7" width="1" height="7" fill="#244B35" />
        <rect x="4" y="10" width="2" height="1" fill="#91B77B" />
        <rect x="7" y="9" width="2" height="1" fill="#91B77B" />
        {/* Petals */}
        <rect x="5" y="1" width="3" height="2" fill={color} />
        <rect x="5" y="5" width="3" height="2" fill={color} />
        <rect x="3" y="3" width="2" height="2" fill={color} />
        <rect x="8" y="3" width="2" height="2" fill={color} />
        {/* Center */}
        <rect x="5" y="3" width="3" height="2" fill={center} />
      </svg>
    </span>
  );
}

export function MeadowDivider() {
  return (
    <div className="meadow-divider" aria-hidden="true">
      <span className="meadow-divider__line" />
      <PixelFlower color="#EA9AB8" label="Pink blossom" />
      <PixelFlower color="#9ACCEB" label="Blue blossom" />
      <PixelFlower color="#EACB77" center="#795A40" label="Golden blossom" />
      <span className="meadow-divider__line" />
    </div>
  );
}
