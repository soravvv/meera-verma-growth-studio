/**
 * Registration form validation rules (CONTENT_AND_DESIGN.md → Validation).
 *
 * Pure functions with no React or DOM, so they are trivial to unit-test
 * (see validation.test.js).
 */

export const MIN_NAME_LENGTH = 2;

/**
 * Syntax check only: something@something.tld with no spaces. It says nothing
 * about whether the address can receive mail (the brief forbids claiming that).
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ERROR_MESSAGES = Object.freeze({
  fullNameRequired: 'Enter your full name.',
  fullNameTooShort: `Full name must be at least ${MIN_NAME_LENGTH} characters.`,
  emailRequired: 'Enter your email address.',
  emailInvalid: 'Enter an email address in the format name@example.com.',
  programRequired: 'Choose a program from the list.',
  consentRequired: 'Tick the consent box to continue.',
});

/** Field names in on-screen order: decides which invalid field gets focus. */
export const FIELD_ORDER = Object.freeze(['fullName', 'email', 'program', 'consent']);

/**
 * @typedef {object} RegistrationValues
 * @property {string} fullName
 * @property {string} email
 * @property {string} program
 * @property {boolean} consent
 */

/**
 * @param {RegistrationValues} values
 * @param {readonly string[]} programs  The only acceptable program values.
 * @returns {Partial<Record<keyof RegistrationValues, string>>}
 *   One message per invalid field; an empty object means the form is valid.
 */
export function validateRegistration(values, programs) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = ERROR_MESSAGES.fullNameRequired;
  } else if (fullName.length < MIN_NAME_LENGTH) {
    errors.fullName = ERROR_MESSAGES.fullNameTooShort;
  }

  if (!email) {
    errors.email = ERROR_MESSAGES.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = ERROR_MESSAGES.emailInvalid;
  }

  if (!programs.includes(values.program)) {
    errors.program = ERROR_MESSAGES.programRequired;
  }

  if (values.consent !== true) {
    errors.consent = ERROR_MESSAGES.consentRequired;
  }

  return errors;
}

/**
 * @param {Partial<Record<string, string>>} errors
 * @returns {string | undefined} The first invalid field in on-screen order.
 */
export function firstInvalidField(errors) {
  return FIELD_ORDER.find((field) => Boolean(errors[field]));
}
