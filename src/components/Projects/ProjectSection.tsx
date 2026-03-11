import { Project } from '@/lib/types'
import SectionHeading from '../SectionHeading/SectionHeading'
import ProjectCard from './ProjectCard'

interface ProjectSectionProps {
  projects: Project[]
  t: any
  lang: string
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ projects, t, lang }) => {
  return (
    <section id="projects">
      <SectionHeading title={t.title} />

      <div className="my-8 grid grid-cols-1 gap-8 md:my-12 md:grid-cols-2">
        {projects.map((project) => {
          const title = lang === 'sk' ? project.title_sk || project.title_en || '' : project.title_en || ''
          const shortDescription = lang === 'sk' ? project.shortDescription_sk || project.shortDescription_en || '' : project.shortDescription_en || ''
          const siteAge = lang === 'sk' ? project.siteAge_sk || project.siteAge_en || project.siteAge : project.siteAge_en || project.siteAge
          const trust = lang === 'sk' ? project.trust_sk || project.trust_en || project.trust : project.trust_en || project.trust
          return (
            <ProjectCard
              key={project.priority}
              data={{ ...project, title, shortDescription, siteAge, trust }}
              t={t}
            />
          )
        })}
      </div>
    </section>
  )
}

export default ProjectSection
