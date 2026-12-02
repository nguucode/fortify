/** US-RPT-002: date presets as inclusive day-offset ranges from today, plus the previous period of equal length. */
export type Preset = 'mtd' | 'last-month' | 'qtd' | 'ytd' | '12m' | 'custom'
export const PRESETS: [Preset, string][] = [['mtd', 'This month'], ['last-month', 'Last month'], ['qtd', 'This quarter'], ['ytd', 'Year to date'], ['12m', 'Last 12 months'], ['custom', 'Custom']]

const dayDiff = (a: Date, b: Date) => Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 86_400_000)

export function rangeFor(preset: Preset, today: Date, custom?: { from: string; to: string }): { from: number; to: number } {
  const y = today.getFullYear()
  const m = today.getMonth()
  const off = (d: Date) => dayDiff(d, today)
  switch (preset) {
    case 'mtd':
      return { from: off(new Date(y, m, 1)), to: 0 }
    case 'last-month':
      return { from: off(new Date(y, m - 1, 1)), to: off(new Date(y, m, 0)) }
    case 'qtd':
      return { from: off(new Date(y, m - (m % 3), 1)), to: 0 }
    case 'ytd':
      return { from: off(new Date(y, 0, 1)), to: 0 }
    case 'custom':
      if (custom?.from && custom.to) return { from: off(new Date(`${custom.from}T00:00`)), to: off(new Date(`${custom.to}T00:00`)) }
      return { from: -364, to: 0 }
    default:
      return { from: -364, to: 0 }
  }
}
/**
 * The comparison period. To-date presets compare with the same days of the prior period (Dec 1–2 vs Nov 1–2),
 * clamped to that period's last day; Last month compares with the whole month before; anything else with the
 * equal-length span that ends the day before.
 */
export function previous(r: { from: number; to: number }, preset?: Preset, today?: Date): { from: number; to: number } {
  const back = preset === 'mtd' || preset === 'last-month' ? 1 : preset === 'qtd' ? 3 : preset === 'ytd' ? 12 : 0
  if (!back || !today) return { from: r.from - (r.to - r.from + 1), to: r.from - 1 }
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + r.from)
  const pStart = new Date(start.getFullYear(), start.getMonth() - back, 1)
  const pLast = new Date(start.getFullYear(), start.getMonth(), 0) // the day before this period starts
  const off = (d: Date) => dayDiff(d, today)
  if (preset === 'last-month') return { from: off(pStart), to: off(pLast) }
  const pEnd = new Date(pStart.getFullYear(), pStart.getMonth(), pStart.getDate() + (r.to - r.from))
  return { from: off(pStart), to: Math.min(off(pEnd), off(pLast)) }
}
