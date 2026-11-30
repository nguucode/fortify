import * as Menu from '@radix-ui/react-dropdown-menu'
import { NotificationsButton } from './Notifications'
import { MobileNav } from './Sidebar'
import { oklchHex, onCanvasTokens } from './canvasInk'
import * as Popover from '@radix-ui/react-popover'
import { Building2, Check, ChevronDown, Palette, Search, SlidersHorizontal, UserRound } from 'lucide-react'
import { useState } from 'react'
import { dataStore, officeName, resetData, useApp, useDemoControls, viewAsUsers } from '@/app/store'
import { Avatar, cx, Kbd, Tip } from '@/components/ui/primitives'
import { useToast } from '@/components/ui/toast'
import { useLocation } from 'react-router'
import type { Role } from '@/domain/types'

export const ROLE_LABEL: Record<Role, string> = { producer: 'Producer', 'account-manager': 'Account Manager', principal: 'Principal', admin: 'Admin' }
export const menuContent = 'z-50 min-w-56 rounded-md bg-surface p-1 text-base shadow-pop'
export const menuItem = 'flex h-8 cursor-default items-center gap-2 rounded-sm px-2 outline-none data-[highlighted]:bg-recessed'

// Appearance presets: the only Topbar / Sidebar / Content combinations offered, each checked against WCAG 2.2
// (research: vault 00-inbox/research/2026-11-30-app-shell-color-combos.md). Brand colours come from the primary
// (deep steps only), and content sits on white or on the neutral gray, never on a brand colour, so the chrome text
// solved by canvasInk.ts never has to carry dense content. The id 'tinted' is the Gradient tile, kept for saved themes.
// Order is the tile grid (3 columns): White row, Gray row, then the canvases.
type Preset = 'clean' | 'dark-bar' | 'brand-bar' | 'gray' | 'gray-dark' | 'gray-brand' | 'flat' | 'canvas' | 'tinted'
const PRESETS: Record<Preset, { name: string; short: string; app: 'white' | 'gray' | 'gradient'; topbar: 'white' | 'dark' | 'brand' | 'transparent'; sidebar: 'white' | 'transparent'; content: 'white' | 'flush' | 'transparent' }> = {
  clean: { name: 'Clean', short: 'Clean', app: 'white', topbar: 'white', sidebar: 'white', content: 'flush' },
  'dark-bar': { name: 'Dark top bar', short: 'Dark bar', app: 'white', topbar: 'dark', sidebar: 'white', content: 'flush' },
  'brand-bar': { name: 'Brand top bar', short: 'Brand bar', app: 'white', topbar: 'brand', sidebar: 'white', content: 'flush' },
  gray: { name: 'Gray', short: 'Gray', app: 'gray', topbar: 'transparent', sidebar: 'transparent', content: 'flush' },
  'gray-dark': { name: 'Gray, dark top bar', short: 'Gray dark', app: 'gray', topbar: 'dark', sidebar: 'transparent', content: 'flush' },
  'gray-brand': { name: 'Gray, brand top bar', short: 'Gray brand', app: 'gray', topbar: 'brand', sidebar: 'transparent', content: 'flush' },
  flat: { name: 'Flat gray', short: 'Flat', app: 'gray', topbar: 'transparent', sidebar: 'transparent', content: 'transparent' },
  canvas: { name: 'Soft canvas', short: 'Canvas', app: 'gray', topbar: 'transparent', sidebar: 'transparent', content: 'white' },
  tinted: { name: 'Brand gradient', short: 'Gradient', app: 'gradient', topbar: 'transparent', sidebar: 'transparent', content: 'white' },
}
type Appearance = { preset: Preset; primary: string; mode: 'light' | 'dark' | 'system' }
const THEME_KEY = 'fortify.chromeTheme'
const DEFAULT_THEME: Appearance = { preset: 'canvas', primary: 'blue', mode: 'light' }
// Hues mirror html[data-primary] in index.css; blue is the exact @theme token.
const PRIMARIES = [['red', 25], ['orange', 50], ['yellow', 85], ['green', 150], ['blue', 260], ['indigo', 280], ['violet', 310]] as const
// Brand top bar: a deep step of the primary hue (L 35%), so it follows the primary and white text always reads.
const hue = (primary: string) => PRIMARIES.find(([v]) => v === primary)?.[1] ?? 260
const brandBar = (primary: string) => oklchHex(0.35, 0.14, hue(primary))
// Brand gradient: deep primary into a deeper neighbour hue, so the chrome on it always takes white ink.
const brandGradient = (primary: string) => [oklchHex(0.4, 0.15, hue(primary)), oklchHex(0.27, 0.12, hue(primary) + 35)]

function readTheme(): Appearance {
  try {
    const t = { ...DEFAULT_THEME, ...JSON.parse(localStorage.getItem(THEME_KEY) ?? '{}') }
    return t.preset in PRESETS ? t : { ...t, preset: DEFAULT_THEME.preset } // pre-preset saves fall back
  } catch {
    return DEFAULT_THEME
  }
}

const applyTheme = (t: Appearance) => {
  const p = PRESETS[t.preset]
  const d = document.documentElement.dataset
  d.sidebarBg = p.sidebar
  d.topbarBg = p.topbar
  d.contentBg = p.content
  d.appBg = p.app
  const st = document.documentElement.style
  st.setProperty('--brand-bar', brandBar(t.primary))
  const [from, to] = brandGradient(t.primary)
  st.setProperty('--grad-from', from)
  st.setProperty('--grad-to', to)
  d.primary = t.primary
  d.theme = t.mode === 'system' ? (systemDark?.matches ? 'dark' : 'light') : t.mode
  // Text roles solved against the picked background (canvasInk.ts); index.css applies them in Light mode only,
  // since Dark mode tints the picks dark and its own tokens already read there.
  const stops = p.topbar === 'brand' ? [brandBar(t.primary)] : p.app === 'gradient' ? [from, to] : null
  if (stops) for (const [k, v] of Object.entries(onCanvasTokens(stops).css)) st.setProperty(k, v)
}
const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)') // absent in jsdom
systemDark?.addEventListener('change', () => applyTheme(readTheme()))
applyTheme(readTheme()) // at import, before first paint

const keepOpen = (e: Event) => e.preventDefault() // menu stays open so options can be compared
const segmentItem = 'flex h-7 flex-1 cursor-default items-center justify-center rounded-[6px] px-2 text-sm whitespace-nowrap text-label outline-none data-[highlighted]:text-strong data-[highlighted]:ring-1 data-[highlighted]:ring-line-control data-[state=checked]:bg-surface data-[state=checked]:font-medium data-[state=checked]:text-strong data-[state=checked]:shadow-ring'

function ThemeMenu() {
  const [theme, setTheme] = useState(readTheme)
  const set = (patch: Partial<Appearance>) => {
    const t = { ...theme, ...patch }
    setTheme(t)
    applyTheme(t)
    try { localStorage.setItem(THEME_KEY, JSON.stringify(t)) } catch { /* storage blocked */ }
  }
  const label = (text: string) => <Menu.Label className="px-2 pt-1.5 pb-1 text-xs text-muted">{text}</Menu.Label>
  // Compact layout: every choice is a segmented control or a tile row, so the menu stays short.
  const segmented = (part: 'mode', options: Record<string, string>, aria: string) => (
    <Menu.RadioGroup aria-label={aria} value={theme[part]} onValueChange={(v) => set({ [part]: v as Appearance['mode'] })} className="flex flex-1 gap-0.5 rounded-md bg-recessed p-0.5">
      {Object.entries(options).map(([v, name]) => (
        <Menu.RadioItem key={v} value={v} onSelect={keepOpen} className={segmentItem}>
          {name}
        </Menu.RadioItem>
      ))}
    </Menu.RadioGroup>
  )
  // Thumbnail of each preset: top bar strip, sidebar, content, drawn with the tokens it will use.
  const thumb = (v: Preset) => {
    const p = PRESETS[v]
    const canvas = p.app === 'gray' ? 'var(--color-recessed)' : p.app === 'gradient' ? `linear-gradient(135deg, ${brandGradient(theme.primary).join(', ')})` : 'var(--color-surface)'
    const top = p.topbar === 'dark' ? 'oklch(20.5% 0 0)' : p.topbar === 'brand' ? brandBar(theme.primary) : p.topbar === 'white' ? 'var(--color-surface)' : 'transparent'
    const side = p.sidebar === 'white' ? 'var(--color-surface)' : 'transparent'
    const line = p.content !== 'white' ? '1px solid var(--color-line)' : undefined
    return (
      <span aria-hidden className="grid h-10 w-full grid-cols-[30%_1fr] grid-rows-[28%_1fr] overflow-hidden rounded-md shadow-ring" style={{ background: canvas }}>
        <span className="col-span-2" style={{ background: top, borderBottom: line }} />
        <span style={{ background: side, borderRight: line }} />
        <span className={cx(p.content !== 'transparent' && 'bg-surface', p.content === 'white' && 'm-[3px] ml-0 rounded-[3px] shadow-ring')} />
      </span>
    )
  }
  return (
    <Menu.Root>
      <Tip label="Theme">
        <Menu.Trigger aria-label="Theme" className="inline-flex size-8 items-center justify-center rounded-md text-label hover:bg-recessed hover:text-strong">
          <Palette aria-hidden className="size-4" strokeWidth={1.75} />
        </Menu.Trigger>
      </Tip>
      <Menu.Portal>
        <Menu.Content
          align="end"
          sideOffset={4}
          className={cx(menuContent, 'w-72')}
        >
          {label('Theme')}
          <div className="px-2 pb-1.5">{segmented('mode', { light: 'Light', dark: 'Dark', system: 'System' }, 'Theme')}</div>
          {label('Primary color')}
          <Menu.RadioGroup aria-label="Primary color" value={theme.primary} onValueChange={(v) => set({ primary: v })} className="flex justify-between px-2 pb-1.5">
            {PRIMARIES.map(([v, h]) => (
              <Menu.RadioItem
                key={v}
                value={v}
                onSelect={keepOpen}
                aria-label={v[0].toUpperCase() + v.slice(1)}
                title={v[0].toUpperCase() + v.slice(1)}
                className="grid size-7 cursor-default place-items-center rounded-full outline-none data-[highlighted]:shadow-control"
              >
                <span
                  aria-hidden
                  className="grid size-5 place-items-center rounded-full text-white"
                  style={{ background: v === 'blue' ? 'oklch(57.72% 0.2324 260)' : `oklch(57.72% 0.2 ${h})` }}
                >
                  {theme.primary === v && <Check className="size-3" strokeWidth={3} />}
                </span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
          <Menu.Separator className="my-1 h-px bg-fill" />
          {label('Appearance')}
          <Menu.RadioGroup aria-label="Appearance" value={theme.preset} onValueChange={(v) => set({ preset: v as Preset })} className="grid grid-cols-3 gap-1 px-1 pb-1">
            {(Object.keys(PRESETS) as Preset[]).map((v) => (
              <Menu.RadioItem
                key={v}
                value={v}
                onSelect={keepOpen}
                title={PRESETS[v].name}
                aria-label={PRESETS[v].name}
                className="flex cursor-default flex-col items-center gap-1 rounded-md p-1 outline-none data-[highlighted]:bg-recessed"
              >
                <span className={cx('w-full rounded-md', theme.preset === v && 'ring-2 ring-primary ring-offset-1 ring-offset-surface')}>{thumb(v)}</span>
                <span className={cx('text-xs whitespace-nowrap', theme.preset === v ? 'font-medium text-strong' : 'text-label')}>{PRESETS[v].short}</span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

function OfficeControl() {
  const { user, data, officeFilter, setOfficeFilter } = useApp()
  if (user.role === 'producer' || user.role === 'account-manager') {
    return (
      <Tip label="Your Office is set by an Admin.">
        <span tabIndex={0} className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium whitespace-nowrap text-label max-sm:hidden">
          <Building2 aria-hidden className="size-4" strokeWidth={1.75} />
          {officeName(user.officeId)}
        </span>
      </Tip>
    )
  }
  return (
    <Menu.Root>
      <Menu.Trigger className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium whitespace-nowrap text-ink hover:bg-recessed max-sm:hidden">
        <Building2 aria-hidden className="size-4 text-label" strokeWidth={1.75} />
        {officeFilter ? officeName(officeFilter) : 'All offices'}
        <ChevronDown aria-hidden className="size-3.5 text-muted" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align="start" sideOffset={4} className={menuContent}>
          {[null, ...data.offices.map((o) => o.id)].map((id) => (
            <Menu.Item key={id ?? 'all'} className={menuItem} onSelect={() => setOfficeFilter(id)}>
              <Check aria-hidden className={cx('size-4', officeFilter === id ? 'text-primary' : 'invisible')} strokeWidth={1.75} />
              {id ? officeName(id) : 'All offices'}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}

function DemoControlsButton() {
  const { api } = useApp()
  const toast = useToast()
  const c = useDemoControls()
  const { pathname } = useLocation()
  const route = '/' + (pathname.split('/')[1] ?? '')
  const overrides = [!c.latency && 'Latency off', c.forceErrorOn && `Error on ${c.forceErrorOn}`, c.empty && 'Empty data'].filter(Boolean)
  const row = (label: string, desc: string, on: boolean, toggle: () => void) => (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-2">
      <span>
        <span className="block text-base font-medium text-strong">{label}</span>
        <span className="block text-sm text-muted">{desc}</span>
      </span>
      <button
        role="switch"
        aria-checked={on}
        onClick={toggle}
        className={cx('relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors duration-150', on ? 'bg-primary' : 'bg-fill shadow-control')}
      >
        <span className={cx('absolute top-0.5 left-0.5 size-4 rounded-full bg-surface shadow-ring transition-transform duration-150', on && 'translate-x-4')} />
      </button>
    </label>
  )
  return (
    <Popover.Root>
      <Tip label={overrides.length ? `Active: ${overrides.join(', ')}` : 'Demo controls'}>
        <Popover.Trigger aria-label="Demo controls" className="relative inline-flex size-8 items-center justify-center rounded-md text-label hover:bg-recessed hover:text-strong">
          <SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.75} />
          {overrides.length > 0 && <span aria-hidden className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-warning" />}
        </Popover.Trigger>
      </Tip>
      <Popover.Portal>
        <Popover.Content align="end" sideOffset={6} className="z-50 w-80 rounded-md bg-surface px-4 py-3 shadow-pop">
          <p className="pb-1 text-sm text-muted">Presenter tools · not part of the product</p>
          <div className="divide-y divide-fill">
            {row('Latency', 'Adds 200–600ms to every call', c.latency, () => api.setControls({ latency: !c.latency }))}
            {row('Force error on this route', `Reads on ${route} fail`, c.forceErrorOn === route, () => api.setControls({ forceErrorOn: c.forceErrorOn === route ? null : route }))}
            {row('Simulate empty data', 'Lists return no rows', c.empty, () => api.setControls({ empty: !c.empty }))}
          </div>
          <div className="mt-2 flex flex-col gap-2 border-t border-fill pt-3">
            <button className="rounded-md py-1.5 bg-surface px-2.5 text-left text-sm font-medium text-ink shadow-ring hover:bg-recessed" onClick={() => toast(`AMS sync: ${dataStore().syncRenewalOutcomes()} Decided renewals moved to Done; Won Terms matched.`, 'success')}>
              Sync renewal outcome
              <span className="block text-sm font-normal text-muted">Moves Decided Renewals to Done, as the AMS would</span>
            </button>
            <button className="h-8 rounded-md bg-surface px-2.5 text-left text-sm font-medium text-ink shadow-ring hover:bg-recessed" onClick={() => { resetData(); toast('Data reset to the seed.', 'info') }}>
              Reset data
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export function TopBar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { user, setUser } = useApp()
  const toast = useToast()
  return (
    <header data-chrome="topbar" className="flex h-[58px] shrink-0 items-center gap-3 border-b border-(--chrome-edge) bg-(--chrome-topbar) px-4 max-sm:gap-1.5 max-sm:px-3">
      <MobileNav />
      <span className="flex items-center gap-2 pr-1 text-lg font-semibold text-strong max-sm:[&>span:last-child]:hidden">
        {/* Squircle silhouette comes from /logo.svg as a mask; the fill follows the picked primary. */}
        <span
          aria-hidden
          className="size-6 shrink-0 bg-[linear-gradient(to_bottom,color-mix(in_oklch,var(--color-primary),white_22%),var(--color-primary-hover))] [mask:url(/logo.svg)_center/contain_no-repeat]"
        >
          <svg viewBox="0 0 256 256" className="size-full">
            <defs>
              <linearGradient id="logo-hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></linearGradient>
            </defs>
            <rect width="256" height="256" fill="url(#logo-hl)" />
            <g transform="translate(43.52,43.52) scale(0.66)" fill="#fff">
              <path d="M64,72 A32,32 0 0 1 96,40 L200,40 L200,86 L112,86 L112,216 L64,216 Z" />
              <path d="M124,110 L184,110 L184,152 L124,152 Z" opacity="0.72" />
            </g>
          </svg>
        </span>
        <span>Fortify</span>
      </span>
      <OfficeControl />
      <button
        onClick={onOpenPalette}
        className="ml-2 flex h-9 w-full max-w-[420px] max-sm:ml-0 items-center gap-2 rounded-lg bg-surface px-3 text-left text-base text-muted shadow-ring hover:shadow-control max-lg:w-9 max-lg:px-2.5"
      >
        <Search aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
        <span className="flex-1 truncate max-lg:sr-only">Search accounts, policies, people</span>
        <span className="max-lg:hidden">
          <Kbd>⌘K</Kbd>
        </span>
      </button>
      <div className="flex-1" />
      <NotificationsButton />
      <div className="flex items-center gap-1 border-l border-line pl-3 max-sm:pl-1.5">
        <Menu.Root>
          <Menu.Trigger className="inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-ink hover:bg-recessed">
            <UserRound aria-hidden className="size-4 text-label" strokeWidth={1.75} />
            <span className="max-lg:sr-only">View as {ROLE_LABEL[user.role]}</span>
            <ChevronDown aria-hidden className="size-3.5 text-muted max-lg:hidden" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Content align="end" sideOffset={4} className={menuContent}>
              {viewAsUsers.map((u) => (
                <Menu.Item key={u.id} className={cx(menuItem, 'h-auto py-1.5')} onSelect={() => setUser(u)}>
                  <Check aria-hidden className={cx('size-4', u.id === user.id ? 'text-primary' : 'invisible')} strokeWidth={1.75} />
                  <span>
                    <span className="block font-medium text-strong">{ROLE_LABEL[u.role]}</span>
                    <span className="block text-sm text-muted">{u.name} · {officeName(u.officeId)}</span>
                  </span>
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu.Portal>
        </Menu.Root>
        <DemoControlsButton />
      </div>
      <ThemeMenu />
      <Menu.Root>
        <Menu.Trigger className="rounded-full hover:shadow-control">
          <Avatar name={user.name} photo={user.photo} size="md" />
          <span className="sr-only">Account menu for {user.name}</span>
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Content align="end" sideOffset={6} className={menuContent}>
            <div className="max-w-[220px] px-2 py-1.5">
              <p className="truncate font-medium text-strong">{user.name}</p>
              <p className="text-sm text-muted">{ROLE_LABEL[user.role]} · {officeName(user.officeId)}</p>
            </div>
            <Menu.Separator className="my-1 h-px bg-fill" />
            <Menu.Item className={menuItem} onSelect={() => toast('Sign-out is disabled in the demo')}>
              Sign out
            </Menu.Item>
          </Menu.Content>
        </Menu.Portal>
      </Menu.Root>
    </header>
  )
}
