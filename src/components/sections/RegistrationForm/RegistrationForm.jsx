import { useEffect, useRef } from 'react';
import { PROGRAMS, REGISTRATION, SECTION_IDS } from '../../../content/siteContent';
import useRegistrationForm from '../../../features/registration/useRegistrationForm';
import buttons from '../../../styles/buttons.module.css';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import FormField, { errorIdFor } from './FormField';
import styles from './RegistrationForm.module.css';

const { labels, placeholders } = REGISTRATION;

/** Element ids, prefixed so they cannot collide with anything else on the page. */
const ids = {
  fullName: 'registration-full-name',
  email: 'registration-email',
  program: 'registration-program',
  consent: 'registration-consent',
};

/**
 * "Register your interest" section with a controlled, client-side-only form.
 * Logic lives in useRegistrationForm; this component only renders.
 *
 * Accessibility: every control has a visible <label>; invalid controls get
 * aria-invalid and are linked to their message via aria-describedby; the
 * confirmation receives focus so screen readers announce it.
 */
export default function RegistrationForm() {
  const {
    values, errors, confirmedProgram, isConfirmed, handleChange, handleSubmit, reset,
  } = useRegistrationForm(PROGRAMS);

  const confirmationRef = useRef(null);
  const headingId = `${SECTION_IDS.register}-heading`;

  useEffect(() => {
    if (isConfirmed) confirmationRef.current?.focus();
  }, [isConfirmed]);

  // Airbnb style forbids spreading props, so each control sets these two
  // accessibility attributes explicitly from the helpers below.
  const isInvalid = (field) => Boolean(errors[field]);
  const describedBy = (field) => (errors[field] ? errorIdFor(ids[field]) : undefined);

  return (
    <section id={SECTION_IDS.register} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.card}>
        <SectionHeading
          eyebrow={REGISTRATION.eyebrow}
          title={REGISTRATION.heading}
          headingId={headingId}
        />
        <p className={styles.description}>{REGISTRATION.description}</p>

        {isConfirmed ? (
          <div ref={confirmationRef} className={styles.confirmation} role="status" tabIndex={-1}>
            <p className={styles.confirmationTitle}>{REGISTRATION.successTitle}</p>
            <p>{REGISTRATION.successMessage(confirmedProgram)}</p>
            <button type="button" className={styles.resetButton} onClick={reset}>
              {REGISTRATION.resetLabel}
            </button>
          </div>
        ) : (
          // noValidate: show our own accessible messages instead of the
          // browser's tooltips. `required` stays on controls for semantics.
          <form className={styles.form} noValidate onSubmit={handleSubmit}>
            <div className={styles.fields}>
              <FormField controlId={ids.fullName} label={labels.fullName} error={errors.fullName}>
                <input
                  id={ids.fullName}
                  name="fullName"
                  type="text"
                  className={styles.control}
                  placeholder={placeholders.fullName}
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={handleChange}
                  aria-invalid={isInvalid('fullName')}
                  aria-describedby={describedBy('fullName')}
                />
              </FormField>

              <FormField controlId={ids.email} label={labels.email} error={errors.email}>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  inputMode="email"
                  className={styles.control}
                  placeholder={placeholders.email}
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={isInvalid('email')}
                  aria-describedby={describedBy('email')}
                />
              </FormField>

              <FormField controlId={ids.program} label={labels.program} error={errors.program}>
                <select
                  id={ids.program}
                  name="program"
                  className={`${styles.control} ${styles.select}`}
                  required
                  value={values.program}
                  onChange={handleChange}
                  aria-invalid={isInvalid('program')}
                  aria-describedby={describedBy('program')}
                >
                  <option value="" disabled>
                    {placeholders.program}
                  </option>
                  {PROGRAMS.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className={styles.actions}>
              <div className={styles.consent}>
                <div className={styles.consentRow}>
                  <input
                    id={ids.consent}
                    name="consent"
                    type="checkbox"
                    className={styles.checkbox}
                    required
                    checked={values.consent}
                    onChange={handleChange}
                    aria-invalid={isInvalid('consent')}
                    aria-describedby={describedBy('consent')}
                  />
                  <label htmlFor={ids.consent} className={styles.consentLabel}>
                    {labels.consent}
                  </label>
                </div>
                {errors.consent && (
                  <p id={errorIdFor(ids.consent)} className={styles.error}>
                    {errors.consent}
                  </p>
                )}
              </div>

              <button type="submit" className={`${buttons.primary} ${styles.submit}`}>
                {REGISTRATION.submitLabel}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
