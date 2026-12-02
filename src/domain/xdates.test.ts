import { inQuoteWindow, needsQuote, quoteWindow } from './xdates'

const home = { kind: 'Household' as const }
const biz = { kind: 'Business' as const }

describe('quote window', () => {
  it('is 45 days personal, 90 commercial', () => {
    expect(quoteWindow(home)).toBe(45)
    expect(quoteWindow(biz)).toBe(90)
  })
  it('includes today and the last window day, not passed dates', () => {
    expect(inQuoteWindow({ xDateOffset: 0 }, home)).toBe(true)
    expect(inQuoteWindow({ xDateOffset: 45 }, home)).toBe(true)
    expect(inQuoteWindow({ xDateOffset: 46 }, home)).toBe(false)
    expect(inQuoteWindow({ xDateOffset: 90 }, biz)).toBe(true)
    expect(inQuoteWindow({ xDateOffset: -1 }, biz)).toBe(false)
  })
  it('needs a quote unless Closed or a live Opportunity exists', () => {
    const x = { xDateOffset: 10, interestLevel: 'Low' as const }
    expect(needsQuote(x, home)).toBe(true)
    expect(needsQuote({ ...x, interestLevel: 'Closed' }, home)).toBe(false)
    expect(needsQuote(x, home, { stage: 'Quoting' })).toBe(false)
    expect(needsQuote(x, home, { stage: 'Lost' })).toBe(true)
  })
})
