import PropTypes from 'prop-types';
import styles from './SectionHeading.module.css';

/**
 * Eyebrow label + <h2> pair used at the top of every content section.
 * The heading id lets the parent <section> reference it via aria-labelledby.
 */
export default function SectionHeading({
  eyebrow, title, headingId, align = 'start',
}) {
  return (
    <div className={align === 'center' ? styles.centered : styles.root}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={headingId} className={styles.title}>
        {title}
      </h2>
    </div>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  headingId: PropTypes.string.isRequired,
  align: PropTypes.oneOf(['start', 'center']),
};
