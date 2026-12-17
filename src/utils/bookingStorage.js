const STORAGE_KEY = 'sprouts_and_lands_bookings_v1';

/**
 * Safely reads all stored pre-bookings from browser localStorage.
 */
export function getBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Generates a unique SAL-2027-XXXXXX booking ID using crypto.randomUUID().
 */
export function generateBookingId(existingBookings = getBookings()) {
  const existingIds = new Set(existingBookings.map((b) => b.id));
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const uuid =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
    const code = uuid.replace(/-/g, '').slice(0, 6).toUpperCase();
    const candidate = `SAL-2027-${code}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  const fallback = Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, 'X');
  return `SAL-2027-${fallback}`;
}

/**
 * Saves a validated booking entry to localStorage as structured JSON.
 */
export function saveBooking({ fullName, email, platform }) {
  const existing = getBookings();
  const id = generateBookingId(existing);
  const record = {
    id,
    fullName: fullName.trim(),
    email: email.trim(),
    platform,
    status: 'Confirmed — Free Launch Access',
    createdAt: new Date().toISOString(),
  };
  const updated = [record, ...existing];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return record;
}

/**
 * Looks up a booking record by its reference ID (case-insensitive).
 */
export function findBookingById(bookingId) {
  const normalized = bookingId.trim().toUpperCase();
  if (!normalized) return null;
  const bookings = getBookings();
  return bookings.find((entry) => entry.id.toUpperCase() === normalized) || null;
}
