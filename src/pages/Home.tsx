import Nav from '../components/Nav'
import Hero from '../components/Hero'
import ProjectsSection from '../components/ProjectsSection'
import ExperienceSection from '../components/ExperienceSection'
import ContactSection from '../components/ContactSection'
import { useProjects } from '../hooks/useProjects'
import { getExperienceEntries, getSkills } from '../hooks/useContent'

export default function Home() {
  const projects = useProjects().filter(p => p.title.trim() !== '')
  const experienceEntries = getExperienceEntries()
  const skills = getSkills()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ProjectsSection projects={projects} />
        <ExperienceSection entries={experienceEntries} skills={skills} />
        <ContactSection />
      </main>
    </>
  )
}
