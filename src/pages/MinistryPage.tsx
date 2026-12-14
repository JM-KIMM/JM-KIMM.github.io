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
        <p>의견조회 공문에서 회신 기한을 찾고, 개정 조문에서 달라진 의무를 읽고, 지자체 목록에서 현행 조문을 확인하는 일. 담당자가 원문과 근거를 함께 검토할 수 있도록 세 가지 도구로 풀었습니다.</p>
        <a className="mois-source" href={ministryCollection.github} target="_blank" rel="noreferrer">공개 구현 코드 ↗</a>
      </div>
      <img src={assets + 'cover.svg'} alt={ministryCollection.previewAlt} width="760" height="450" />
    </header>
    <section aria-labelledby="mois-cases">
      <h2 id="mois-cases">인턴 프로젝트</h2>
      <div className="mois-cases">{ministryCases.map(task =>
        <Link className="mois-case" key={task.slug} to={'/projects/mois/' + task.slug}>
          <img src={assets + task.icon + '.svg'} width="30" height="30" alt="" />
          <h3>{task.name}</h3><p className="mois-question">{task.question}</p>
          <dl><div><dt>입력</dt><dd>{task.input}</dd></div><div><dt>결과</dt><dd>{task.output}</dd></div></dl>
          <p className="mois-example">{task.example}</p>
          <strong>설계와 시연 결과 보기 <span aria-hidden="true">→</span></strong>
        </Link>
      )}</div>
    </section>
  </article>
}
