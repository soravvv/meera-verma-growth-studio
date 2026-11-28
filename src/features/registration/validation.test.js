import {
  ERROR_MESSAGES,
  firstInvalidField,
  validateRegistration,
} from './validation';

const PROGRAMS = ['Career Clarity', 'Career Growth', 'Business Foundations'];

const VALID = Object.freeze({
  fullName: 'Asha Rao',
  email: 'asha@example.com',
  program: 'Career Growth',
  consent: true,
});

const validate = (overrides) => validateRegistration({ ...VALID, ...overrides }, PROGRAMS);

describe('validateRegistration', () => {
  it('accepts valid input', () => {
    expect(validate({})).toEqual({});
  });

  it('requires a full name, ignoring surrounding spaces', () => {
    expect(validate({ fullName: '   ' }).fullName).toBe(ERROR_MESSAGES.fullNameRequired);
  });

  it('rejects a trimmed name shorter than two characters', () => {
    expect(validate({ fullName: ' A ' }).fullName).toBe(ERROR_MESSAGES.fullNameTooShort);
    expect(validate({ fullName: 'Al' })).toEqual({});
  });

  it('requires an email address', () => {
    expect(validate({ email: '' }).email).toBe(ERROR_MESSAGES.emailRequired);
  });

  it.each(['asha', 'asha@', 'asha@example', 'asha@example.c', 'as ha@example.com'])(
    'rejects the malformed email %j',
    (email) => {
      expect(validate({ email }).email).toBe(ERROR_MESSAGES.emailInvalid);
    },
  );

  it('only accepts listed programs', () => {
    expect(validate({ program: '' }).program).toBe(ERROR_MESSAGES.programRequired);
    expect(validate({ program: 'Astrology' }).program).toBe(ERROR_MESSAGES.programRequired);
  });

  it('requires explicit consent', () => {
    expect(validate({ consent: false }).consent).toBe(ERROR_MESSAGES.consentRequired);
  });
});

describe('firstInvalidField', () => {
  it('returns the first invalid field in on-screen order', () => {
    expect(firstInvalidField({ consent: 'x', email: 'y' })).toBe('email');
  });

  it('returns undefined when there are no errors', () => {
    expect(firstInvalidField({})).toBeUndefined();
  });
});
