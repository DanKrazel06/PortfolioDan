import styles from './Skills.module.css'

const categories = [
  {
    name: 'Programming Languages',
    icon: '{ }',
    items: ['C#', 'JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'C++', 'Go'],
  },
  {
    name: 'Frameworks & Runtimes',
    icon: '⚙',
    items: ['.NET Core', 'Node.js', 'Nest.js', 'Spring Boot', 'React.js', 'FastAPI', 'Angular'],
  },
  {
    name: 'Databases',
    icon: '⬡',
    items: ['PostgreSQL', 'MS SQL Server', 'Oracle SQL', 'MongoDB'],
  },
  {
    name: 'Cloud & DevOps',
    icon: '☁',
    items: ['AWS', 'Docker', 'Kubernetes'],
  },
  {
    name: 'Tools & IDEs',
    icon: '◈',
    items: ['Visual Studio', 'Claude Code', 'Cursor', 'Eclipse', 'Jira', 'VMware VirtualBox'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Skills</span>
          <h2 className={styles.title}>Technical Toolkit</h2>
        </div>

        <div className={styles.grid}>
          {categories.map(cat => (
            <div key={cat.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{cat.icon}</span>
                <h3 className={styles.catName}>{cat.name}</h3>
              </div>
              <div className={styles.items}>
                {cat.items.map(item => (
                  <span key={item} className={styles.item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
