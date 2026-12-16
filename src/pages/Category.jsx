import { Link, useParams } from 'react-router-dom'
import { getCategory } from '../data/categories.js'

export default function Category() {
  const { id } = useParams()
  const c = getCategory(id)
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
      <a className="call-112" href={`tel:${c.call}`}>📞 Позвонить {c.call}</a>
    </>
  )
}
