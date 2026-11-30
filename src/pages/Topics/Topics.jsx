import { useEffect } from "react";
import { Link } from "react-router-dom";
// Same layout as Contexts: one section per topic (only Environment so far).
import styles from "../Contexts/Contexts.module.css";
import { Section } from "../Contexts/Contexts";
import { TOPIC_SECTIONS } from "./topicsData";

export default function Topics() {
  // /topics#environment (e.g. the link from Contexts) lands on that section
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.overline}>Themes across the archive</span>
        <h1 className={styles.title}>Topics</h1>
        <p className={styles.subtitle}>
          Themes in village life, drawn from across the archive. More topics are being prepared.
        </p>
      </header>

      {TOPIC_SECTIONS.length > 1 && (
        <nav className={styles.toc} aria-label="Topics">
          {TOPIC_SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        </nav>
      )}

      {TOPIC_SECTIONS.map((s) => <Section key={s.id} section={s} />)}

      <aside className={styles.nextSteps} aria-label="Keep exploring">
        <span className={styles.overline}>Keep exploring</span>
        <h2 className={styles.nextTitle}>See Chainpur for yourself</h2>
        <p className={styles.nextText}>
          Walk the village's streets as they were in the 2000s and are today, or read about Chainpur's wider contexts.
        </p>
        <div className={styles.nextActions}>
          <Link to="/roam" className={`${styles.nextBtn} ${styles.nextPrimary}`}>
            Roam the village <span aria-hidden="true">→</span>
          </Link>
          <Link to="/contexts" className={styles.nextBtn}>Contexts</Link>
        </div>
      </aside>
    </div>
  );
}
