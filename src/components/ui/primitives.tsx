import * as Menu from '@radix-ui/react-dropdown-menu'
import * as RTooltip from '@radix-ui/react-tooltip'
import { Building2, Check, ChevronDown, Clock, Search, X, type LucideIcon } from 'lucide-react'
import { Children, Fragment, forwardRef, isValidElement, type ButtonHTMLAttributes, type ChangeEvent, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { changeTone, type DueTone } from '@/domain/urgency'

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
export { cx }

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }>(
  function Button({ variant = 'secondary', className, ...p }, ref) {
    return (
      <button
        ref={ref}
        {...p}
        className={cx(
          'inline-flex shrink-0 items-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 h-9 px-3 text-base',
          variant === 'primary' && 'solid [--solid:var(--color-primary)]',
          // Pressed toggles (aria-pressed) and triggers whose menu/popover is open (Radix data-state=open) read as recessed with strong text.
          variant === 'secondary' && 'bg-field text-link shadow-control hover:bg-field-hover aria-pressed:bg-field-hover aria-pressed:text-strong data-[state=open]:bg-field-hover data-[state=open]:text-strong',
          variant === 'ghost' && 'text-label hover:bg-recessed hover:text-strong data-[state=open]:bg-recessed data-[state=open]:text-strong',
          variant === 'danger' && 'solid [--solid:var(--color-danger-solid)]',
          className,
        )}
      />
    )
  },
)

export function Tip({ label, children, side = 'top' }: { label: ReactNode; children: ReactNode; side?: 'top' | 'right' | 'bottom' }) {
  return (
    <RTooltip.Root delayDuration={150}>
      <RTooltip.Trigger asChild>{children}</RTooltip.Trigger>
      <RTooltip.Portal>
        <RTooltip.Content side={side} sideOffset={6} className="z-50 max-w-80 rounded-md bg-strong px-2 py-1 text-sm text-surface">
          {label}
        </RTooltip.Content>
      </RTooltip.Portal>
    </RTooltip.Root>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded-sm bg-fill px-1.5 py-0.5 font-sans text-xs text-label">{children}</kbd>
}

const badgeCls = 'inline-flex h-5 shrink-0 items-center gap-1 rounded-full bg-fill px-1.5 text-xs font-medium whitespace-nowrap text-label'

/** Count pill: counts only (DESIGN.md › Chips). `alert` is the red unread/notification count; plain counts stay neutral. */
export function CountPill({ n, max, alert, active, className }: { n: number | null; /** Cap the display ("99+"). */ max?: number; /** Inside the active tab: selection tint, link text. */ active?: boolean; /** Unread or notification count: red fill, white text. */ alert?: boolean; className?: string }) {
  const text = n === null ? '—' : max != null && n > max ? `${max}+` : n.toLocaleString('en-US')
  return <span className={cx('tabular inline-flex h-5 shrink-0 items-center rounded-full px-1.5 text-xs font-medium whitespace-nowrap', alert ? 'bg-danger-solid text-white' : active ? 'bg-selection text-link' : 'bg-fill text-label', className)}>{text}</span>
}

/** The 2px Action Blue progress line: refetch under a table header, sync, palette search. Solid, no pulse. */
export function ProgressLine({ className }: { className?: string }) {
  return <span aria-hidden className={cx('block h-0.5 bg-primary', className)} />
}

/** A premium change as a signed percent, coloured by `changeTone` (rules.md: +10% is a risk, −5% is good news). */
export function RateChange({ pct, className }: { pct: number | null | undefined; className?: string }) {
  if (pct == null) return <span className={cx('text-muted', className)}>—</span>
  const tone = changeTone(pct)
  return <span className={cx('tabular whitespace-nowrap', tone === 'up' && 'font-medium text-danger-text', tone === 'down' && 'font-medium text-success-text', className)}>{pct > 0 ? '+' : pct < 0 ? '−' : ''}{Math.abs(pct * 100).toFixed(1)}%</span>
}

/** Sub-section heading inside a panel, sheet or record (14/600 strong, the Table Header step). */
export function SubHeading({ children, className, as: Tag = 'h3' }: { children: ReactNode; className?: string; as?: 'h2' | 'h3' | 'h4' }) {
  return <Tag className={cx('text-base font-semibold text-strong', className)}>{children}</Tag>
}

/** Neutral badge for plan-like labels and codes (Sample data, Primary, Read only, AI). Never a status. */
export function Badge({ children, icon: Icon, className, title }: { children: ReactNode; icon?: LucideIcon; className?: string; title?: string }) {
  return (
    <span title={title} className={cx(badgeCls, className)}>
      {Icon && <Icon aria-hidden className="size-3" />}
      {children}
    </span>
  )
}

/** Avatar: the person's photo, else initials on a light tint whose hue is hashed from the name (stable per person). sm 24px for list rows, md 28px for the top bar, lg 32px for two-line rows and record headers, xl 48px for the photo picker. `square` marks an organisation (Business): a building icon instead of initials. */
export function Avatar({ name, photo, size = 'sm', className, labelled, square }: { name: string; photo?: string; size?: 'sm' | 'md' | 'lg' | 'xl'; square?: boolean; className?: string; /** Announce the name: set when no visible name sits beside the avatar. */ labelled?: boolean }) {
  const initials = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  const hue = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 360
  return (
    <span
      {...(labelled ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true })}
      title={name}
      style={photo ? undefined : { '--avatar-h': hue } as CSSProperties}
      className={cx('grid shrink-0 place-items-center overflow-hidden text-xs font-medium', photo ? 'bg-fill' : 'avatar-tint', square ? 'rounded-md' : 'rounded-full', size === 'sm' ? 'size-6' : size === 'md' ? 'size-7' : size === 'lg' ? 'size-8 text-sm' : 'size-12 text-base', className)}
    >
      {photo ? <img src={photo} alt="" className="size-full object-cover" /> : square ? <Building2 className="size-[55%]" strokeWidth={1.75} /> : initials}
    </span>
  )
}

/** Pill track and item: the one tab style, shared by Segmented, TabBar, ViewTabs and the Inbox channel tabs. */
export const pillTrack = 'scroll-fade-x flex w-fit max-w-full shrink-0 gap-0.5 overflow-x-auto rounded-md bg-recessed p-0.5'
export const pillItem = (active: boolean) => cx('flex h-8 shrink-0 items-center gap-1.5 rounded-sm px-2.5 text-sm whitespace-nowrap transition-colors duration-150 focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50', active ? 'bg-surface font-medium text-strong shadow-ring' : 'text-label hover:text-strong')

/** Segmented control. `fill` stretches the track to its container and splits it evenly: use it when the pill nearly fills the box anyway (popovers, narrow panels). */
export function Segmented<V extends string>({ options, value, onChange, label, className, fill }: { options: { value: V; label: ReactNode; disabled?: boolean; title?: string }[]; value: V; onChange: (v: V) => void; label: string; className?: string; fill?: boolean }) {
  // Radiogroup keyboard model: one tab stop on the checked item, arrow keys move and select.
  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const enabled = options.filter((o) => !o.disabled)
    const next = enabled[(enabled.findIndex((o) => o.value === value) + step + enabled.length) % enabled.length]
    if (!next) return
    onChange(next.value)
    ;(e.currentTarget.querySelector(`[data-value="${CSS.escape(next.value)}"]`) as HTMLElement | null)?.focus()
  }
  const focusable = options.some((o) => o.value === value && !o.disabled) ? value : options.find((o) => !o.disabled)?.value
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={move} className={cx(fill ? pillTrack.replace('w-fit', 'w-full') : pillTrack, className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          data-value={o.value}
          aria-checked={value === o.value}
          tabIndex={o.value === focusable ? 0 : -1}
          disabled={o.disabled}
          title={o.title}
          onClick={() => onChange(o.value)}
          className={cx(pillItem(value === o.value), fill && 'flex-1 justify-center')}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const controlBase = 'rounded-md bg-field text-ink shadow-control outline-none focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50'
/** Form control classes: one size (36px) so controls and buttons line up on a shared row. */
export const controlCls = () => cx(controlBase, 'h-9 px-2.5 text-base')

/** The one menu surface: dropdown menus, Select lists and the TopBar menus all share it. */
export const menuContent = 'z-50 min-w-56 rounded-md bg-surface p-1 text-base shadow-pop'
export const menuItem = 'flex h-8 cursor-default items-center gap-2 rounded-sm px-2 outline-none data-[highlighted]:bg-recessed'

type SelectOption = { value: string; label: ReactNode; text: string; disabled?: boolean; title?: string; group?: string }
const textOf = (n: ReactNode): string => Children.toArray(n).map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : '')).join('')
function readOptions(children: ReactNode, group?: string, out: SelectOption[] = []): SelectOption[] {
  Children.forEach(children, (c) => {
    if (!isValidElement(c)) return
    const p = c.props as { value?: string | number; children?: ReactNode; disabled?: boolean; title?: string; label?: string }
    if (c.type === 'option') out.push({ value: String(p.value ?? textOf(p.children)), label: p.children, text: textOf(p.children), disabled: p.disabled, title: p.title, group })
    else if (c.type === 'optgroup') readOptions(p.children, p.label, out)
    else if (c.type === Fragment) readOptions(p.children, group, out)
  })
  return out
}

type SelectProps = {
  value?: string | number
  onChange?: (e: ChangeEvent<HTMLSelectElement>) => void
  children?: ReactNode
  disabled?: boolean
  className?: string
  title?: string
  'aria-label'?: string
}
/**
 * Drop-in for a native <select> (same <option>/<optgroup> children, same onChange(e.target.value)), drawn with the
 * shared menu surface instead of the OS popup. An empty-value option ending in "…" is a placeholder: shown on the
 * trigger, left out of the list.
 */
export function Select({ value, onChange, children, disabled, className, title, 'aria-label': ariaLabel }: SelectProps) {
  const opts = readOptions(children)
  const cur = opts.find((o) => o.value === String(value ?? '')) ?? opts[0]
  const listed = opts.filter((o) => !(o.value === '' && o.text.endsWith('…')))
  const placeholder = cur && !listed.includes(cur)
  const pick = (v: string) => onChange?.({ target: { value: v }, currentTarget: { value: v } } as ChangeEvent<HTMLSelectElement>)
  // WCAG 2.5.3: the accessible name must contain the visible value, so a voice user can say what they see.
  return (
    <Menu.Root>
      <Menu.Trigger disabled={disabled} title={title} aria-label={ariaLabel && cur ? `${ariaLabel}, ${cur.text}` : ariaLabel} className={cx(controlCls(), 'inline-flex min-w-0 items-center gap-2 pr-2 text-left', className)}>
        {/* Every label stacked in one cell: the trigger is as wide as its widest option, like a native select. */}
        <span className="grid min-w-0 flex-1">
          {opts.map((o) => (
            <span key={o.value} aria-hidden={o !== cur || undefined} className={cx('col-start-1 row-start-1 truncate', o !== cur && 'invisible', o === cur && placeholder && 'text-muted')}>{o.label}</span>
          ))}
        </span>
        <ChevronDown aria-hidden className="size-4 shrink-0 text-muted" strokeWidth={1.75} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="start" sideOffset={4} className={cx(menuContent, 'overflow-y-auto')} style={{ minWidth: 'var(--radix-dropdown-menu-trigger-width)', maxHeight: 'min(20rem, var(--radix-dropdown-menu-content-available-height))' }}>
          <Menu.RadioGroup value={cur?.value} onValueChange={pick}>
            {listed.map((o, i) => (
              <Fragment key={o.value}>
                {o.group && o.group !== listed[i - 1]?.group && <Menu.Label className="px-2 pt-2 pb-1 text-sm font-medium text-muted">{o.group}</Menu.Label>}
                <Menu.RadioItem value={o.value} disabled={o.disabled} title={o.title} textValue={o.text} className={cx(menuItem, 'whitespace-nowrap data-[disabled]:text-muted')}>
                  {/* Action pickers (placeholder trigger) never hold a value, so they get no check column. */}
                  {!placeholder && <Check aria-hidden className={cx('size-4 shrink-0', o === cur ? 'text-primary' : 'invisible')} strokeWidth={1.75} />}
                  {o.label}
                </Menu.RadioItem>
              </Fragment>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

/** Search input with a leading icon (36px). */
export function SearchField({ value, onChange, placeholder, label, className, autoFocus }: { value: string; onChange: (v: string) => void; placeholder: string; label: string; className?: string; autoFocus?: boolean }) {
  return (
    <label className={cx('relative w-80 max-sm:w-full', className)}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted" strokeWidth={1.75} />
      <input type="search" value={value} autoFocus={autoFocus} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cx(controlCls(), 'w-full pr-3 pl-8')} />
    </label>
  )
}

/** Applied filter chip (28px, white, ring) per DESIGN.md › Chips. */
export function FilterChip({ label, onRemove }: { label: ReactNode; onRemove: () => void }) {
  return (
    <span className="inline-flex h-7 items-center gap-1 rounded-md bg-surface pr-1 pl-2.5 text-sm text-ink shadow-ring">
      {label}
      <button type="button" aria-label={`Remove ${typeof label === 'string' ? label : 'filter'}`} onClick={onRemove} className="grid size-5 place-items-center rounded-sm text-muted hover:bg-recessed hover:text-strong">
        <X aria-hidden className="size-3.5" />
      </button>
    </span>
  )
}

export type CalloutTone = 'warning' | 'danger' | 'success' | 'info'
/** Solid tone glyphs: a filled shape with the mark cut out in the surface colour (lucide has no filled set). */
const SOLID: Record<CalloutTone, { shape: ReactNode; mark: string }> = {
  warning: { shape: <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />, mark: 'M12 9v4M12 17h.01' },
  danger: { shape: <circle cx="12" cy="12" r="10" />, mark: 'M12 8v4M12 16h.01' },
  success: { shape: <circle cx="12" cy="12" r="10" />, mark: 'm8.5 12 2.5 2.5 4.5-5' },
  info: { shape: <circle cx="12" cy="12" r="10" />, mark: 'M12 16v-4M12 8h.01' },
}
export function ToneIcon({ tone, className }: { tone: CalloutTone; className?: string }) {
  const g = SOLID[tone]
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} strokeLinecap="round" strokeLinejoin="round">
      <g fill="currentColor" stroke="currentColor" strokeWidth={1.5}>{g.shape}</g>
      <path d={g.mark} fill="none" stroke="var(--color-surface)" strokeWidth={2.25} />
    </svg>
  )
}
const CALLOUT: Record<CalloutTone, { bg: string; ring: string; edge: string; color: string }> = {
  warning: { bg: 'bg-warning-tint', ring: 'shadow-[0_0_0_1px_var(--color-warning)]', edge: 'border-warning', color: 'text-warning-text' },
  danger: { bg: 'bg-danger-tint', ring: 'shadow-[0_0_0_1px_var(--color-danger)]', edge: 'border-danger', color: 'text-danger-text' },
  success: { bg: 'bg-success-tint', ring: 'shadow-[0_0_0_1px_var(--color-success)]', edge: 'border-success', color: 'text-success-text' },
  info: { bg: 'bg-info-tint', ring: 'shadow-[0_0_0_1px_var(--color-info)]', edge: 'border-info', color: 'text-info-text' },
}
export const calloutFrame = (tone: CalloutTone) => cx(CALLOUT[tone].bg, CALLOUT[tone].ring)
/**
 * Inline message (DESIGN.md › Callouts): tint, tone ring, 16px solid tone icon, 14px ink text, one optional action.
 * `bleed` is the full-width banner under a record header (no radius or ring, shell gutters).
 */
export function Callout({ tone, children, action, icon, bleed, role, className }: { tone: CalloutTone; children: ReactNode; action?: ReactNode; icon?: LucideIcon | false; bleed?: boolean; role?: 'alert' | 'status'; className?: string }) {
  const t = CALLOUT[tone]
  const Icon = icon || null
  return (
    <div role={role ?? (tone === 'danger' ? 'alert' : undefined)} className={cx('flex items-start gap-2 text-base text-ink', t.bg, bleed ? cx('border-b px-8 py-2.5 max-sm:px-4', t.edge) : cx('rounded-md px-3 py-2', t.ring), className)}>
      {Icon ? <Icon aria-hidden className={cx('mt-0.5 size-4 shrink-0', t.color)} strokeWidth={1.75} /> : icon !== false && <ToneIcon tone={tone} className={cx('mt-0.5 size-4 shrink-0', t.color)} />}
      <div className="min-w-0 flex-1">{children}</div>
      {action && <div className="-my-1 shrink-0">{action}</div>}
    </div>
  )
}

/** A date or deadline coloured by `dueTone`: soon is warning, overdue is danger; both add a clock. */
export function Due({ tone, children, icon = true, className }: { tone: DueTone; children: ReactNode; icon?: boolean; className?: string }) {
  return (
    <span className={cx('tabular whitespace-nowrap', tone === 'overdue' && 'font-medium text-danger-text', tone === 'soon' && 'font-medium text-warning-text', className)}>
      {/* Inline, not flex: a flex box takes its baseline from the icon and lifts the label off the line. */}
      {tone && icon && <Clock aria-hidden className="mr-1 inline size-3.5 align-[-2px]" />}
      {children}
    </span>
  )
}
