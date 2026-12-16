import { useEffect, useState } from 'react'
import { homeSpots } from '../data/homeSpots.js'
import { getAllSpots, saveSpot, deleteSpot, resizePhoto } from '../storage.js'

export default function MyHome() {
  const [saved, setSaved] = useState({})

  useEffect(() => {
    getAllSpots().then((list) => setSaved(Object.fromEntries(list.map((s) => [s.id, s]))))
  }, [])

  async function update(id, changes) {
    const spot = { ...(saved[id] || { id, note: '', photo: null }), ...changes, updatedAt: Date.now() }
    await saveSpot(spot)
    setSaved((prev) => ({ ...prev, [id]: spot }))
  }

  async function onPhoto(id, e) {
    const file = e.target.files?.[0]
    if (!file) return
    await update(id, { photo: await resizePhoto(file) })
    e.target.value = ''
  }

  async function onClear(id) {
    if (!window.confirm('Удалить фото и заметку?')) return
    await deleteSpot(id)
    setSaved((prev) => { const next = { ...prev }; delete next[id]; return next })
  }

  return (
    <>
      <header className="page-header">
        <h1>Мой дом</h1>
        <p>Сфотографируйте заранее, где у вас краны и щиток. В аварии любой член семьи быстро их найдёт.</p>
      </header>
      {homeSpots.map((h) => (
        <SpotCard key={h.id} spot={h} data={saved[h.id]}
          onPhoto={(e) => onPhoto(h.id, e)}
          onNote={(note) => update(h.id, { note })}
          onClear={() => onClear(h.id)} />
      ))}
      <p className="soon">Всё хранится только на этом телефоне и открывается без интернета.</p>
    </>
  )
}

function SpotCard({ spot, data, onPhoto, onNote, onClear }) {
  const [url, setUrl] = useState(null)
  const [note, setNote] = useState(data?.note || '')

  useEffect(() => setNote(data?.note || ''), [data?.note])
  useEffect(() => {
    if (!data?.photo) { setUrl(null); return }
    const u = URL.createObjectURL(data.photo)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [data?.photo])

  const inputId = `photo-${spot.id}`
  return (
    <section className="spot">
      <h2>{spot.icon} {spot.title}</h2>
      {url
        ? <img className="spot-photo" src={url} alt={spot.title} />
        : <p className="spot-hint">{spot.hint}</p>}
      <textarea
        placeholder="Заметка: например, «кран за дверцей под раковиной»"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onBlur={() => note !== (data?.note || '') && onNote(note)}
        rows={2}
      />
      <div className="spot-actions">
        <label htmlFor={inputId} className="btn">📷 {url ? 'Заменить фото' : 'Добавить фото'}</label>
        <input id={inputId} type="file" accept="image/*" capture="environment" hidden onChange={onPhoto} />
        {data && <button className="btn btn-ghost" onClick={onClear}>Удалить</button>}
      </div>
    </section>
  )
}
