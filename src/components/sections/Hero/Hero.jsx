import heroImageUrl from '../../../assets/hero_illustration.webp';
import { HERO, SECTION_IDS } from '../../../content/siteContent';
import buttons from '../../../styles/buttons.module.css';
import styles from './Hero.module.css';

/** Opening section: the page's only <h1>, the main CTA and hero artwork. */
export default function Hero() {
  return (
    <section id={SECTION_IDS.home} className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO.eyebrow}</p>
          <h1 id="hero-heading" className={styles.title}>
            {HERO.headlineLines.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h1>
          <p className={styles.lead}>{HERO.paragraph}</p>
          <a className={`${buttons.primary} ${styles.cta}`} href={HERO.cta.href}>
            {HERO.cta.label}
          </a>
        </div>

        <div className={styles.media}>
          {/* Above the fold, so loaded eagerly (never lazy). Explicit
              width/height reserve space so nothing shifts while it loads. */}
          <img src={heroImageUrl} alt={HERO.imageAlt} width="1000" height="820" />
        </div>
      </div>
    </section>
  );
}
