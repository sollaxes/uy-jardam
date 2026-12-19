import { Link, useParams } from 'react-router-dom'
import { getSituation } from '../data/situations.js'

export default function Category() {
  const { id } = useParams()
  const c = getSituation(id)
  if (!c) return <p>Категория не найдена. <Link to="/">На главную</Link></p>

  return (
    <>
      <Link to="/" className="back">← Назад</Link>
      <header className="page-header" style={{ borderLeft: `6px solid ${c.color}`, paddingLeft: 12 }}>
        <h1>{c.icon} {c.title}</h1>
        <p>Делайте по шагам:</p>
      </header>
      <ol className="steps">
        {c.steps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>

      <section className="box box-dont">
        <h2>⛔ Нельзя</h2>
        <ul>{c.dont.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </section>

      <section className="box box-call">
        <h2>📞 Сразу звоните, если</h2>
        <ul>{c.callIf.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </section>

      <a className="call-112" href={`tel:${c.call}`}>📞 Позвонить {c.call}</a>
    </>
  )
}
