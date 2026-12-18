/**
 * Phone handling for lead forms.
 *
 * The contact_create function requires a phone number: 10-16 digits, optional
 * leading "+", and no leading zero. Its own clean-up only drops spaces, dashes
 * and brackets, so "098765 43210" or "555.123.4567" would be rejected.
 * @module lib/phone
 */

export const PHONE_ERROR = "Please enter a phone number (10+ digits)";

/**
 * Convert what a visitor typed into the format the backend accepts.
 * @param {string | null | undefined} value
 * @returns {string | null} Normalized number, or null if it isn't usable
 */
export function normalizePhone(value) {
  const compact = String(value ?? "")
    .replace(/\(0\)/g, "") // +44 (0)20 ... : trunk zero, not dialled
    .replace(/[\s\-().]/g, "")
    .replace(/^00/, "+"); // international dialling prefix
  const normalized = compact.replace(/^(\+?)0/, "$1"); // national trunk zero
  return /^\+?[1-9]\d{9,15}$/.test(normalized) ? normalized : null;
}
