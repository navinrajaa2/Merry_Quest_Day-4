import React, { useState, useRef } from 'react';
import { Sprout, Monitor, RotateCcw } from 'lucide-react';
import { saveBooking } from '../utils/bookingStorage';
import BookingTicket from './BookingTicket';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  fullName: '',
  email: '',
  platform: 'Steam',
  confirmed: false,
};

export default function BookingForm({ onBookingCreated }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedRecord, setConfirmedRecord] = useState(null);
  const submitLockRef = useRef(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.platform) {
      nextErrors.platform = 'Please select your preferred platform.';
    }

    if (!form.confirmed) {
      nextErrors.confirmed =
        'Please confirm your pre-booking simulation details to continue.';
    }

    return nextErrors;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    window.setTimeout(() => {
      const saved = saveBooking({
        fullName: form.fullName,
        email: form.email,
        platform: form.platform,
      });
      setConfirmedRecord(saved);
      setIsSubmitting(false);
      submitLockRef.current = false;
      if (onBookingCreated) {
        onBookingCreated(saved.id);
      }
    }, 320);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setConfirmedRecord(null);
  };

  if (confirmedRecord) {
    return (
      <div className="booking-success">
        <p style={{ margin: '0 0 14px', color: 'var(--forest-green)' }}>
          <strong>Booking Confirmed!</strong> Your digital meadow pass is
          stored in this browser&apos;s localStorage. Copy your reference ID to
          look it up anytime.
        </p>

        <BookingTicket record={confirmedRecord} />

        <button
          type="button"
          className="btn btn-parchment"
          style={{ marginTop: '18px' }}
          onClick={handleReset}
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Register Another Booking</span>
        </button>
      </div>
    );
  }

  return (
    <form className="parchment-panel" onSubmit={handleSubmit} noValidate>
      <h3
        style={{
          margin: '0 0 6px',
          fontFamily: 'var(--font-display)',
          fontSize: '1.3rem',
          color: 'var(--forest-green)',
        }}
      >
        Reserve Your Free Launch Pass
      </h3>
      <p style={{ margin: '0 0 22px', color: 'var(--ink-muted)' }}>
        Simulated pre-booking saved locally in your browser—no external account
        or email is sent.
      </p>

      <div className="form-field">
        <label htmlFor="booking-fullname" className="form-label">
          Full Name *
        </label>
        <input
          id="booking-fullname"
          type="text"
          className={`form-input ${errors.fullName ? 'has-error' : ''}`}
          placeholder="e.g., Maya Fernwood"
          value={form.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          disabled={isSubmitting}
          required
        />
        {errors.fullName && <p className="form-error">{errors.fullName}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="booking-email" className="form-label">
          Email Address *
        </label>
        <input
          id="booking-email"
          type="email"
          className={`form-input ${errors.email ? 'has-error' : ''}`}
          placeholder="maya@meadowmail.example"
          value={form.email}
          onChange={(e) => handleChange('email', e.target.value)}
          disabled={isSubmitting}
          required
        />
        {errors.email && <p className="form-error">{errors.email}</p>}
      </div>

      <div className="form-field">
        <span className="form-label">Preferred Platform *</span>
        <div
          className="platform-options"
          role="radiogroup"
          aria-label="Preferred Platform"
        >
          {['Steam', 'Epic Games Store'].map((platform) => {
            const isSelected = form.platform === platform;
            return (
              <button
                key={platform}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`platform-option ${isSelected ? 'is-selected' : ''}`}
                onClick={() => handleChange('platform', platform)}
                disabled={isSubmitting}
              >
                <Monitor size={15} aria-hidden="true" />
                <span>{platform}</span>
              </button>
            );
          })}
        </div>
        {errors.platform && <p className="form-error">{errors.platform}</p>}
      </div>

      <div className="form-field">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.confirmed}
            onChange={(e) => handleChange('confirmed', e.target.checked)}
            disabled={isSubmitting}
          />
          <span>
            I confirm this simulated pre-booking for the Free-to-Play release on
            24 February 2027 (3:30 PM IST).
          </span>
        </label>
        {errors.confirmed && <p className="form-error">{errors.confirmed}</p>}
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: '100%' }}
        disabled={isSubmitting}
      >
        <Sprout size={18} aria-hidden="true" />
        <span>
          {isSubmitting ? 'Generating Meadow Pass...' : 'Pre-Book Your Adventure'}
        </span>
      </button>
    </form>
  );
}
