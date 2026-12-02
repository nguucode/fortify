import type { Account, Opportunity, XDate } from './types'

/** Days before an X-date that quoting starts: 45 personal, 90 commercial (spec/ia/rules.md). */
export const quoteWindow = (a: Pick<Account, 'kind'>) => (a.kind === 'Business' ? 90 : 45)

/** The X-date is today or ahead, and no further out than the Account's quote window. */
export const inQuoteWindow = (x: Pick<XDate, 'xDateOffset'>, a: Pick<Account, 'kind'>) => x.xDateOffset >= 0 && x.xDateOffset <= quoteWindow(a)

/** Inside the window, still of interest, and no live Opportunity: a Lost one means quote again. */
export const needsQuote = (x: Pick<XDate, 'xDateOffset' | 'interestLevel'>, a: Pick<Account, 'kind'>, opp?: Pick<Opportunity, 'stage'>) =>
  inQuoteWindow(x, a) && x.interestLevel !== 'Closed' && (!opp || opp.stage === 'Lost')
