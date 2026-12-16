import { useState } from 'react'
import { Link } from 'react-router-dom'
import { groups, getChip } from '../data/symptoms.js'
import { getCategory } from '../data/categories.js'

// "Что случилось?" builder: the user taps chips instead of typing.
// Several chips can be selected. Red chips (gas, smoke, sparks...) show an
// urgent link to the matching SOS instruction right away.
// The full answer (danger level + what to do) comes in the next step.
export default function SymptomBuilder() {
  const [selected, setSelected] = useState([])

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const chips = selected.map(getChip)
  const red = chips.filter((c) => c.level === 'red')
  // For each red chip, its strongest hint that has an SOS instruction
  const urgent = [...new Set(red.map((c) => topSosHint(c)).filter(Boolean))].map(getCategory)

  return (
    <section className="builder">
      <h2 className="section-title">Что случилось?</h2>
      <p className="builder-hint">Отметьте всё, что подходит. Можно выбрать несколько.</p>

      {urgent.map((cat) => (
        <Link key={cat.id} to={`/sos/${cat.id}`} className="urgent">
          🔴 Опасно! Откройте инструкцию: {cat.icon} {cat.title} →
        </Link>
      ))}

      {groups.map((g) => (
        <div key={g.id} className="chip-group">
          <h3>{g.title}</h3>
          <div className="chips">
            {g.chips.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip${selected.includes(c.id) ? ' chip-on' : ''}`}
                aria-pressed={selected.includes(c.id)}
                onClick={() => toggle(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      {selected.length > 0 && (
        <div className="selection">
          <p><strong>Вы выбрали:</strong> {chips.map((c) => c.label).join(', ')}</p>
          <button type="button" className="btn btn-ghost" onClick={() => setSelected([])}>Сбросить</button>
        </div>
      )}
    </section>
  )
}

function topSosHint(chip) {
  return Object.entries(chip.hints)
    .filter(([id]) => getCategory(id))
    .sort((a, b) => b[1] - a[1])[0]?.[0]
}
