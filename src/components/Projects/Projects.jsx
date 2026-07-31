import { projects } from '../../data/projects'
import SectionHeading from '../UI/SectionHeading'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects I've built"
          description="A selection of full stack applications, each solving a real, specific problem."
        />

        <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
