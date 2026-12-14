import { projectText } from '../components/projectText'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import VideoEmbed from '../components/VideoEmbed'
import ProjectFigure, { contentHref } from '../components/ProjectFigure'
import ProjectArchitecture from '../components/ProjectArchitecture'
import { architectures } from '../data/architectures'
import { caseStudies, type CaseSource } from '../data/caseStudies'
import { projects, ministryCases, portfolioProjects, type Project } from '../data/projects'

function SectionHeading({ number, title }: { number: string; title: string }) {
  return <header className="detail-section-heading"><span>{number}</span><h2>{title}</h2></header>
}

function SourceLink({ source }: { source: CaseSource }) {
  return <a className="detail-source" href={contentHref(source.url)} target="_blank" rel="noreferrer">{source.title} ↗</a>
}

function Demo({ project, followUp }: { project: Project; followUp?: { title: string; description: string } }) {
  if (!project.videoId) return null
  return <div className={`detail-preview${followUp ? ' detail-followup' : ''}`} id="detail-demo">
    {followUp ? <><p className="detail-followup-label">연구 이후의 서비스 구현</p><h3>{followUp.title}</h3><p>{followUp.description}</p></> : <h3>실행 시연</h3>}
    <VideoEmbed videoId={project.videoId} title={`${project.shortTitle} ${followUp ? '후속 서비스' : '프로젝트'} 시연`} />
    <a className="detail-video-original" href={`https://www.youtube.com/watch?v=${project.videoId}`} target="_blank" rel="noreferrer">YouTube에서 보기 ↗</a>
  </div>
}

function ProjectDetail({ project, index }: { project: Project; index: number }) {
  const taskIndex = ministryCases.findIndex(task => task.slug === project.slug)
  const isMinistry = taskIndex >= 0
  const study = caseStudies[project.slug]
  const [activeSection, setActiveSection] = useState('overview')
  const overview = study.figures.find(figure => figure.id === study.overviewFigure)
  const visibleFigure = (figure: (typeof study.figures)[number]) => figure.kind !== 'image' || figure.presentation !== 'diagram'
  const inlineIds = new Set(study.decisions.map(decision => decision.figure).filter(Boolean))
  const remainingFigures = study.figures.filter(figure => figure.id !== overview?.id && !inlineIds.has(figure.id) && visibleFigure(figure))
  const sections = [
    ['overview', '프로젝트 개요'],
    ['architecture', project.type === 'Research' ? '연구 진행' : '전체 아키텍처'],
    ['decisions', '문제와 해결 과정'],
    ['results', '검증과 결과'],
  ]
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })
  }
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id)
    }, { rootMargin: '-15% 0px -60% 0px' })
    document.querySelectorAll('.detail-section').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [project.slug])

  return <article className="case-detail page-pad" data-project={project.slug}>
    <header className="detail-hero">
      <div className="detail-topline"><Link to={isMinistry ? '/projects/mois' : '/projects'}>← {isMinistry ? '행정안전부 인턴 과제' : '프로젝트 목록'}</Link><span>{isMinistry ? `과제 ${taskIndex + 1} / ${ministryCases.length}` : `${String(index + 1).padStart(2, '0')} / ${String(portfolioProjects.length).padStart(2, '0')}`}</span></div>
      <div className="detail-title-wrap"><p className="detail-eyebrow">{project.type === 'Research' ? '연구' : '프로젝트'} · {project.shortTitle}</p><h1>{project.detailTitle}</h1></div>
      <p className="detail-lede">{projectText(study.lede)}</p>
      <div className="detail-links" aria-label="프로젝트 관련 자료">
        <a href={project.github} target="_blank" rel="noreferrer">{project.hasImplementation ? 'GitHub' : '연구 소개'} ↗</a>
        {study.resources.map(resource => <SourceLink key={resource.url} source={resource} />)}
        {project.videoId && <button type="button" onClick={() => scrollToSection('detail-demo')}>시연 영상 ↓</button>}
      </div>
      <dl className="detail-meta"><div><dt>기간</dt><dd>{projectText(project.period)}</dd></div>{project.team && <div><dt>팀 구성</dt><dd>{project.team}</dd></div>}{project.role && <div><dt>역할</dt><dd>{projectText(project.role)}</dd></div>}</dl>
      <div className="detail-ownership"><span>담당 업무</span><p>{projectText(study.ownershipNote)}</p></div>
    </header>
    <div className="case-layout">
      <aside className="detail-toc"><p>프로젝트 목차</p><nav aria-label="프로젝트 목차">{sections.map(([id, title], i) => <button key={id} type="button" aria-current={activeSection === id ? 'location' : undefined} onClick={() => scrollToSection(id)}><span>0{i + 1}</span>{title}</button>)}</nav></aside>
      <div className="case-content">
        <section id="overview" className="detail-section" aria-label="프로젝트 개요">
          <SectionHeading number="01" title="프로젝트 개요" />
          <p className="detail-problem">{projectText(study.problem)}</p><div className="detail-result-strip"><span>결과</span><p>{projectText(study.result)}</p></div>
          {project.videoId && !study.followUp ? <Demo project={project} /> : overview && visibleFigure(overview) ? <ProjectFigure figure={overview} eager /> : null}
        </section>
        <section id="architecture" className="detail-section" aria-label={sections[1][1]}>
          <SectionHeading number="02" title={sections[1][1]} />
          <ProjectArchitecture key={project.slug} slug={project.slug} architecture={architectures[project.slug]} study={study} />
        </section>
        <section id="decisions" className="detail-section" aria-label="문제와 해결 과정">
          <SectionHeading number="03" title="문제와 해결 과정" />
          <div className="detail-decisions">{study.decisions.map((decision, i) => {
            const figure = study.figures.find(item => item.id === decision.figure && item.id !== overview?.id && visibleFigure(item))
            return <section className="detail-decision" key={decision.title}>
              <header><span>{String(i + 1).padStart(2, '0')}</span><h3>{decision.title}</h3></header>
              <div className="detail-decision-body">
                <div><h4>{decision.basis === 'experiment' ? '실험에서 확인한 문제' : '문제와 제약 조건'}</h4><p>{projectText(decision.situation)}</p></div>
                <div className="detail-reason"><h4>이 방법을 선택한 이유</h4><p>{projectText(decision.reason)}</p><SourceLink source={decision.source} /></div>
                <div><h4>해결 방법</h4><p>{projectText(decision.approach)}</p></div>
                <div className="detail-outcome"><h4>확인한 결과</h4><p>{projectText(decision.outcome)}</p></div>
                <details className="detail-implementation"><summary>세부 구현 내용</summary><ul>{decision.implementation.map(item => <li key={item}>{projectText(item)}</li>)}</ul></details>
                {figure && <ProjectFigure figure={figure} />}
              </div>
            </section>
          })}</div>
        </section>
        <section id="results" className="detail-section" aria-label="검증과 결과">
          <SectionHeading number="04" title="검증과 결과" />
          <p className="detail-result-text">{projectText(study.reflection || study.result)}</p><p className="detail-verification">{projectText(study.verification)}</p>
          {remainingFigures.map(figure => <ProjectFigure key={figure.id} figure={figure} />)}
          {study.followUp && <Demo project={project} followUp={study.followUp} />}
          {study.scopeNote && <div className="detail-scope"><h3>공개 자료 범위</h3><p>{projectText(study.scopeNote)}</p></div>}
          <div className="detail-result-resources">{study.resources.map(resource => <SourceLink key={resource.url} source={resource} />)}</div>
        </section>
      </div>
    </div>
  </article>
}

export default function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex(item => item.slug === slug)
  const project = projects[index]
  if (!project || !caseStudies[project.slug]) return <div className="page page-pad"><h1>프로젝트를 찾을 수 없습니다.</h1><Link to="/projects">프로젝트 목록으로</Link></div>
  return <ProjectDetail key={project.slug} project={project} index={portfolioProjects.findIndex(item => item.slug === project.slug)} />
}
