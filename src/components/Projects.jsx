import { featuredProjects, otherProjects } from '../data/projects'
import ProjectsIntro from './ProjectsIntro'
import FeaturedProjects from './FeaturedProjects'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

export default function Projects({ onOpen }) {
  return (
    <div id="projects" className="projects" data-section>
      <ProjectsIntro />
      <FeaturedProjects projects={featuredProjects} onOpen={onOpen} />
      <section className="section more-projects" aria-label="More projects">
        <div className="container">
          <SectionHeading label="Also built" title="MORE WORK" spiral="loop" side="right" />
          <div className="pgrid">
            {otherProjects.map((p) => (
              <ProjectCard project={p} onOpen={onOpen} key={p.id} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
