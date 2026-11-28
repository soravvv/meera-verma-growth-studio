import { PROCESS, SECTION_IDS } from '../../../content/siteContent';
import layout from '../../../styles/layout.module.css';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import styles from './ProcessSteps.module.css';

/** "How it works": three numbered steps. */
export default function ProcessSteps() {
  const headingId = `${SECTION_IDS.process}-heading`;

  return (
    <section id={SECTION_IDS.process} className={styles.section} aria-labelledby={headingId}>
      <SectionHeading eyebrow={PROCESS.eyebrow} title={PROCESS.heading} headingId={headingId} />
      {/* <ol> already announces "1 of 3", so the visual "01" is hidden from
          screen readers to avoid reading each number twice. */}
      <ol className={layout.threeColumnList}>
        {PROCESS.steps.map((step, index) => (
          <li key={step} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className={styles.label}>{step}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
