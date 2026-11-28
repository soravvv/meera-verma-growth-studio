import clarityIcon from '../../../assets/icons/clarity.svg';
import guidanceIcon from '../../../assets/icons/guidance.svg';
import momentumIcon from '../../../assets/icons/momentum.svg';
import { SECTION_IDS, SERVICES } from '../../../content/siteContent';
import layout from '../../../styles/layout.module.css';
import SectionHeading from '../../ui/SectionHeading/SectionHeading';
import ServiceCard from './ServiceCard';
import styles from './Services.module.css';

/** Maps a service id from siteContent to its supplied icon. */
const ICONS = {
  clarity: clarityIcon,
  guidance: guidanceIcon,
  momentum: momentumIcon,
};

const formatNumber = (index) => String(index + 1).padStart(2, '0');

/** "What you will gain": data-driven grid of three service cards. */
export default function Services() {
  const headingId = `${SECTION_IDS.services}-heading`;

  return (
    <section id={SECTION_IDS.services} className={styles.section} aria-labelledby={headingId}>
      <SectionHeading
        eyebrow={SERVICES.eyebrow}
        title={SERVICES.heading}
        headingId={headingId}
        align="center"
      />
      <ul className={layout.threeColumnList}>
        {SERVICES.items.map((service, index) => (
          <li key={service.id}>
            <ServiceCard
              number={formatNumber(index)}
              title={service.title}
              description={service.description}
              iconUrl={ICONS[service.id]}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
