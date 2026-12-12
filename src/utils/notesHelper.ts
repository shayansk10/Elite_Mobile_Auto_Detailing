/**
 * Standardized Notes and Service-Change Helper
 * Ensures custom detailing notes only appear for "Deep Cleaning / Custom Detail",
 * promotional notes are removed if the customer changes the selected service,
 * leaves regular services blank by default, and preserves customer-written manual notes.
 */

export const DEFAULT_CUSTOM_DETAIL_NOTE =
  'Custom Detailing Request: Inquiring about a personalized deep cleaning & custom auto detailing package.';

export const CHRISTMAS_PROMO_NOTE =
  'Christmas Special Applied — Exterior & Interior Both Detailing — $199 (Save $30).';

/**
 * Checks whether a given string contains the automatically generated custom detailing notes.
 */
export const hasCustomDetailingNote = (text?: string): boolean => {
  if (!text) return false;
  return text.includes('Custom Detailing Request:');
};

/**
 * Checks whether a given string contains the automatically inserted Christmas promotional note.
 */
export const hasChristmasPromoNote = (text?: string): boolean => {
  if (!text) return false;
  return text.includes('Christmas Special Applied');
};

/**
 * Extracts customer-written manual notes by cleanly removing any automatically
 * generated custom detailing or promotional text blocks.
 * If the user only had auto-generated notes, this returns an empty string.
 */
export const extractCustomerWrittenNotes = (
  fullNotes?: string,
  autoCustomText?: string
): string => {
  if (!fullNotes || !fullNotes.trim()) return '';

  let cleaned = fullNotes;

  // 1. Remove the specific autoCustomText if known and present
  if (autoCustomText && autoCustomText.trim() && cleaned.includes(autoCustomText.trim())) {
    cleaned = cleaned.replace(autoCustomText.trim(), '');
  }

  // 2. Remove the default custom note if present
  if (cleaned.includes(DEFAULT_CUSTOM_DETAIL_NOTE)) {
    cleaned = cleaned.replace(DEFAULT_CUSTOM_DETAIL_NOTE, '');
  }

  // 3. Remove any residual "Custom Detailing Request:" block (including bullet points)
  const customBlockPattern = /Custom Detailing Request:[^\n]*(?:\r?\n\s*•[^\n]*)*/gi;
  cleaned = cleaned.replace(customBlockPattern, '');

  // 4. Remove any automatically inserted Christmas promotional note
  if (cleaned.includes(CHRISTMAS_PROMO_NOTE)) {
    cleaned = cleaned.replace(CHRISTMAS_PROMO_NOTE, '');
  }
  cleaned = cleaned.replace(/Christmas Special Applied[^\n]*/gi, '');

  // Clean up any remaining multiple blank lines or leading/trailing whitespace
  return cleaned
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line, idx, arr) => line.length > 0 || (idx > 0 && arr[idx - 1].length > 0))
    .join('\n')
    .trim();
};

/**
 * Computes the updated notes value when the customer changes the selected service.
 *
 * @param newService - The newly selected service
 * @param currentNotes - The current content of the Additional Notes textarea
 * @param customDetailText - The custom detail text to restore (defaults to DEFAULT_CUSTOM_DETAIL_NOTE)
 * @returns The new string value for Additional Notes
 */
export const getNotesForServiceChange = (
  newService: string,
  currentNotes: string,
  customDetailText: string = DEFAULT_CUSTOM_DETAIL_NOTE
): string => {
  const customerNotes = extractCustomerWrittenNotes(currentNotes, customDetailText);

  if (newService === 'Deep Cleaning / Custom Detail') {
    // When switching to Deep Cleaning / Custom Detail:
    // Insert the relevant custom detailing text.
    // If customer already entered their own manual notes, preserve them underneath.
    const baseText =
      customDetailText && customDetailText.trim() ? customDetailText.trim() : DEFAULT_CUSTOM_DETAIL_NOTE;
    if (customerNotes) {
      return `${baseText}\n\n${customerNotes}`;
    }
    return baseText;
  } else {
    // When switching to any regular service (Exterior, Interior, Exterior & Interior Both):
    // Remove automatically inserted custom detailing or promotional text.
    // The field should be completely blank by default, preserving only customer-written manual notes.
    return customerNotes;
  }
};
