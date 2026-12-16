import { numbers } from '../data/numbers.js'

export default function Numbers() {
  return (
    <>
      <header className="page-header">
        <h1>Экстренные номера</h1>
        <p>Бишкек. Нажмите, чтобы позвонить.</p>
      </header>
      <ul className="numbers">
        {numbers.map((n) => (
          <li key={n.phone}>
            <a href={`tel:${n.phone}`}>
              <span className="num">{n.phone}</span>
              <span>
                <strong>{n.title}</strong>
                {n.note && <small>{n.note}</small>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
