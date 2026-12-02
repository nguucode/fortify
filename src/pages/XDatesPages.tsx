import { useMemo, useState, type ReactNode } from 'react'
import { bulkSummary } from '@/app/bulk'
import { useToast } from '@/components/ui/toast'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { CalendarClock, Plus } from 'lucide-react'
import { useApp } from '@/app/store'
import { dateOf, offsetOfDate, usd, useLookups, useMutate } from '@/app/hooks'
import { canEditOpportunity, visibleAccounts } from '@/domain/access'
import type { Account, InterestLevel, Line, XDate } from '@/domain/types'
import { Confirm, DataTable, Field, Gate, inputCls, KeyValue, PageTitle, Sheet, SheetCancel, ViewTabs, useView, type Column, type FilterDef } from '@/components/patterns'
import { Button, Callout, cx, Due, SubHeading, Tip, Select } from '@/components/ui/primitives'
import { dueTone } from '@/domain/urgency'
import { INTEREST_TONE, StageCell, StatusCell, TONE_TEXT } from '@/components/ui/status'
import { EmptyState } from '@/components/ui/states'

const PL: Line[] = ['Auto', 'Home', 'Umbrella', 'Renters', 'Condo', 'Flood', 'Boat']
const CL: Line[] = ['BOP', 'GL', 'WC', 'Commercial auto']
const VIEWS = ['Next 90 days', 'Passed', 'All']
export const quoteWindow = (a: Pick<Account, 'kind'>) => (a.kind === 'Business' ? 90 : 45)
const isoOf = (off: number) => {
  const d = new Date()
  d.setDate(d.getDate() + off)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const fromIso = (v: string) => offsetOfDate(new Date(`${v}T12:00:00`))

/** US-XDT-001 */
export function XDatesPage() {
  const { data, user } = useApp()
  const { account, userName } = useLookups()
  const [params, setParams] = useSearchParams()
  const view = useView(VIEWS)
  const [adding, setAdding] = useState(false)
  const listMutate = useMutate()
  const listToast = useToast()
  const scoped = new Map(visibleAccounts(user, data.accounts).filter((a) => a.lifecycle === 'active').map((a) => [a.id, a]))
  const all = data.xDates.filter((x) => scoped.has(x.accountId))
  const inView: Record<string, (x: XDate) => boolean> = { 'Next 90 days': (x) => x.xDateOffset >= 0 && x.xDateOffset <= 90 && x.interestLevel !== 'Closed', Passed: (x) => x.xDateOffset < 0, All: () => true }
  const lineF = params.get('line')
  const interestF = params.get('interest')
  const rows = all
    .filter(inView[view])
    .filter((x) => (!lineF || x.line === lineF) && (!interestF || x.interestLevel === interestF))
    .sort((a, b) => a.xDateOffset - b.xDateOffset)
  const filters: FilterDef[] = [
    { k: 'line', label: 'Line', opts: [...PL, ...CL].map((l) => [l, l]) },
    { k: 'interest', label: 'Interest', opts: (['High', 'Medium', 'Low', 'Closed'] as const).map((l) => [l, l]) },
  ]
  const opp = (x: XDate) => (x.opportunityId ? data.opportunities.find((o) => o.id === x.opportunityId) : undefined)
  const due = (x: XDate) => { const a = scoped.get(x.accountId)!; return x.xDateOffset >= 0 && x.xDateOffset <= quoteWindow(a) && x.interestLevel !== 'Closed' && (!opp(x) || opp(x)!.stage === 'Lost') }
  const dueCount = all.filter(due).length
  const openId = params.get('xdate')
  const open = openId ? data.xDates.find((x) => x.id === openId) : undefined
  const setOpen = (id: string | null) => { const n = new URLSearchParams(params); if (id) n.set('xdate', id); else n.delete('xdate'); setParams(n, { replace: true }) }
  const cols: Column<XDate>[] = [
    { key: 'account', label: 'Account', sort: (a, b) => (account(a.accountId)?.name ?? '').localeCompare(account(b.accountId)?.name ?? ''), render: (x) => <button onClick={() => setOpen(x.id)} className="truncate text-left font-medium text-strong hover:text-link hover:underline">{account(x.accountId)?.name}</button>, csv: (x) => account(x.accountId)?.name ?? '' },
    { key: 'line', label: 'Line', width: 130, render: (x) => x.line },
    { key: 'carrier', label: 'Current carrier', width: 190, render: (x) => x.currentCarrier },
    { key: 'premium', label: 'Premium', width: 110, align: 'right', render: (x) => (x.premium ? usd(x.premium) : '—'), csv: (x) => x.premium ?? '' },
    { key: 'xdate', label: 'X-date', width: 110, sort: (a, b) => a.xDateOffset - b.xDateOffset, render: (x) => dateOf(x.xDateOffset) },
    {
      key: 'days',
      label: 'Days out',
      width: 100,
      align: 'right',
      mobile: true,
      render: (x) => (due(x) ? <Tip label={`Inside the ${quoteWindow(scoped.get(x.accountId)!)}-day quote window, no Opportunity yet`}><span tabIndex={0}><Due tone={dueTone(x.xDateOffset, quoteWindow(scoped.get(x.accountId)!))}>{x.xDateOffset}</Due></span></Tip> : x.xDateOffset < 0 ? <span className="text-muted">passed</span> : x.xDateOffset),
      csv: (x) => x.xDateOffset,
    },
    { key: 'status', label: 'Interest', width: 100, render: (x) => <StatusCell status={x.interestLevel} tone={INTEREST_TONE[x.interestLevel]} />, csv: (x) => x.interestLevel },
    { key: 'producer', label: 'Producer', width: 150, render: (x) => userName(scoped.get(x.accountId)!.producerId) },
    { key: 'opp', label: 'Opportunity', width: 140, render: (x) => { const o = opp(x); return o ? <Link to={`/pipeline/${o.id}`} className="text-link hover:underline"><StageCell stage={o.stage} /></Link> : <span className="text-muted">—</span> }, csv: (x) => opp(x)?.stage ?? '' },
  ]
  const counts = Object.fromEntries(VIEWS.map((v) => [v, all.filter(inView[v]).length]))
  return (
    <div className="px-8 pt-6 pb-10 max-sm:px-4">
      <PageTitle title="X-dates" />
      {dueCount > 0 && <Callout tone="warning" className="mt-4">{dueCount} X-date{dueCount === 1 ? ' is' : 's are'} inside the quote window with no Opportunity.</Callout>}
      <ViewTabs views={VIEWS} counts={counts} />
      <DataTable className="mt-4" pageSize={50} search={{ label: 'Search X-dates', placeholder: 'Search Account, carrier, or line', match: (x, q) => (account(x.accountId)?.name ?? '').toLowerCase().includes(q) || x.currentCarrier.toLowerCase().includes(q) || x.line.toLowerCase().includes(q) }} filters={filters} actions={user.role !== 'admin' && <Button variant="primary" onClick={() => setAdding(true)}><Plus aria-hidden className="size-4" strokeWidth={1.75} /> Add X-date</Button>} meta={<>Showing {rows.length} X-dates</>} bulkMax={{ n: 50, message: "Select up to 50 at a time" }} bulkActions={view === 'Passed' && user.role !== 'admin' ? [{ label: 'Roll forward', run: async (ids) => { const r = await listMutate((s) => s.bulk(ids, (id) => { s.rollForwardXDate(id, user.id) })); listToast(r.skipped.length ? bulkSummary(r, 'rolled forward') : `${r.updated} X-dates rolled forward`, 'success') } }] : undefined} rows={rows} columns={cols} minWidth={1200} listId="xdates" exportName="x-dates" onRowClick={(x) => setOpen(x.id)} empty={<EmptyState icon={CalendarClock} title="No X-dates in this view" body="Add one when a client mentions coverage they buy elsewhere." />} />
      {open && <XDateDrawer xdate={open} onClose={() => setOpen(null)} />}
      {adding && <XDateDrawer onClose={() => setAdding(false)} />}
    </div>
  )
}

/** US-XDT-002: view (with source, follow-up, opportunity), add, and edit. */
export function XDateDrawer({ xdate, accountId: lockedAccount, onClose }: { xdate?: XDate; accountId?: string; onClose: () => void }) {
  const navigate = useNavigate()
  const { data, user } = useApp()
  const { account: getAccount, carrierName } = useLookups()
  const mutate = useMutate()
  const toast = useToast()
  const [editing, setEditing] = useState(!xdate)
  const [quoting, setQuoting] = useState(false)
  const [q, setQ] = useState('')
  const [accountId, setAccountId] = useState(xdate?.accountId ?? lockedAccount ?? '')
  const account = accountId ? getAccount(accountId) : undefined
  const [line, setLine] = useState<Line>(xdate?.line ?? 'Home')
  const [carrier, setCarrier] = useState(xdate?.currentCarrier ?? '')
  const [agency, setAgency] = useState(xdate?.currentAgency ?? '')
  const [policyNo, setPolicyNo] = useState(xdate?.policyNumber ?? '')
  const [date, setDate] = useState(xdate ? isoOf(xdate.xDateOffset) : '')
  const [term, setTerm] = useState<6 | 12>(xdate?.termMonths ?? 12)
  const [premium, setPremium] = useState(xdate?.premium ? String(xdate.premium) : '')
  const [interest, setInterest] = useState<InterestLevel>(xdate?.interestLevel ?? 'Medium')
  const [notes, setNotes] = useState(xdate?.notes ?? '')
  const [rollAsk, setRollAsk] = useState(false)
  const matches = useMemo(() => (q.trim().length < 2 ? [] : visibleAccounts(user, data.accounts).filter((a) => a.lifecycle === 'active' && a.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6)), [q, user, data.accounts])
  const dup = account && data.policies.find((p) => p.accountId === account.id && p.line === line && data.terms.some((t) => t.policyId === p.id && (t.status === 'Active' || t.status === 'Bound')))
  const dupTerm = dup ? data.terms.filter((t) => t.policyId === dup.id && (t.status === 'Active' || t.status === 'Bound')).sort((a, b) => b.expirationOffset - a.expirationOffset)[0] : undefined
  const opp = xdate?.opportunityId ? data.opportunities.find((o) => o.id === xdate.opportunityId) : undefined
  const task = xdate?.followUpTaskId ? data.tasks.find((t) => t.id === xdate.followUpTaskId) : undefined
  const save = async (offset?: number) => {
    if (!accountId || !carrier.trim() || !date) throw new Error('Account, line, current carrier, and X-date are required.')
    const off = offset ?? fromIso(date)
    await mutate((s) => s.saveXDate(xdate?.id ?? null, { accountId, line, currentCarrier: carrier.trim(), currentAgency: agency || null, policyNumber: policyNo || null, xDateOffset: off, termMonths: term, premium: Number(premium) || null, interestLevel: interest, notes: notes || null }, user.id), 'X-date saved')
    onClose()
  }
  const trySave = async () => {
    if (date && fromIso(date) < -30) return setRollAsk(true)
    await save()
  }
  const sourceLabel = xdate?.source?.kind === 'lead' ? `Lead ${xdate.source.id}` : xdate?.source?.kind === 'lost-opportunity' ? 'Lost opportunity' : xdate?.source?.kind === 'cancellation' ? 'Cancellation request' : 'Manual'
  const canQuote = account ? canEditOpportunity(user, account, account.status === 'Client' ? 'Cross-sell' : 'New business') && (user.role !== 'account-manager' || account.status === 'Client') : false
  const quoteReason = user.role === 'admin' ? 'Admins have read-only access to Opportunities' : 'Account Managers can create Cross-sell Opportunities only'
  if (!editing && xdate) {
    const win = account ? quoteWindow(account) : 45
    const inWindow = xdate.xDateOffset >= 0 && xdate.xDateOffset <= win && xdate.interestLevel !== 'Closed' && (!opp || opp.stage === 'Lost')
    const tone = dueTone(xdate.xDateOffset, win)
    const missing = [!xdate.currentAgency && 'current agency', !xdate.policyNumber && 'policy number', !xdate.premium && 'premium', !xdate.notes && 'notes'].filter(Boolean) as string[]
    const stat = (label: string, value: ReactNode, sub: ReactNode, valueTone = 'text-strong') => (
      <div className="min-w-0 rounded-md bg-recessed p-3">
        <p className="text-sm text-label">{label}</p>
        <p className={cx('tabular truncate text-metric font-semibold', valueTone)}>{value}</p>
        {sub && <p className="truncate text-sm text-label">{sub}</p>}
      </div>
    )
    return (
      <Sheet open onOpenChange={(v) => !v && onClose()} title={`${xdate.line} · ${xdate.currentCarrier}`} description={<Link to={`/accounts/${xdate.accountId}?tab=sales`} className="text-link hover:underline">{account?.name}</Link>} footer={<><SheetCancel>Close</SheetCancel>{user.role !== 'admin' && <Button onClick={() => setEditing(true)}>Edit</Button>}{user.role !== 'admin' && xdate.xDateOffset < 0 && (!opp || ['Won', 'Lost'].includes(opp.stage)) && (xdate.interestLevel === 'Closed' ? <Tip label="Change the interest level from Closed first."><span tabIndex={0}><Button disabled>Roll forward</Button></span></Tip> : <Button onClick={() => mutate((s) => s.rollForwardXDate(xdate.id, user.id)).then((d) => toast(`Rolled forward to ${d}`, 'success'))}>Roll forward</Button>)}{opp && opp.stage !== 'Lost' ? <Button variant="primary" onClick={() => navigate(`/pipeline/${opp.id}`)}>Open Opportunity</Button> : <Gate allowed={canQuote} reason={quoteReason}><Button variant="primary" onClick={() => setQuoting(true)}>Start quote</Button></Gate>}</>}>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-3">
              {stat('X-date', xdate.xDateOffset < 0 ? 'Passed' : xdate.xDateOffset === 0 ? 'Today' : `${xdate.xDateOffset} days`, <Due tone={tone} icon={false}>{dateOf(xdate.xDateOffset)}</Due>, tone === 'overdue' ? 'text-danger-text' : tone === 'soon' ? 'text-warning-text' : 'text-strong')}
              {stat('Premium', xdate.premium ? usd(xdate.premium) : '—', `${xdate.termMonths ?? 12}-month term`, xdate.premium ? 'text-strong' : 'text-muted')}
              {stat('Interest', xdate.interestLevel, xdate.interestLevel === 'Closed' ? 'Not pursuing' : null, INTEREST_TONE[xdate.interestLevel] === 'neutral' ? 'text-strong' : TONE_TEXT[INTEREST_TONE[xdate.interestLevel]])}
            </div>
            {inWindow && <Callout tone="warning">Inside the {win}-day quote window with no Opportunity yet.</Callout>}
          </div>
          <section className="flex flex-col gap-2">
            <SubHeading>Current coverage</SubHeading>
            <KeyValue
              items={[
                ['Carrier', xdate.currentCarrier],
                ...(xdate.currentAgency ? [['Agency', xdate.currentAgency] as [string, ReactNode]] : []),
                ...(xdate.policyNumber ? [['Policy number', <span key="p" className="tabular">{xdate.policyNumber}</span>] as [string, ReactNode]] : []),
              ]}
            />
          </section>
          <section className="flex flex-col gap-2">
            <SubHeading>Tracking</SubHeading>
            <KeyValue
              items={[
                ['Source', xdate.source?.kind === 'lost-opportunity' && xdate.source.id ? <Link key="s" to={`/pipeline/${xdate.source.id}`} className="text-link hover:underline">{sourceLabel}</Link> : sourceLabel],
                ['Opportunity', opp ? <Link key="o" to={`/pipeline/${opp.id}`} className="text-link hover:underline"><StageCell stage={opp.stage} /></Link> : <span key="o" className="text-muted">None yet</span>],
                ['Follow-up', task ? <span key="f">{task.title} · {task.status === 'Open' ? <Due tone={dueTone(task.dueOffset)}>due {dateOf(task.dueOffset)}</Due> : task.status === 'Canceled' ? <span className="text-muted">canceled</span> : <span className="text-muted">done</span>}</span> : <span key="f" className="text-muted">No follow-up task</span>],
              ]}
            />
          </section>
          {xdate.notes && (
            <section className="flex flex-col gap-2">
              <SubHeading>Notes</SubHeading>
              <p className="whitespace-pre-line text-base text-ink [overflow-wrap:anywhere]">{xdate.notes}</p>
            </section>
          )}
          {missing.length > 0 && (
            <p className="text-sm text-muted">
              Not recorded: {missing.join(', ')}.{' '}
              {user.role !== 'admin' && <button type="button" onClick={() => setEditing(true)} className="text-link hover:underline">Add details</button>}
            </p>
          )}
        </div>
        {quoting && <StartQuoteDialog xdate={xdate} onClose={() => setQuoting(false)} />}
      </Sheet>
    )
  }
  return (
    <Sheet open onOpenChange={(v) => !v && onClose()} title={xdate ? 'Edit X-date' : 'Add X-date'} footer={<><SheetCancel /><Button variant="primary" onClick={() => trySave().catch(() => {})}>Save X-date</Button></>}>
      <div className="flex flex-col gap-4">
        {lockedAccount || xdate ? (
          <Field label="Account"><p className="rounded-md bg-recessed px-2.5 py-2 text-base">{account?.name}</p></Field>
        ) : account ? (
          <Field label="Account"><span className="flex justify-between rounded-md bg-recessed px-2.5 py-2 text-base">{account.name}<button onClick={() => setAccountId('')} className="text-sm text-link hover:underline">Change</button></span></Field>
        ) : (
          <Field label="Account">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Accounts" className={inputCls} />
            {matches.map((a) => <button key={a.id} type="button" onClick={() => { setAccountId(a.id); setLine(a.kind === 'Business' ? 'BOP' : 'Home'); setQ('') }} className="block w-full rounded-md px-2.5 py-1.5 text-left text-base hover:bg-recessed">{a.name}</button>)}
          </Field>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Field label="Line"><Select className="w-full" value={line} onChange={(e) => setLine(e.target.value as Line)}>{(account?.kind === 'Business' ? CL : PL).map((l) => <option key={l}>{l}</option>)}</Select></Field>
          <Field label="Current carrier"><input className={inputCls} value={carrier} onChange={(e) => setCarrier(e.target.value)} /></Field>
          <Field label="Current agency"><input className={inputCls} value={agency} onChange={(e) => setAgency(e.target.value)} /></Field>
          <Field label="Policy number"><input className={inputCls} value={policyNo} onChange={(e) => setPolicyNo(e.target.value)} /></Field>
          <Field label="X-date"><input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
          <Field label="Term length"><Select className="w-full" value={term} onChange={(e) => setTerm(Number(e.target.value) as 6 | 12)}><option value={12}>12 months</option><option value={6}>6 months</option></Select></Field>
          <Field label="Premium"><input inputMode="numeric" className={cx(inputCls, 'tabular')} value={premium} onChange={(e) => setPremium(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Interest"><Select className="w-full" value={interest} onChange={(e) => setInterest(e.target.value as InterestLevel)}>{(['High', 'Medium', 'Low', 'Closed'] as const).map((l) => <option key={l}>{l}</option>)}</Select></Field>
        </div>
        {dup && <Callout tone="warning">{account?.name} already has {line} with the agency ({carrierName(dup.carrierId)}, renews {dupTerm ? dateOf(dupTerm.expirationOffset) : '—'}). Record an X-date only for coverage written elsewhere.</Callout>}
        {interest === 'Closed' && task?.status === 'Open' && <p className="text-sm text-label">Saving as Closed cancels the open follow-up task.</p>}
        <Field label="Notes"><textarea className={cx(inputCls, 'h-20 py-2')} value={notes} onChange={(e) => setNotes(e.target.value)} /></Field>
      </div>
      <Confirm
        open={rollAsk}
        onOpenChange={setRollAsk}
        title="This date has passed"
        body={`Roll it forward to ${date ? dateOf(fromIso(date) + Math.ceil(-fromIso(date) / (term * 30.4)) * Math.round(term * 30.4)) : ''}?`}
        confirmLabel="Roll forward"
        onConfirm={() => save(fromIso(date) + Math.ceil(-fromIso(date) / (term * 30.4)) * Math.round(term * 30.4))}
      >
        <button type="button" onClick={() => { setRollAsk(false); save().catch(() => {}) }} className="text-left text-sm text-link hover:underline">Save as entered</button>
      </Confirm>
    </Sheet>
  )
}

/** US-XDT-005: bundle open X-dates on the same Account within 60 days of this one. */
export function StartQuoteDialog({ xdate, onClose }: { xdate: XDate; onClose: () => void }) {
  const { data, user } = useApp()
  const { account } = useLookups()
  const mutate = useMutate()
  const navigate = useNavigate()
  const a = account(xdate.accountId)!
  const others = data.xDates.filter((x) => x.id !== xdate.id && x.accountId === a.id && x.interestLevel !== 'Closed' && !x.opportunityId && Math.abs(x.xDateOffset - xdate.xDateOffset) <= 60)
  const [picked, setPicked] = useState<string[]>([xdate.id, ...others.map((x) => x.id)])
  const chosen = data.xDates.filter((x) => picked.includes(x.id))
  return (
    <Confirm
      open
      onOpenChange={(o) => !o && onClose()}
      title="Start quote"
      body={`${a.status === 'Client' ? 'Cross-sell' : 'New business'} for ${a.name}. Target effective ${dateOf(Math.min(...chosen.map((x) => x.xDateOffset)))} · estimated ${usd(chosen.reduce((n, x) => n + (x.premium ?? 0), 0))}.`}
      confirmLabel="Start quote"
      onConfirm={async () => {
        const id = await mutate((s) => s.startQuoteFromXDates(picked, user.id), 'Opportunity created')
        onClose()
        navigate(`/pipeline/${id}`)
      }}
    >
      {[xdate, ...others].map((x) => (
        <label key={x.id} className="flex items-center gap-2 text-base">
          <input type="checkbox" disabled={x.id === xdate.id} checked={picked.includes(x.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, x.id] : picked.filter((p) => p !== x.id))} className="size-4 accent-primary" />
          {x.line} · {x.currentCarrier} · {dateOf(x.xDateOffset)}
        </label>
      ))}
    </Confirm>
  )
}
