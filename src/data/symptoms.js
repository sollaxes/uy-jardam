// Chips for the "Что случилось?" builder (screen comes next).
// The user taps several chips; each chip points to the situations it suggests.
//   level:  'red' = danger to life, 'yellow' = act now, 'green' = can wait
//   hints:  situation id -> weight (how strongly this chip points to it)
// Situation ids match SOS categories (gas, fire, co, leak, radiator, flood,
// electric, mercury) plus new ones planned next: boiler, crack, mold, drain,
// noheat, outage.
export const groups = [
  {
    id: 'feel',
    title: 'Чувствую',
    chips: [
      { id: 'gas-smell', label: 'Запах газа', level: 'red', hints: { gas: 5 } },
      { id: 'burn-smell', label: 'Запах гари', level: 'red', hints: { fire: 3, electric: 2 } },
      { id: 'headache', label: 'Болит голова, тошнит', level: 'yellow', hints: { co: 3, gas: 1 } },
      { id: 'damp-smell', label: 'Сырость', level: 'green', hints: { mold: 3, leak: 1 } },
      { id: 'sewage-smell', label: 'Запах канализации', level: 'green', hints: { drain: 3 } },
      { id: 'cold', label: 'Холодно в квартире', level: 'green', hints: { noheat: 3 } }
    ]
  },
  {
    id: 'see',
    title: 'Вижу',
    chips: [
      { id: 'smoke', label: 'Дым', level: 'red', hints: { fire: 5 } },
      { id: 'flame', label: 'Огонь', level: 'red', hints: { fire: 6 } },
      { id: 'sparks', label: 'Искры', level: 'red', hints: { electric: 5 } },
      { id: 'steam', label: 'Пар, горячая вода', level: 'red', hints: { radiator: 4, boiler: 2 } },
      { id: 'water-floor', label: 'Вода на полу', level: 'yellow', hints: { leak: 3, flood: 1 } },
      { id: 'water-ceiling', label: 'Капает с потолка', level: 'yellow', hints: { flood: 5 } },
      { id: 'stain', label: 'Пятно на потолке/стене', level: 'green', hints: { flood: 2, mold: 2 } },
      { id: 'crack', label: 'Трещина', level: 'yellow', hints: { crack: 5 } },
      { id: 'mold', label: 'Плесень', level: 'green', hints: { mold: 5 } },
      { id: 'mercury', label: 'Шарики ртути', level: 'yellow', hints: { mercury: 6 } }
    ]
  },
  {
    id: 'hear',
    title: 'Слышу',
    chips: [
      { id: 'hiss', label: 'Шипит', level: 'yellow', hints: { gas: 2, leak: 2 } },
      { id: 'crackle', label: 'Трещит розетка', level: 'red', hints: { electric: 4 } },
      { id: 'drip', label: 'Капает', level: 'green', hints: { leak: 2 } },
      { id: 'knock', label: 'Стучат трубы', level: 'green', hints: { noheat: 1, leak: 1 } },
      { id: 'creak', label: 'Трещит потолок', level: 'red', hints: { crack: 4, flood: 1 } }
    ]
  },
  {
    id: 'where',
    title: 'Где',
    chips: [
      { id: 'kitchen', label: 'Кухня', level: 'green', hints: { gas: 1, leak: 1 } },
      { id: 'bathroom', label: 'Ванная / туалет', level: 'green', hints: { leak: 1, drain: 1, boiler: 1 } },
      { id: 'ceiling', label: 'Потолок', level: 'green', hints: { flood: 2, crack: 1 } },
      { id: 'socket', label: 'Розетка / щиток', level: 'green', hints: { electric: 3 } },
      { id: 'radiator-place', label: 'Батарея', level: 'green', hints: { radiator: 3, noheat: 1 } },
      { id: 'stove', label: 'Печка / колонка', level: 'green', hints: { co: 3, gas: 1 } },
      { id: 'whole-building', label: 'Во всём доме', level: 'green', hints: { outage: 3, noheat: 1 } }
    ]
  },
  {
    id: 'broken',
    title: 'Что сломалось',
    chips: [
      { id: 'no-light', label: 'Нет света', level: 'yellow', hints: { outage: 2, electric: 2 } },
      { id: 'breaker', label: 'Выбивает автомат', level: 'yellow', hints: { electric: 4 } },
      { id: 'no-water', label: 'Нет воды', level: 'green', hints: { outage: 3 } },
      { id: 'tap', label: 'Кран / труба', level: 'yellow', hints: { leak: 4 } },
      { id: 'boiler', label: 'Бойлер', level: 'yellow', hints: { boiler: 5 } },
      { id: 'cold-radiator', label: 'Батарея холодная', level: 'green', hints: { noheat: 4 } },
      { id: 'clog', label: 'Засор, вода не уходит', level: 'green', hints: { drain: 5 } },
      { id: 'thermometer', label: 'Разбился градусник', level: 'yellow', hints: { mercury: 5 } }
    ]
  }
]

export const allChips = groups.flatMap((g) => g.chips)
export const getChip = (id) => allChips.find((c) => c.id === id)
