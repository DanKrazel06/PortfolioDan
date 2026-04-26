import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>
        <span className={styles.name}>Dan Krajzelman</span> — Full Stack Software Engineer
      </p>
      <p className={styles.made}>
        Built with <span className={styles.accent}>React</span> &amp; Vite
      </p>
    </footer>
  )
}
