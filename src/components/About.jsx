import styles from './About.module.css'

const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '90%', label: 'Backend Focus' },
  { value: '3', label: 'Languages Spoken' },
  { value: 'B.Sc.', label: 'Software Engineering' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>About</span>
          <h2 className={styles.title}>Who I Am</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.bio}>
            <p>
              I&apos;m a Full Stack Software Engineer based in Israel, currently working at{' '}
              <strong>BTB – Be The Bank</strong>, a fintech company where I design and build
              scalable backend systems for financial operations.
            </p>
            <p>
              My work spans database architecture, cloud infrastructure, regulatory systems, and
              API integrations. I thrive in environments that demand both technical precision and
              fast iteration, and I actively leverage AI-powered tools to accelerate development
              and improve code quality.
            </p>
            <p>
              Before BTB, I tutored Computer Science at{' '}
              <strong>SCE – Sami Shamoon College of Engineering</strong>, teaching Java, C, C++,
              Python, data structures, and algorithms.
            </p>
            <div className={styles.langs}>
              <span className={styles.langTag}>🇫🇷 French — Native</span>
              <span className={styles.langTag}>🇮🇱 Hebrew — Fluent</span>
              <span className={styles.langTag}>🇬🇧 English — Fluent</span>
            </div>
          </div>

          <div className={styles.stats}>
            {stats.map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statVal}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
