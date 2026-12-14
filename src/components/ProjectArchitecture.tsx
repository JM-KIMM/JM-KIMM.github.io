import { projectText } from './projectText'
import { memo, useEffect, useId, useRef, useState, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import type { CaseStudy } from '../data/caseStudies'
import type { ProjectArchitecture as Architecture } from '../data/architectures'
import { contentHref } from './ProjectFigure'

const svgCache = new Map<string, string>()

const DiagramCanvas = memo(function DiagramCanvas({ svg, canvasRef }: { svg: string; canvasRef: RefObject<HTMLDivElement | null> }) {
  return <div ref={canvasRef} className="architecture-canvas" dangerouslySetInnerHTML={{ __html: svg }} />
})

export function useArchitectureSvg(slug: string) {
  const [loaded, setLoaded] = useState({ slug: '', svg: '', failed: false })
  useEffect(() => {
    const cached = svgCache.get(slug)
    if (cached) { setLoaded({ slug, svg: cached, failed: false }); return }
    const controller = new AbortController()
    fetch(contentHref(`assets/architectures/${slug}.svg`), { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`Diagram request failed: ${response.status}`)
        return response.text()
      })
      .then(svg => {
        if (!svg.includes('<svg')) throw new Error('Invalid diagram')
        if (controller.signal.aborted) return
        svgCache.set(slug, svg)
        setLoaded({ slug, svg, failed: false })
      })
      .catch(() => { if (!controller.signal.aborted) setLoaded({ slug, svg: '', failed: true }) })
    return () => controller.abort()
  }, [slug])
  return loaded.slug === slug ? loaded : { svg: '', failed: false }
}

export default function ProjectArchitecture({ slug, architecture, study }: { slug: string; architecture: Architecture; study: CaseStudy }) {
  const { svg, failed } = useArchitectureSvg(slug)
  const [selected, setSelected] = useState(0)
  const canvas = useRef<HTMLDivElement>(null)
  const captionId = useId()
  const reasonId = useId()
  const focus = architecture.focus[selected]
  const decision = study.decisions[focus.decision]
  const source = focus.source ?? decision.source

  useEffect(() => {
    const root = canvas.current
    if (!root || !svg) return
    root.querySelector('svg')?.setAttribute('role', 'group')
    const cleanups = architecture.focus.map((item, index) => {
      const node = [...root.querySelectorAll<SVGGElement>('g.node')].find(n => n.id.startsWith(`flowchart-${item.node}-`))
      if (!node) return () => {}
      node.classList.add('arch-interactive')
      node.setAttribute('role', 'button')
      node.setAttribute('tabindex', '0')
      node.setAttribute('aria-label', `${index + 1}. ${item.label}: 선택 이유 보기`)
      node.setAttribute('aria-controls', reasonId)
      const click = () => setSelected(index)
      const keydown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(index) }
      }
      node.addEventListener('click', click)
      node.addEventListener('keydown', keydown)
      return () => { node.removeEventListener('click', click); node.removeEventListener('keydown', keydown) }
    })
    return () => cleanups.forEach(cleanup => cleanup())
  }, [svg, architecture, reasonId])

  useEffect(() => {
    architecture.focus.forEach((item, index) => {
      const node = [...(canvas.current?.querySelectorAll<SVGGElement>('g.node') ?? [])].find(n => n.id.startsWith(`flowchart-${item.node}-`))
      node?.classList.toggle('arch-selected', index === selected)
      node?.setAttribute('aria-pressed', String(index === selected))
    })
  }, [svg, selected, architecture])

  return (
    <figure className="architecture-review" data-architecture={slug} aria-labelledby={captionId}>
      <figcaption className="architecture-caption">
        <div><p className="architecture-basis">{architecture.basis}</p><h3 id={captionId}>{architecture.title}</h3><p>{projectText(architecture.description)}</p></div>
        <div className="architecture-actions">
          <Link to={`/projects/${slug}/architecture`} target="_blank" rel="noreferrer">크게 보기 ↗</Link>
          <a href={contentHref(`assets/architectures/${slug}.download.svg`)} download={`${slug}.svg`}>SVG 저장 ↓</a>
        </div>
      </figcaption>
      <div className="architecture-scroll" tabIndex={0} role="region" aria-label={`${architecture.title} 구성도`}>
        {svg ? <DiagramCanvas svg={svg} canvasRef={canvas} /> :
          <div className="architecture-placeholder" style={{ aspectRatio: `${architecture.width} / ${architecture.height}` }} role="status">
            <p>{failed ? '도식을 불러오지 못했습니다. SVG 파일로 확인할 수 있습니다.' : '도식을 불러오는 중입니다.'}</p><p>{architecture.alt}</p>
          </div>}
      </div>
      <div className="architecture-reasons">
        <div className="architecture-reason-nav" aria-label="아키텍처 선택 이유">
          <span>선택 이유</span>
          {architecture.focus.map((item, index) => <button key={item.node} type="button" aria-pressed={selected === index} aria-controls={reasonId} onClick={() => setSelected(index)}><span>{index + 1}</span>{item.label}</button>)}
        </div>
        <div id={reasonId} className="architecture-reason-content" aria-live="polite">
          <h4>{focus.label}</h4><p>{projectText(focus.reason ?? decision.reason)}</p>
          <a className="detail-source" href={contentHref(source.url)} target="_blank" rel="noreferrer">{source.title} ↗</a>
        </div>
      </div>
      <div className="architecture-evidence"><p>{projectText(architecture.note)}</p><div>{architecture.sources.map(item => <a key={item.url} className="detail-source" href={contentHref(item.url)} target="_blank" rel="noreferrer">{item.title} ↗</a>)}</div></div>
    </figure>
  )
}
