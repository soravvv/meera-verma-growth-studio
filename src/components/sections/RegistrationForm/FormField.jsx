import PropTypes from 'prop-types';
import styles from './RegistrationForm.module.css';

/** Id of the error message for a control (referenced by aria-describedby). */
export const errorIdFor = (controlId) => `${controlId}-error`;

/**
 * Label + control + error message for one form field.
 *
 * The control itself is passed as `children` so each field keeps its own
 * element type (input, select…). The control must use `controlId` as its id
 * and set aria-describedby={errorIdFor(controlId)} when `error` is present.
 */
export default function FormField({
  controlId, label, error = '', children,
}) {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={controlId}>
        {label}
      </label>
      <div className={styles.controlWrap}>
        {children}
        {error && (
          <p id={errorIdFor(controlId)} className={styles.error}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

FormField.propTypes = {
  controlId: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  children: PropTypes.node.isRequired,
};
