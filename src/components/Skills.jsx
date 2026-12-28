import { useInView } from '../hooks/useInView'
import './Skills.css'

const SKILL_GROUPS = [
  {
    index: '01',
    code: 'CORE SYNTAX',
    category: 'Programming',
    motif: 'motif-brackets',
    skills: ['Python', 'SQL', 'Java', 'C'],
  },
  {
    index: '02',
    code: 'ANALYSIS & BI',
    category: 'Data Analytics',
    motif: 'motif-bars',
    skills: [
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Statistical Analysis',
      'Data Interpretation',
      'Excel',
      'Power BI',
    ],
  },
  {
    index: '03',
    code: 'MODELING',
    category: 'Data Science & Machine Learning',
    motif: 'motif-nodes',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Machine Learning',
      'Classification',
      'Regression',
      'Clustering',
      'Feature Engineering',
      'Model Evaluation',
    ],
  },
  {
    index: '04',
    code: 'WORKFLOW',
    category: 'Tools & Platforms',
    motif: 'motif-grid',
    skills: [
      'Google Colab',
      'Jupyter Notebook',
      'Kaggle',
      'GitHub',
      'VS Code',
      'Streamlit',
    ],
  },
]

function CategoryMotif({ motif }) {
  if (motif === 'motif-brackets') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden="true"
      >
        <polyline points="8 5 3 12 8 19" />
        <polyline points="16 5 21 12 16 19" />
      </svg>
    )
  }

  if (motif === 'motif-bars') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden="true"
      >
        <line x1="6" y1="20" x2="6" y2="13" />
        <line x1="12" y1="20" x2="12" y2="5" />
        <line x1="18" y1="20" x2="18" y2="9" />
      </svg>
    )
  }

  if (motif === 'motif-nodes') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        aria-hidden="true"
      >
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <line x1="8.3" y1="10.9" x2="15.7" y2="7.1" />
        <line x1="8.3" y1="13.1" x2="15.7" y2="16.9" />
      </svg>
    )
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <rect x="4" y="4" width="6" height="6" />
      <rect x="14" y="4" width="6" height="6" />
      <rect x="4" y="14" width="6" height="6" />
      <rect x="14" y="14" width="6" height="6" />
    </svg>
  )
}

function Skills() {
  const [sectionRef, isVisible] = useInView()

  return (
    <section id="skills" className="skills-section">
      <div
        ref={sectionRef}
        className={`skills-container ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="atelier-section-meta reveal reveal-up">
          <span>
            <span className="atelier-section-index">02 //</span> CAPABILITIES
          </span>
          <span>TECHNICAL INDEX</span>
        </div>

        <div className="skills-header reveal reveal-up">
          <h2 className="skills-heading">
            Technical <span className="skills-heading-em">Index</span>
          </h2>
          <p className="skills-subtitle">
            Languages, analytical techniques, machine learning libraries, and
            development tools organized by function.
          </p>
        </div>

        <div className="skills-index-list">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <article
              key={group.category}
              className={`skills-row ${group.motif} reveal reveal-up`}
              style={{ '--delay': `${groupIdx * 90 + 80}ms` }}
            >
              <div className="skills-row-meta">
                <div className="skills-row-code-line">
                  <span className="skills-row-num">{group.index}</span>
                  <span className="skills-row-code">{group.code}</span>
                  <span className="skills-row-motif">
                    <CategoryMotif motif={group.motif} />
                  </span>
                </div>
                <h3 className="skills-row-title">{group.category}</h3>
              </div>

              <ul className="skills-entries">
                {group.skills.map((skill, skillIdx) => (
                  <li key={skill} className="skills-entry">
                    <span className="skills-entry-idx" aria-hidden="true">
                      {String(skillIdx + 1).padStart(2, '0')}
                    </span>
                    <span className="skills-entry-name">{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
