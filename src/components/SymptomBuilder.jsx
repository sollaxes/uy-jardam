import { useState } from 'react'
import { Link } from 'react-router-dom'
import { groups, getChip } from '../data/symptoms.js'
import { assess } from '../logic/assess.js'
import { matchText } from '../logic/textMatch.js'

// How each danger level is shown to the user
const LEVELS = {
  red: '🔴 Опасно для жизни',
  yellow: '🟡 Действуйте сейчас',
  green: '🟢 Может подождать'
}

// "Что случилось?" builder: the user taps chips instead of typing.
// Several chips can be selected. All selected chips are combined
// into one answer by assess(): danger level + one instruction.
export default function SymptomBuilder() {
  const [selected, setSelected] = useState([])
  const [text, setText] = useState('') // optional "своё" description

  const toggle = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  // Chips found in the typed text are added to the tapped ones
  const fromText = matchText(text).filter((id) => !selected.includes(id))
  const all = [...selected, ...fromText]

  const chips = selected.map(getChip)
  const result = assess(all) // one answer for all chips (tapped + from text)
  const nothingFound = text.trim().length >= 3 && matchText(text).length === 0

  return (
    <section className="builder">
      <h2 className="section-title">Что случилось?</h2>
      <p className="builder-hint">Отметьте всё, что подходит. Можно выбрать несколько.</p>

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

      <div className="own-text">
        <h3>Опишите своими словами (необязательно)</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Например: на кухне шипит труба и пахнет газом"
        />
        {fromText.length > 0 && (
          <p className="own-text-found">
            Нашли в тексте: {fromText.map((id) => getChip(id).label).join(', ')}
          </p>
        )}
        {nothingFound && (
          <p className="own-text-none">
            Не поняли описание. Отметьте признаки выше. Скоро здесь будет отвечать ИИ-помощник.
          </p>
        )}
      </div>

      {result && (
        <div className={`result result-${result.level}`}>
          <p className="result-level">{LEVELS[result.level]}</p>
          {result.main ? (
            <>
              <h3>{result.main.icon} {result.main.title}</h3>
              <ol className="steps">
                {result.main.steps.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
              <div className="box box-dont">
                <h2>⛔ Нельзя</h2>
                <ul>{result.main.dont.map((s, i) => <li key={i}>{s}</li>)}</ul>
              </div>
              <a className="call-112" href={`tel:${result.main.call}`}>📞 Позвонить {result.main.call}</a>
              <Link to={`/sos/${result.main.id}`} className="result-more">Полная инструкция →</Link>
            </>
          ) : (
            <p>Подробной инструкции для этого пока нет. Если есть угроза жизни, звоните 112.</p>
          )}
        </div>
      )}

      {all.length > 0 && (
        <div className="selection">
          {chips.length > 0 && <p><strong>Вы выбрали:</strong> {chips.map((c) => c.label).join(', ')}</p>}
          <button type="button" className="btn btn-ghost" onClick={() => { setSelected([]); setText('') }}>Сбросить</button>
        </div>
      )}
    </section>
  )
}