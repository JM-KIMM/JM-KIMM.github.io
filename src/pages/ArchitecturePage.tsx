import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { architectures } from '../data/architectures'
import { contentHref } from '../components/ProjectFigure'
import { useArchitectureSvg } from '../components/ProjectArchitecture'

function DiagramViewer({ slug }: { slug: string }) {
  const diagram = architectures[slug]
  const { svg, failed } = useArchitectureSvg(slug)
  const stage = useRef<HTMLDivElement>(null)
  const [fitScale, setFitScale] = useState(.5)
  const [manualScale, setManualScale] = useState<number | null>(null)
  const scale = manualScale ?? fitScale
  const zoom = (value: number) => setManualScale(Math.min(2.5, Math.max(.2, value)))
  useEffect(() => {
    if (!stage.current) return
    const observer = new ResizeObserver(([entry]) => {
      setFitScale(Math.max(.1, Math.min(1, (entry.contentRect.width - 48) / diagram.width, (entry.contentRect.height - 48) / diagram.height)))
    })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [diagram])
  return <div className="architecture-viewer page-pad">
    <Link className="detail-source" to={`/projects/${slug}`}>← 프로젝트 상세</Link>
    <h1>{diagram.title}</h1>
    <div className="diagram-toolbar" aria-label="도식 확대 설정">
      <button type="button" onClick={() => zoom(scale - .2)} aria-label="축소" disabled={scale <= .2}>−</button>
      <output aria-live="polite">{Math.round(scale * 100)}%</output>
      <button type="button" onClick={() => zoom(scale + .2)} aria-label="확대" disabled={scale >= 2.5}>+</button>
      <button type="button" onClick={() => setManualScale(null)}>화면에 맞추기</button>
      <button type="button" onClick={() => setManualScale(1)}>100%</button>
      <a href={contentHref(`assets/architectures/${slug}.download.svg`)} download={`${slug}.svg`}>SVG 저장 ↓</a>
    </div>
    <div ref={stage} className="diagram-stage" tabIndex={0} role="region" aria-label="확대된 도식">
      {svg ? <div className="diagram-scaled" style={{ width: diagram.width * scale }} role="img" aria-label={diagram.alt} dangerouslySetInnerHTML={{ __html: svg }} /> : <p role="status">{failed ? '도식을 불러오지 못했습니다. SVG 파일로 확인할 수 있습니다.' : '도식을 불러오는 중입니다.'}</p>}
    </div>
  </div>
}

export default function ArchitecturePage() {
  const { slug } = useParams()
  if (!slug || !architectures[slug]) return <div className="page page-pad"><h1>도식을 찾을 수 없습니다.</h1><Link to="/projects">프로젝트 목록으로</Link></div>
  return <DiagramViewer key={slug} slug={slug} />
}
