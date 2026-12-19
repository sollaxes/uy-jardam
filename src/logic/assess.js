import { getChip } from '../data/symptoms.js'
import { getSituation } from '../data/situations.js'

// Danger levels from lowest to highest
const LEVEL_ORDER = { green: 0, yellow: 1, red: 2 }

// Turns the selected chip ids into one answer:
//   level - the most dangerous level among the chips
//   main  - the most important situation (with an instruction), or null
// Returns null when nothing is selected.
export function assess(selectedIds) {
  const chips = selectedIds.map(getChip).filter(Boolean)
  if (chips.length === 0) return null

  // 1. Danger level = the highest level among the selected chips
  const level = chips.reduce(
    (max, c) => (LEVEL_ORDER[c.level] > LEVEL_ORDER[max] ? c.level : max),
    'green'
  )

  // 2. Add up the weights of every situation the chips point to
  const scores = {}
  for (const chip of chips) {
    for (const [id, weight] of Object.entries(chip.hints)) {
      scores[id] = (scores[id] || 0) + weight
    }
  }

  // 3. Situations that red chips point to always win over the others
  const urgentIds = chips
    .filter((c) => c.level === 'red')
    .flatMap((c) => Object.keys(c.hints))

  const ranked = Object.entries(scores)
    .filter(([id]) => getSituation(id)) // only situations that have an instruction
    .map(([id, score]) => ({ id, score, urgent: urgentIds.includes(id) }))
    .sort((a, b) => b.urgent - a.urgent || b.score - a.score)

  // 4. One answer: the most important situation (SOS or everyday) (or null if none fits yet)
  const main = ranked.length > 0 ? getSituation(ranked[0].id) : null

  return { level, main }
}