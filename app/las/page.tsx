import Scene from './scene';
import styles from './scene.module.css';
export const metadata = { title: 'Las | Last Dance' };
export default function ForestPage() {
  return <main style={{ width:'100%' }}><Scene/><section className={styles.content}>
    <h2>Laboratorium Last Dance</h2><p>Wróć do dziennika nauki lub otwórz listę wdrożeń.</p>
    <a href="/#dziennik">Dziennik nauki</a> · <a href="/wdrozenia">Wdrożenia</a>
  </section></main>;
}
