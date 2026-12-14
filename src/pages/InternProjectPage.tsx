import { Link, useParams } from 'react-router-dom'
import { internProjects } from '../data/internProjects'
import NotFoundPage from './NotFoundPage'

export default function InternProjectPage() {
  const { slug } = useParams()
  const project = internProjects.find(item => item.slug === slug)
  if (!project) return <NotFoundPage />
  return (
    <article className="page page-pad intern-detail">
      <Link className="back-link" to="/projects">← 프로젝트 목록</Link>
      <header className="page-title">
        <p className="eyebrow">행정안전부 데이터정보화담당관 · 인턴 프로젝트</p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>
      <section><h2>업무 배경</h2><p>{project.problem}</p></section>
      <section><h2>처리 방식</h2><p>{project.method}</p></section>
      <section><h2>중간보고 시연 사례</h2><p>{project.example}</p></section>
    </article>
  )
}
