import PropTypes from 'prop-types';
import styles from './Services.module.css';

/** One feature card in the Services grid. */
export default function ServiceCard({
  number, title, description, iconUrl,
}) {
  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.number}>{number}</span>
        {/* Decorative: the title next to it already names the service. */}
        <img className={styles.icon} src={iconUrl} alt="" width="48" height="48" />
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{description}</p>
    </article>
  );
}

ServiceCard.propTypes = {
  number: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  iconUrl: PropTypes.string.isRequired,
};
