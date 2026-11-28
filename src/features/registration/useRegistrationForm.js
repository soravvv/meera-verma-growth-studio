import { useState } from 'react';
import { firstInvalidField, validateRegistration } from './validation';

/** @type {import('./validation').RegistrationValues} */
const EMPTY_VALUES = Object.freeze({
  fullName: '',
  email: '',
  program: '',
  consent: false,
});

/**
 * Focuses a control and scrolls its label into view. A plain `.focus()` only
 * scrolls the control, which can leave its label under the sticky header.
 *
 * @param {HTMLElement | null} control
 */
function focusField(control) {
  if (!control) return;
  const label = control.labels?.[0] ?? control;
  label.scrollIntoView?.({ block: 'center' });
  control.focus({ preventScroll: true });
}

/**
 * State and behaviour for the registration form, kept apart from the markup
 * so RegistrationForm.jsx only describes what is on screen.
 *
 * - Controlled inputs: React state is the single source of truth.
 * - Errors appear on the first submit, then update live as fields are fixed.
 * - On an invalid submit, focus moves to the first invalid field.
 * - On a valid submit, NOTHING is sent anywhere (brief requirement). The form
 *   clears all personal fields and keeps only the chosen program for the
 *   confirmation message.
 *
 * @param {readonly string[]} programs  Allowed program values.
 */
export default function useRegistrationForm(programs) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [confirmedProgram, setConfirmedProgram] = useState(null);

  /** One change handler for every field, keyed by the control's `name`. */
  const handleChange = (event) => {
    const {
      name, type, value, checked,
    } = event.target;
    const nextValues = { ...values, [name]: type === 'checkbox' ? checked : value };

    setValues(nextValues);
    if (hasAttemptedSubmit) {
      setErrors(validateRegistration(nextValues, programs));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const nextErrors = validateRegistration(values, programs);
    setErrors(nextErrors);

    const invalidField = firstInvalidField(nextErrors);
    if (invalidField) {
      focusField(event.currentTarget.elements.namedItem(invalidField));
      return;
    }

    // Local confirmation only: clear personal data from state immediately.
    setConfirmedProgram(values.program);
    setValues(EMPTY_VALUES);
    setHasAttemptedSubmit(false);
  };

  const reset = () => {
    setConfirmedProgram(null);
    setErrors({});
  };

  return {
    values,
    errors,
    confirmedProgram,
    isConfirmed: confirmedProgram !== null,
    handleChange,
    handleSubmit,
    reset,
  };
}
