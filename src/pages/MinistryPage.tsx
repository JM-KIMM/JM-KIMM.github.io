import { caseStudies } from '../data/caseStudies'
import { Link } from 'react-router-dom'
import { ministryCases, ministryCollection } from '../data/projects'
import '../styles/ministry.css'

export default function MinistryPage() {
  const assets = import.meta.env.BASE_URL + 'assets/mois/'
  return <article className="mois-page page-pad">
    <Link className="mois-back" to="/projects">← 연구 및 개발 프로젝트</Link>
    <header className="mois-hero">
      <div>
        <p className="eyebrow">행정안전부 데이터정보화담당관 · 청년인턴</p>
        <h1>법령 업무의<br />세 가지 자동화</h1>
        <p>공문 요약부터 규제심사와 조문 조회까지, 담당자가 결과를 원문과 대조할 수 있도록 설계했습니다. 문서를 읽지 못하거나 판단 근거가 부족하면 그 이유를 남겨 다시 확인할 수 있게 했습니다.</p>
        <a className="mois-source" href={ministryCollection.github} target="_blank" rel="noreferrer">공개 구현 코드 ↗</a>
      </div>
      <img src={assets + 'cover.svg'} alt={ministryCollection.previewAlt} width="760" height="450" />
    </header>
    <section aria-labelledby="mois-cases">
      <h2 id="mois-cases">인턴 프로젝트</h2>
      <div className="mois-cases">{ministryCases.map(task => {
        const study = caseStudies[task.slug]
        const screen = study.figures.find(figure => figure.id === study.overviewFigure)
        return (
        <Link className="mois-case" key={task.slug} to={'/projects/mois/' + task.slug}>
          <img src={assets + task.icon + '.svg'} width="30" height="30" alt="" />
          <h3>{task.name}</h3><p className="mois-question">{task.question}</p>
          {screen?.kind === 'image' && (
            <div className="mois-screen">
              <img src={import.meta.env.BASE_URL + screen.image} alt={screen.title} />
            </div>
          )}
          <dl><div><dt>입력</dt><dd>{task.input}</dd></div><div><dt>결과</dt><dd>{task.output}</dd></div></dl>
          <p className="mois-example">{task.example}</p>
          <strong>설계와 시연 결과 보기 <span aria-hidden="true">→</span></strong>
        </Link>
        )
      })}</div>
    </section>
  </article>
}
