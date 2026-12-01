import { useState } from 'react'


export default function ProjectMedia({ project, eager = false }) {
  const [failed, setFailed] = useState(false)
  const hueShift = (parseInt(project.number, 10) * 9) % 36

  return (
    <div className="pm">
      <div className="pm-inner">
        {project.image && !failed ? (
          <img
            className="pm-img"
            src={project.image}
            alt={`${project.title} screenshot`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="pm-ph"
            style={{ '--shift': hueShift }}
            role="img"
            aria-label={`${project.title} — preview image coming soon`}
          >
            <span className="pm-ph-grid" />
            <span className="pm-ph-orb" />
            <span className="pm-ph-orb pm-ph-orb--b" />
            <span className="pm-ph-num">{project.number}</span>
            <span className="pm-ph-title">{project.title}</span>
            <span className="pm-ph-tech">{project.tech.join('  /  ')}</span>
          </div>
        )}
      </div>
    </div>
  )
}
