/**
 * Phone numbers are stored in E.164 ("+13055550142") — the canonical form
 * `intl-tel-input` hands back, and the one you would actually dial. Anything
 * prettier is a display concern, handled here.
 *
 * The country is fixed to the US throughout the flow, so these can be exact
 * about the North American Numbering Plan rather than guessing.
 */

/** NANP: +1, an area code and an exchange that both start 2-9, then 4 digits. */
const US_E164 = /^\+1([2-9]\d{2})([2-9]\d{2})(\d{4})$/;

export function isValidUsPhone(value: string): boolean {
  return US_E164.test(value.trim());
}

/** "+13055550142" → "(305) 555-0142". Anything unrecognised is passed through. */
export function formatUsPhone(value: string): string {
  const match = US_E164.exec(value.trim());
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : value;
}
