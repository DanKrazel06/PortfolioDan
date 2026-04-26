import styles from './Education.module.css'

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Education</span>
          <h2 className={styles.title}>Academic Background</h2>
        </div>

        <div className={styles.card}>
          <div className={styles.icon}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 12v5c3.333 2 8.667 2 12 0v-5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className={styles.info}>
            <h3 className={styles.degree}>B.Sc. Software Engineering</h3>
            <p className={styles.school}>SCE – Sami Shamoon College of Engineering, Be&apos;er Sheva</p>
            <p className={styles.period}>2018 – 2022</p>
          </div>
          <div className={styles.badge}>Bachelor&apos;s Degree</div>
        </div>
      </div>
    </section>
  )
}
