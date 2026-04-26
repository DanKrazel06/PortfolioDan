import styles from './Projects.module.css'

const projects = [
  {
    title: 'Student Report Visualization',
    subtitle: 'Final Project – SCE College',
    description:
      'A full-stack web application built for the college secretariat to visually analyze and determine a student\'s academic status. Provides an intuitive dashboard with data-driven visualizations of student reports.',
    tech: ['MongoDB', 'Express', 'React.js', 'Node.js'],
    stack: 'MERN Stack',
    link: 'https://github.com/DanKrazel/FinalProject.git',
    highlight: true,
  },
]

const highlights = [
  {
    title: 'Regulatory Reporting System',
    description:
      'Designed and built an automated system at BTB that aggregates all customer credit data and submits it to the Bank of Israel — fully integrated into the internal operations platform.',
    tech: ['C#', '.NET Core', 'SQL Server', 'PostgreSQL'],
    type: 'Professional',
  },
  {
    title: 'Fee Computation & Invoice Workflow',
    description:
      'Backend workflow that computes client management fees, integrates with the Priority ERP API to generate invoices, and publishes them to the client-facing interface.',
    tech: ['C#', '.NET Core', 'Priority API', 'PostgreSQL'],
    type: 'Professional',
  },
  {
    title: 'Cloud Infrastructure Management',
    description:
      'Managed cloud deployments and infrastructure across AWS services, containerizing workloads with Docker and orchestrating them with Kubernetes for production financial systems.',
    tech: ['AWS', 'Docker', 'Kubernetes'],
    type: 'Professional',
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Projects</span>
          <h2 className={styles.title}>What I&apos;ve Built</h2>
        </div>

        <div className={styles.featured}>
          {projects.map(p => (
            <div key={p.title} className={styles.featuredCard}>
              <div className={styles.fcTop}>
                <div>
                  <span className={styles.fcStack}>{p.stack}</span>
                  <h3 className={styles.fcTitle}>{p.title}</h3>
                  <p className={styles.fcSub}>{p.subtitle}</p>
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.fcLink}
                  aria-label="View on GitHub"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.57v-2c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.26 2.88.13 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
              <p className={styles.fcDesc}>{p.description}</p>
              <div className={styles.fcTags}>
                {p.tech.map(t => (
                  <span key={t} className={styles.fcTag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className={styles.subtitle}>Professional Highlights</h3>

        <div className={styles.grid}>
          {highlights.map(h => (
            <div key={h.title} className={styles.card}>
              <span className={styles.proTag}>{h.type}</span>
              <h4 className={styles.cardTitle}>{h.title}</h4>
              <p className={styles.cardDesc}>{h.description}</p>
              <div className={styles.cardTags}>
                {h.tech.map(t => (
                  <span key={t} className={styles.smallTag}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
