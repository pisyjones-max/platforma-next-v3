// Группы каталога «по задачам» (Крыша / Стены и фасад / Участок).
// Только отображение: названия и порядок групп берутся из реальных данных каталога,
// здесь лишь решается, в какую колонку попадает каждая группа. Группа, которой нет
// в списках ниже, не пропадает со страницы, а попадает в последнюю колонку.

export const TASK_COLUMNS: { title: string; slugs: string[] }[] = [
  {
    title: 'Крыша',
    slugs: [
      'krovlya', 'krovli', 'ventilyatsiya-krovli', 'snegozaderzhateli', 'bezopasnost-krovli',
      'mansardnye-okna', 'cherdachnye-lestnitsy', 'vodostoki', 'dymohody',
    ],
  },
  {
    title: 'Стены и фасад',
    slugs: [
      'sayding', 'fasadnye-materialy', 'izolyatsiya', 'drevesno-plitnye-materialy',
      'suhie-smesi', 'himiya', 'krepezh',
    ],
  },
  {
    title: 'Участок',
    slugs: [
      'terrasnaya-doska-dpk', 'zabory', 'drenazh', 'blagoustroystvo', 'floor',
      'kozyrek-iz-polikarbonata',
    ],
  },
]

export function groupByTask<T>(entries: [string, T][]): { title: string; items: [string, T][] }[] {
  const known = new Set(TASK_COLUMNS.flatMap(c => c.slugs))
  const lastIdx = TASK_COLUMNS.length - 1
  return TASK_COLUMNS.map((col, idx) => ({
    title: col.title,
    // порядок — как в данных каталога
    items: entries.filter(([slug]) =>
      col.slugs.includes(slug) || (idx === lastIdx && !known.has(slug))
    ),
  })).filter(c => c.items.length > 0)
}
