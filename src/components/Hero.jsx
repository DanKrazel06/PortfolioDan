import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.content}>
        <p className={styles.greeting}>Hello, I&apos;m</p>
        <h1 className={styles.name}>Dan Krajzelman</h1>
        <h2 className={styles.title}>
          Full Stack Software Engineer
        </h2>
        <p className={styles.summary}>
          Backend-focused engineer with expertise in <span className={styles.hi}>.NET Core</span>,{' '}
          <span className={styles.hi}>AWS</span>, and <span className={styles.hi}>PostgreSQL</span>.
          Building robust financial systems and cloud infrastructure that scale.
        </p>

        <div className={styles.actions}>
          <a href="#experience" className={styles.btnPrimary}>
            View My Work
          </a>
          <a href="#contact" className={styles.btnSecondary}>
            Get In Touch
          </a>
        </div>

        <div className={styles.badges}>
          {['C# / .NET', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'React'].map(b => (
            <span key={b} className={styles.badge}>{b}</span>
          ))}
        </div>
      </div>

      <div className={styles.scroll}>
        <span />
      </div>
    </section>
  )
}
