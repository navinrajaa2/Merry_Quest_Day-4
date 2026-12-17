import React, { useState } from 'react';
import { TicketCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Characters from './components/Characters';
import Features from './components/Features';
import Worlds from './components/Worlds';
import LittleGarden from './components/LittleGarden';
import Storybook from './components/Storybook';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import BookingLookup from './components/BookingLookup';
import Countdown from './components/Countdown';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CollectionBook from './components/CollectionBook';
import { WORLD_IDS } from './data/worlds';
import { COLLECTIBLE_IDS } from './data/collectibles';
import {
  getDiscoveredCollectibles,
  discoverCollectible,
  resetDiscoveredCollectibles,
  getWorldPreferences,
  saveWorldPreferences,
} from './utils/worldProgressStorage';

export default function App() {
  const [latestBookingId, setLatestBookingId] = useState('');
  const [discoveredCollectibleIds, setDiscoveredCollectibleIds] = useState(() =>
    getDiscoveredCollectibles(COLLECTIBLE_IDS)
  );
  const [visitedWorldIds, setVisitedWorldIds] = useState(
    () => getWorldPreferences(WORLD_IDS).visitedWorldIds
  );
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);

  const handleVisitWorld = (worldId) => {
    setVisitedWorldIds((prev) => {
      if (prev.includes(worldId)) return prev;
      const updated = [...prev, worldId];
      saveWorldPreferences({ visitedWorldIds: updated }, WORLD_IDS);
      return updated;
    });
  };

  const handleDiscoverCollectible = (collectibleId) => {
    const result = discoverCollectible(collectibleId, COLLECTIBLE_IDS);
    setDiscoveredCollectibleIds(result.ids);
    return result;
  };

  const handleResetCollection = () => {
    const empty = resetDiscoveredCollectibles();
    setDiscoveredCollectibleIds(empty);
  };

  return (
    <div className="app-shell">
      <Navbar
        collectibleCount={discoveredCollectibleIds.length}
        collectibleTotal={COLLECTIBLE_IDS.length}
        onOpenCollectionBook={() => setIsCollectionOpen(true)}
      />
      <main>
        <Hero />
        <About />
        <Characters />
        <Features />
        <Worlds
          visitedWorldIds={visitedWorldIds}
          onVisitWorld={handleVisitWorld}
          discoveredCollectibleIds={discoveredCollectibleIds}
          onDiscoverCollectible={handleDiscoverCollectible}
          onOpenCollectionBook={() => setIsCollectionOpen(true)}
        />
        <LittleGarden />
        <Storybook />
        <Gallery />

        <section
          id="prebook"
          className="section booking-section"
          aria-labelledby="prebook-heading"
        >
          <div className="container">
            <div className="section-header section-header--center">
              <span className="section-eyebrow section-eyebrow--gold">
                <TicketCheck size={14} aria-hidden="true" />
                <span>Launch Registration</span>
              </span>
              <h2 id="prebook-heading" className="section-title">
                Pre-Book Your Meadow Pass
              </h2>
              <p className="section-lead">
                Claim your free digital pass ahead of launch day on Steam or
                Epic Games Store, receive a unique{' '}
                <code>SAL-2027-XXXXXX</code> reference, and look it up anytime.
              </p>
            </div>

            <div className="booking-grid">
              <BookingForm onBookingCreated={setLatestBookingId} />
              <BookingLookup latestBookingId={latestBookingId} />
            </div>
          </div>
        </section>

        <Countdown />
        <FinalCTA />
      </main>
      <Footer />

      <CollectionBook
        isOpen={isCollectionOpen}
        onClose={() => setIsCollectionOpen(false)}
        discoveredIds={discoveredCollectibleIds}
        onResetCollection={handleResetCollection}
      />
    </div>
  );
}
