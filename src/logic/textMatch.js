// Turns free text ("своё") into chip ids, without internet and without AI.
// Each rule: word stems to look for -> chip id from src/data/symptoms.js.
// Stems are short on purpose, so "газом", "газа", "газ" all match "газ".
// The found chips are then handled by assess() exactly like tapped chips.
const RULES = [
  { chip: 'gas-smell', words: ['газ', 'gaz'] },
  { chip: 'burn-smell', words: ['гарь', 'гари', 'горел', 'палён', 'пален', 'плавит'] },
  { chip: 'headache', words: ['голова', 'головн', 'тошн', 'кружит', 'угар'] },
  { chip: 'damp-smell', words: ['сыр'] },
  { chip: 'sewage-smell', words: ['канализ', 'вонь', 'воняет'] },
  { chip: 'cold', words: ['холодно', 'мерзн', 'мёрзн', 'замерз', 'замёрз'] },
  { chip: 'smoke', words: ['дым'] },
  { chip: 'flame', words: ['огонь', 'огня', 'пожар', 'горит', 'пламя'] },
  { chip: 'sparks', words: ['искр'] },
  { chip: 'steam', words: ['пар ', 'пар,', 'кипят', 'горячая вода', 'обжёг', 'обжег'] },
  { chip: 'water-floor', words: ['вода на полу', 'лужа', 'на полу вода'] },
  { chip: 'water-ceiling', words: ['с потолка', 'топят', 'затопил', 'соседи сверху'] },
  { chip: 'stain', words: ['пятно', 'пятна', 'развод'] },
  { chip: 'crack', words: ['трещин'] },
  { chip: 'mold', words: ['плесен', 'грибок', 'чёрные точки', 'черные точки'] },
  { chip: 'mercury', words: ['ртут'] },
  { chip: 'hiss', words: ['шипит', 'шипени', 'свист'] },
  { chip: 'crackle', words: ['трещит розетк', 'щёлкает', 'щелкает', 'искрит'] },
  { chip: 'drip', words: ['капает', 'капля', 'течёт', 'течет', 'протека', 'подтека'] },
  { chip: 'knock', words: ['стучит', 'стучат', 'гудит', 'гудят'] },
  { chip: 'creak', words: ['трещит потол', 'провис'] },
  { chip: 'kitchen', words: ['кухн'] },
  { chip: 'bathroom', words: ['ванн', 'туалет', 'унитаз', 'душ'] },
  { chip: 'ceiling', words: ['потол'] },
  { chip: 'socket', words: ['розетк', 'щиток', 'щитке', 'провод'] },
  { chip: 'radiator-place', words: ['батаре', 'радиатор'] },
  { chip: 'stove', words: ['печк', 'колонк', 'плит', 'камин'] },
  { chip: 'whole-building', words: ['во всём доме', 'во всем доме', 'весь дом', 'у соседей тоже', 'по всему району'] },
  { chip: 'no-light', words: ['нет света', 'свет пропал', 'отключили свет', 'темно'] },
  { chip: 'breaker', words: ['автомат', 'пробк', 'выбивает', 'выбило'] },
  { chip: 'no-water', words: ['нет воды', 'воду отключили', 'отключили воду'] },
  { chip: 'tap', words: ['кран', 'труба', 'трубы', 'трубу', 'смеситель', 'прорвал'] },
  { chip: 'boiler', words: ['бойлер', 'водонагрев'] },
  { chip: 'cold-radiator', words: ['батарея холодн', 'батареи холодн', 'не греет', 'нет отоплени'] },
  { chip: 'clog', words: ['засор', 'не уходит', 'забил'] },
  { chip: 'thermometer', words: ['градусник', 'термометр'] }
]

// Returns the list of chip ids found in the text (no duplicates).
export function matchText(text) {
  // lower case, "ё" kept as is, extra spaces removed; a space at the end
  // lets stems like "пар " match the last word too
  const t = ` ${(text || '').toLowerCase().replace(/\s+/g, ' ').trim()} `
  if (t.trim().length < 2) return []
  return RULES.filter((r) => r.words.some((w) => t.includes(w))).map((r) => r.chip)
}
