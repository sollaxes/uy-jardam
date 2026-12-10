// Local storage for "My Home" using IndexedDB (built into every browser).
// Data stays on the phone and works offline. Cloud sync (Firebase) comes later.
const DB_NAME = 'uy-jardam'
const STORE = 'homeSpots'

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' })
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function run(mode, fn) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode)
    const req = fn(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(req?.result)
    tx.onerror = () => reject(tx.error)
  })
}

export const getAllSpots = () => run('readonly', (s) => s.getAll())
export const saveSpot = (spot) => run('readwrite', (s) => s.put(spot))
export const deleteSpot = (id) => run('readwrite', (s) => s.delete(id))

// Shrink a camera photo (often 5-10 MB) to max 1280 px JPEG to save space
export function resizePhoto(file, maxSize = 1280) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(img.src)
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('resize failed'))), 'image/jpeg', 0.8)
    }
    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}
