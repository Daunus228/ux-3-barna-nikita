export const areas = ['Predná časť', 'Zadná časť', 'Ľavá strana', 'Pravá strana'] as const
export type Area = typeof areas[number]
export type Scenario = 'a' | 'b' | 'pp02'
export type Screen = 'start' | 'damage' | 'area' | 'detail' | 'overall' | 'pair' | 'review' | 'accepted' | 'done' | 'error' | 'support'
export type Photo = 'detail' | 'overall'

export const vehicle = { model: 'Škoda Octavia', plate: 'KE-123AB' }
export const existingDamage = [
  { symbol: '////', title: 'Škrabanec na dverách', area: 'Predné pravé dvere' },
  { symbol: '◡', title: 'Preliačina na nárazníku', area: 'Zadná časť vozidla' },
]

function paths(base: string, scenario: Scenario) {
  return {
    ...(scenario !== 'pp02' && { start: base || '/', damage: `${base}/evidovane-poskodenia` }),
    area: `${base}/nove-poskodenie`,
    ...(scenario === 'b'
      ? { pair: `${base}/fotografie` }
      : { detail: `${base}/detailna-fotografia`, overall: `${base}/celkova-fotografia` }),
    review: scenario === 'pp02' ? base : `${base}/kontrola-hlasenia`,
    accepted: `${base}/hlasenie-prijate`,
    done: `${base}/odovzdanie-dokoncene`,
    ...(scenario === 'pp02' && { error: `${base}/chyba-pripojenia`, support: `${base}/pomoc-a-podpora` }),
  } satisfies Partial<Record<Screen, string>>
}

export const routes: Record<Scenario, Partial<Record<Screen, string>>> = {
  a: paths('', 'a'),
  b: paths('/demo/b', 'b'),
  pp02: paths('/demo/pp02', 'pp02'),
}

export function previousScreen(screen: Screen, scenario: Scenario): Screen | undefined {
  switch (screen) {
    case 'damage': return 'start'
    case 'area': return scenario === 'pp02' ? 'review' : 'damage'
    case 'pair':
    case 'detail': return 'area'
    case 'overall': return 'detail'
    case 'review': return scenario === 'b' ? 'pair' : 'overall'
    case 'error': return 'review'
    case 'support': return 'error'
  }
}

export const photoContent = {
  detail: {
    title: 'Detailná fotografia', placeholder: 'Detail poškodenia', hint: 'Zblízka, ostro, bez odleskov',
    prompt: 'Odfoťte nové poškodenie zblízka, aby bolo dobre viditeľné.',
    added: 'Fotografia poškodenia bola pridaná.',
    tip: 'Zamerajte celé poškodenie a udržte mobil stabilne.',
    upload: 'Pridať detailnú fotografiu',
    noteTitle: 'Uložené v návrhu', note: 'Fotografiu môžete pri kontrole ešte zmeniť.',
    step: 'FOTO 1/2', next: 'Pokračovať',
  },
  overall: {
    title: 'Celková fotografia', placeholder: 'Celé vozidlo', hint: 'Z väčšej vzdialenosti',
    prompt: 'Pridajte celkový pohľad na vozidlo a miesto poškodenia.',
    added: 'Obe požadované fotografie sú pripravené.',
    tip: 'Urobte záber z dostatočnej vzdialenosti.',
    upload: 'Pridať celkovú fotografiu',
    noteTitle: 'Dokumentácia hotová', note: 'Detailná aj celková fotografia sú uložené.',
    step: 'FOTO 2/2', next: 'Pokračovať na kontrolu',
  },
}

export const photoOrder = ['detail', 'overall'] as const
