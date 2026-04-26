import styles from './Experience.module.css'

const jobs = [
  {
    role: 'Full Stack Software Engineer',
    company: 'BTB – Be The Bank',
    period: 'July 2022 – Present',
    type: 'Fintech',
    bullets: [
      'Backend-focused (90%) using C#, .NET Core, SQL Server, PostgreSQL, AWS, Docker, and Kubernetes — with React & Angular on the frontend.',
      'Designed and implemented a regulatory reporting system that automatically aggregates and submits all customer credit data to the Bank of Israel, fully integrated into the internal operations platform.',
      'Developed a backend workflow that computes client management fees, integrates with the Priority API to generate invoices, and publishes them to the client-facing interface.',
      'Built and designed database infrastructure including schemas, relationships, indexing strategies, stored procedures, and optimized data flows.',
      'Managed cloud deployments and infrastructure on AWS using Docker and Kubernetes.',
      'Leveraged AI-powered tools (e.g., Claude Code) to enhance development speed, automate repetitive tasks, and improve code quality.',
    ],
    tags: ['C# / .NET Core', 'PostgreSQL', 'SQL Server', 'AWS', 'Docker', 'Kubernetes', 'React', 'Angular'],
  },
  {
    role: 'Computer Science Tutor',
    company: 'SCE – Sami Shamoon College of Engineering',
    period: '2020 – 2022',
    type: 'Education',
    bullets: [
      'Tutored undergraduate students across multiple courses: Java, C, C++, data structures, algorithms, and Python.',
      'Supported student comprehension through individual and group sessions, translating complex concepts into accessible explanations.',
    ],
    tags: ['Java', 'C', 'C++', 'Python', 'Data Structures', 'Algorithms'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Experience</span>
          <h2 className={styles.title}>Where I&apos;ve Worked</h2>
        </div>

        <div className={styles.timeline}>
          {jobs.map((job, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardLeft}>
                <span className={styles.period}>{job.period}</span>
                <span className={styles.typeTag}>{job.type}</span>
              </div>

              <div className={styles.divider}>
                <div className={styles.dot} />
                {i < jobs.length - 1 && <div className={styles.line} />}
              </div>

              <div className={styles.cardRight}>
                <h3 className={styles.role}>{job.role}</h3>
                <p className={styles.company}>{job.company}</p>
                <ul className={styles.bullets}>
                  {job.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
                <div className={styles.tags}>
                  {job.tags.map(t => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
