import { Link } from 'react-router-dom'
import { internProjects } from '../data/internProjects'
import ProjectCarousel from '../components/ProjectCarousel'
import { codeProjects } from '../data/projects'

export default function ProjectsPage() {
  return (
    <section className="page page-pad projects-page">
      <header className="projects-intro">
        <div>
          <p className="eyebrow">PROJECTS · {String(codeProjects.length + internProjects.length).padStart(2, '0')}</p>
          <h1>Projects.</h1>
        </div>
        <div className="projects-intro-copy">
          <dl>
            <div><dt>TOTAL</dt><dd>{String(codeProjects.length + internProjects.length).padStart(2, '0')}</dd></div>
            <div><dt>TYPE</dt><dd>RESEARCH · BUILD</dd></div>
            <div><dt>PERIOD</dt><dd>2025 — 2026</dd></div>
          </dl>
        </div>
      </header>

      <section className="project-collection">
        <div className="collection-heading">
          <span>01</span>
          <div><small>행정안전부 인턴</small><h2>AI·데이터 기반 행정혁신</h2></div>
        </div>
        <div className="intern-list">{internProjects.map(project => (
          <Link key={project.slug} to={`/projects/mois/${project.slug}`}>
            <h3>{project.title} <span aria-hidden="true">↗</span></h3>
            <p>{project.summary}</p>
          </Link>
        ))}</div>
      </section>
      <section className="project-collection">
        <div className="collection-heading">
          <span>02</span>
          <div><small>RESEARCH · BUILD</small><h2>연구 및 개발 프로젝트</h2></div>
        </div>
        <ProjectCarousel projects={codeProjects} />
      </section>
    </section>
  )
}
