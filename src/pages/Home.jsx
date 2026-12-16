import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import SymptomBuilder from '../components/SymptomBuilder.jsx'

export default function Home() {
  return (
    <>
      <header className="page-header">
        <h1>Үй-Жардам</h1>
        <p>Помощь при авариях дома</p>
      </header>
      <a className="call-112" href="tel:112">📞 Позвонить 112</a>
      <section className="emergency">
        <h2 className="section-title">🆘 Экстренно</h2>
        <div className="grid">
          {categories.map((c) => (
            <Link key={c.id} to={`/sos/${c.id}`} className="sos-card" style={{ borderColor: c.color }}>
              <span className="sos-icon" aria-hidden="true">{c.icon}</span>
              <span className="sos-title">{c.title}</span>
            </Link>
          ))}
        </div>
      </section>
      <SymptomBuilder />
      <p className="disclaimer">
        Приложение подсказывает первые шаги. Если есть угроза жизни, сразу звоните 112.
      </p>
    </>
  )
}
