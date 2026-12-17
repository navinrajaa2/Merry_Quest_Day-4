import React, { useState } from 'react';
import { Copy, Check, Sprout, Monitor, Calendar, CheckCircle2 } from 'lucide-react';

export default function BookingTicket({ record, headingLabel = 'MOSSLIGHT STUDIO • LAUNCH PASS' }) {
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    if (!record?.id) return;
    try {
      await navigator.clipboard.writeText(record.id);
      setCopied(true);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = record.id;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="pixel-ticket" aria-live="polite">
      <div className="pixel-ticket__header">
        <div className="pixel-ticket__brand">
          <Sprout size={18} aria-hidden="true" />
          <span>{headingLabel}</span>
        </div>
        <span className="pixel-ticket__stamp">
          <CheckCircle2 size={13} aria-hidden="true" />
          <span>CONFIRMED</span>
        </span>
      </div>

      <div className="pixel-ticket__code-band">
        <div>
          <span className="pixel-ticket__code-label">BOOKING REFERENCE ID</span>
          <span className="pixel-ticket__code-value">{record.id}</span>
        </div>

        <button
          type="button"
          className="btn btn-primary pixel-ticket__copy-btn"
          onClick={handleCopyId}
          aria-label={`Copy booking ID ${record.id}`}
        >
          {copied ? (
            <>
              <Check size={15} aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={15} aria-hidden="true" />
              <span>Copy ID</span>
            </>
          )}
        </button>
      </div>

      <div className="pixel-ticket__tear" aria-hidden="true">
        <span className="pixel-ticket__notch pixel-ticket__notch--left" />
        <span className="pixel-ticket__perf" />
        <span className="pixel-ticket__notch pixel-ticket__notch--right" />
      </div>

      <div className="pixel-ticket__details">
        <div className="pixel-ticket__cell">
          <span className="pixel-ticket__cell-label">Adventurer</span>
          <span className="pixel-ticket__cell-val">{record.fullName}</span>
        </div>
        <div className="pixel-ticket__cell">
          <span className="pixel-ticket__cell-label">Email</span>
          <span className="pixel-ticket__cell-val">{record.email}</span>
        </div>
        <div className="pixel-ticket__cell">
          <span className="pixel-ticket__cell-label">Platform</span>
          <span className="pixel-ticket__cell-val">
            <Monitor size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
            {record.platform}
          </span>
        </div>
        <div className="pixel-ticket__cell">
          <span className="pixel-ticket__cell-label">Launch Access</span>
          <span className="pixel-ticket__cell-val">
            <Calendar size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
            24 Feb 2027 • Free
          </span>
        </div>
      </div>

      <div className="pixel-ticket__footer">
        <span>SPROUTS AND LANDS • SINGLE PLAYER</span>
        <span>
          Saved: {new Date(record.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
        </span>
      </div>
    </div>
  );
}
