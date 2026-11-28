import { useState } from 'react';
import { BRAND, FOOTER, SECTION_IDS } from '../../../content/siteContent';
import styles from './Footer.module.css';

/**
 * Site footer. Privacy and Contact open local information panels (the brief
 * forbids inventing live URLs). Only one panel is open at a time.
 */
export default function Footer() {
  const [openPanelId, setOpenPanelId] = useState(null);
  const openPanel = FOOTER.panels.find((panel) => panel.id === openPanelId);

  const togglePanel = (panelId) => {
    setOpenPanelId((current) => (current === panelId ? null : panelId));
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>{`${BRAND.primary} / ${BRAND.secondary}`}</p>
          <p className={styles.copyright}>
            {`© ${BRAND.copyrightYear} ${BRAND.name}`}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {FOOTER.panels.map((panel) => (
              <li key={panel.id}>
                <button
                  type="button"
                  className={styles.linkButton}
                  aria-expanded={openPanelId === panel.id}
                  aria-controls={SECTION_IDS.footerInfo}
                  onClick={() => togglePanel(panel.id)}
                >
                  {panel.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div id={SECTION_IDS.footerInfo} className={styles.panel} hidden={!openPanel}>
          {openPanel && (
            <>
              <h2 className={styles.panelTitle}>{openPanel.label}</h2>
              <p>{openPanel.body}</p>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
