import React, { useState } from 'react';
import { Search, Ticket, AlertCircle } from 'lucide-react';
import { findBookingById } from '../utils/bookingStorage';
import BookingTicket from './BookingTicket';

const ID_FORMAT = /^SAL-2027-[A-Z0-9]{6}$/i;

export default function BookingLookup({ latestBookingId }) {
  const [queryId, setQueryId] = useState('');
  const [result, setResult] = useState(null);
  const [lookupError, setLookupError] = useState('');

  const runLookup = (idToSearch) => {
    const trimmed = idToSearch.trim().toUpperCase();
    setResult(null);

    if (!trimmed) {
      setLookupError('Enter a booking reference ID (for example: SAL-2027-A1B2C3).');
      return;
    }

    if (!ID_FORMAT.test(trimmed)) {
      setLookupError(
        'Invalid format. Reference IDs follow SAL-2027-XXXXXX (6 letters or digits).'
      );
      return;
    }

    const match = findBookingById(trimmed);
    if (!match) {
      setLookupError(
        `No booking found for "${trimmed}" in this browser's saved records.`
      );
      return;
    }

    setLookupError('');
    setResult(match);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runLookup(queryId);
  };

  const handleUseLatest = () => {
    if (!latestBookingId) return;
    setQueryId(latestBookingId);
    runLookup(latestBookingId);
  };

  return (
    <aside className="parchment-panel" aria-labelledby="lookup-heading">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '6px',
        }}
      >
        <Ticket size={20} color="var(--forest-green)" aria-hidden="true" />
        <h3
          id="lookup-heading"
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: '1.2rem',
            color: 'var(--forest-green)',
          }}
        >
          Booking Lookup
        </h3>
      </div>

      <p style={{ margin: '0 0 18px', color: 'var(--ink-muted)' }}>
        Enter your saved reference ID to retrieve and verify your digital meadow
        pass.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="lookup-booking-id" className="form-label">
            Booking Reference ID
          </label>
          <input
            id="lookup-booking-id"
            type="text"
            className={`form-input ${lookupError ? 'has-error' : ''}`}
            placeholder="SAL-2027-XXXXXX"
            value={queryId}
            onChange={(e) => {
              setQueryId(e.target.value);
              if (lookupError) setLookupError('');
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button type="submit" className="btn btn-secondary" style={{ flex: 1 }}>
            <Search size={16} aria-hidden="true" />
            <span>Find Booking</span>
          </button>

          {latestBookingId && (
            <button
              type="button"
              className="btn btn-parchment"
              style={{ fontSize: '0.78rem', padding: '10px 14px' }}
              onClick={handleUseLatest}
            >
              Use Last ID
            </button>
          )}
        </div>
      </form>

      {lookupError && (
        <div className="lookup-empty" role="alert">
          <AlertCircle
            size={16}
            style={{ display: 'inline', verticalAlign: '-3px', marginRight: 7 }}
            aria-hidden="true"
          />
          <span>{lookupError}</span>
        </div>
      )}

      {result && (
        <div style={{ marginTop: '20px' }}>
          <BookingTicket
            record={result}
            headingLabel="VERIFIED BOOKING RECORD"
          />
        </div>
      )}
    </aside>
  );
}
