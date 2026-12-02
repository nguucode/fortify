---
name: Fortify
description: A calm infrastructure-console grammar for a dense insurance-agency CRM.
colors:
  canvas: "oklch(98.75% 0 0)"
  surface: "#fff"
  field: "#fff"
  field-hover: "oklch(96.5% 0 0)"
  recessed: "oklch(96.5% 0 0)"
  fill: "oklch(92.2% 0 0)"
  line: "oklch(14.5% 0 0 / 0.1)"
  line-control: "oklch(14.5% 0 0 / 0.2)"
  strong: "oklch(14.5% 0 0)"
  ink: "oklch(20.5% 0 0)"
  label: "oklch(43.9% 0 0)"
  muted: "oklch(55.6% 0 0)"
  inactive: "oklch(87% 0 0)"
  primary: "oklch(57.72% 0.2324 260)"
  primary-hover: "oklch(48.8% 0.243 264.4)"
  link: "oklch(42.4% 0.199 265.6)"
  selection: "oklch(93.2% 0.032 255.6)"
  success: "oklch(59.6% 0.145 163.2)"
  success-text: "oklch(43.2% 0.095 166.9)"
  success-tint: "oklch(96.2% 0.043 156.7 / 0.57)"
  danger: "oklch(63.7% 0.237 25.3)"
  danger-text: "oklch(50.5% 0.213 27.5)"
  danger-tint: "oklch(93.6% 0.032 17.7 / 0.42)"
  danger-solid: "oklch(50.5% 0.213 27.5)"
  warning: "oklch(73.9% 0.177 58.2)"
  warning-text: "oklch(55% 0.13 57.5)"
  warning-tint: "oklch(93.1% 0.107 94.6 / 0.2)"
  info: "oklch(62.3% 0.214 259.8)"
  info-text: "oklch(42.4% 0.199 265.6)"
  info-tint: "oklch(93.2% 0.032 255.6 / 0.45)"
typography:
  title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: "36px"
    letterSpacing: "-0.16px"
    fontFeature: "\"cv11\", \"ss01\""
  metric:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "32px"
    fontFeature: "\"tnum\""
  section:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "-0.16px"
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "21px"
    letterSpacing: "-0.16px"
    fontFeature: "\"cv11\", \"ss01\""
  table-header:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "21px"
    letterSpacing: "-0.16px"
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
    letterSpacing: "-0.16px"
  caption:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
    letterSpacing: "-0.16px"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.field}"
    textColor: "{colors.link}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  button-secondary-hover:
    backgroundColor: "{colors.field-hover}"
  button-ghost:
    textColor: "{colors.label}"
    rounded: "{rounded.md}"
    height: "36px"
  input-search:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 12px 0 32px"
    height: "36px"
  search-entry-global:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    height: "36px"
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "40px"
    padding: "0 12px"
  table-row-hover:
    backgroundColor: "{colors.recessed}"
  status-cell:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  count-pill:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "0 6px"
    height: "20px"
  nav-item:
    textColor: "{colors.label}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
  nav-item-active:
    backgroundColor: "color-mix(in oklab, {colors.strong} 7%, transparent)"
    textColor: "{colors.link}"
  segmented:
    backgroundColor: "{colors.recessed}"
    rounded: "{rounded.md}"
    padding: "2px"
    height: "36px"
  segmented-item-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.strong}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  badge:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    padding: "0 6px"
    height: "20px"
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "28px"
  callout-warning:
    backgroundColor: "{colors.warning-tint}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  avatar:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.label}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    size: "24px"
  tooltip:
    backgroundColor: "{colors.strong}"
    textColor: "{colors.surface}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
---

# Design System: Fortify

## Overview

**Creative North Star: "The Quiet Console"**

Fortify reads like a calm infrastructure console that happens to run an insurance agency. The grammar is the Cloudflare dashboard's (neutral canvas, white working surfaces, hairline rings, one blue, dense 40px tables) with none of Cloudflare's brand: no orange, no cloud, no borrowed name. Neutrals carry nearly the whole interface; color appears only where it means something: the one action blue, and status hues that encode state.

Density is a feature. A Producer or Account Manager should scan forty Accounts and know what is due next without opening one, so rows stay at 40px, numbers sit in tabular figures, and nothing is padded to look airy. The one expressive move is the Term ribbon, a 12-month micro-timeline drawn from data in every row; everything around it stays quiet so it can be read.

The rejected category default is the card grid with colored stage pills and an oversized KPI hero. Light mode only; WCAG 2.2 AA is a floor, and the contrast-corrected tokens below are part of the system, not exceptions to it.

**Key Characteristics:**
- Neutral canvas, white surfaces, 1px ring edges instead of borders.
- One accent: action blue, which is also the brand hue.
- Inter Variable throughout, 14px base, -0.16px tracking, weights 400/500/600 only.
- 40px rows, 36px controls, 8px radius.
- Status as dot plus label; pills only for counts and plan-like badges.
- The Term ribbon as the signature data glyph.

## Colors

A restrained, achromatic palette with a single saturated blue and four status hues that appear only where they encode state.

### Primary
- **Action Blue** (primary): the primary button, focus outlines, text caret, checkbox and radio accent (set once in the base layer), active menu checkmarks, the refetch and sync progress lines, today's date in the calendar, the first data series in charts and report bars, Term ribbon ticks, and the Layered F logomark (a squircle tile with a top-light gradient from Action Blue to Pressed Blue; see `brand/logo/README.md`). It is both the action color and the brand color; the wordmark text beside the logomark stays neutral.
- **Pressed Blue** (primary-hover): hover state of the primary button only.
- **Ink Blue** (link): inline text links and link-style actions ("Clear filters", sortable header hover). Darker than Action Blue so body-size text clears 4.5:1. A link inside a sentence or message is always underlined (WCAG 1.4.1, colour alone is not enough); a standalone link action (Clear all, Select all, Open account) underlines on hover.
- **Selection Wash** (selection): text selection background, with strong text on top.

### Neutral
- **Console Grey** (canvas): page background, top bar and sidebar.
- **Paper White** (surface): tables, controls, popovers, toasts. Named `surface`, not `base`, because Tailwind v4's `text-base` size utility collides with a `base` color.
- **Field** (field, field-hover): the fill of form controls and secondary buttons, and its hover. White and Well Grey in light mode; in dark mode one step lighter than whatever the control sits on (canvas, card, dialog, dark top bar), so an empty field still reads as a place to click.
- **Well Grey** (recessed): row hover, button hover, ghost hover, skeleton bars.
- **Divider Grey** (fill): table row dividers, count pills, the Sample data badge, kbd hints, the avatar behind a photo, the ribbon baseline, scrollbar thumb.
- **Ring Line** (line): the 0.1-alpha edge for every surface ring, plus the 1px structural shell dividers.
- **Control Line** (line-control): every control edge (inputs, selects, toggles at rest, secondary buttons, hand-built icon buttons). 0.2 alpha light, 0.14 dark: about 1.6:1 on white. A known deviation from WCAG 1.4.11's 3:1, chosen 2026-11-30 for a quieter UI; fields still carry a visible label and placeholder.
- **Strong** (strong): headings, primary-column names, tooltips, the ribbon's today marker.
- **Ink** (ink): default body and cell text.
- **Label** (label): secondary UI text, inactive nav, ghost buttons, filter labels.
- **Muted** (muted): descriptions, meta lines, empty-cell "—", secondary tokens, and the placeholder color. Placeholder was raised from the reference 70.8% to this value (4.73:1) and resolves to `muted` rather than a separate token.
- **Inactive** (inactive): ribbon quarter marks and other non-interactive marks.

### Status
- **Success** (success), **Danger** (danger), **Info** (info): status dots and toast icons. Info is also the "blue" status dot (New, Open, Quoting…).
- **Warning** (warning) for dots and the ribbon's 30-day band; **Warning Text** (warning-text) for warning-colored text and near-term ribbon ticks. Darkened from 59.7% to 55% for 5.06:1.
- **Status text** (success-text, danger-text, info-text): the AA-safe text and icon colors of each hue, used for inline status words, deltas, errors and urgent dates.
- **Status tints** (success-tint, danger-tint, warning-tint, info-tint): Callout backgrounds only. Text on a tint is always ink.
- **Danger Solid** (danger-solid): the fill of alert count badges (notification bell, Inbox unread) and of the Danger button. White text, AA in both themes (6.4:1); plain Danger (3.8:1 with white) never carries a white label.

**The One Meaning Per Hue Rule.** Each status hue means one thing everywhere (tone map in `src/components/ui/status.tsx`, covered by `status.test.ts`):
- Blue (info): open or in progress, the next move is ours. New, Contacted, Gathering info, Quoting, Proposed, Prospect, Requested, Quoted, Presented, In progress, In review, Decided, Bound, Reported, Claim # assigned, Open, Ready, In design, In build.
- Orange (warning): waiting on someone else, or needs attention. Awaiting AMS, Waiting on carrier, Waiting on client, Submitted to carrier, Referred, Needs review, Remarketing, Pending cancellation, Partial, Terminated appointment, no SMS consent.
- Green (success): a good outcome, or live and healthy. Qualified, Won, Accepted, Client, Active, Issued, Re-issued, Done, Succeeded, Connected, Opted in.
- Red (danger): a bad outcome, failure, high priority, or something unread that wants you. Lost, Declined, Canceled, Non-renewed, Failed, Error, High (priority and renewal risk), Opted out, P0, notification and unread counts.
- Neutral: not started, inactive, or settled history. Upcoming, Draft, Disqualified, Not taken, Former client, Expired, Renewed, Rewritten, Replaced, Withdrawn, Closed, Inactive, Retired, Normal.
- Levels (priority, renewal risk): High red, Medium orange, Low green, Normal neutral. A scale where high is good passes its own tone: interest level is High green, Medium orange, Low and Closed neutral (`INTEREST_TONE`).
- Not a status: activity type (call, email, SMS, meeting, note) is a category, so its timeline icon sits in a fixed avatar-style tint (`avatar-tint`, hues in `ActivityTimeline.tsx`), never a status hue. System events stay grey.

### Named Rules
**The One Blue Rule.** Action Blue is the only accent. It appears on the primary action, focus, links, selection, the active nav item, progress lines, today's date in the calendar, the first chart series, ribbon ticks and the logomark; nowhere else. Unread dots are not blue: unread is red (Danger dot), like the counts.

**The State-Only Color Rule.** Status hues appear only where they encode state (pipeline stage, policy status, renewal risk, urgency) and always beside a text label or icon.

**The Meaningful Figure Rule.** Key numbers and facts (widget header figures, KPI cards, totals, deltas, pacing) take the text tone of what they mean, using the hue map above: in-flight work info-text, good outcomes success-text, waiting or at-risk warning-text, bad outcomes or shortfalls danger-text. A figure whose value carries no state (zero won, an empty total, a plain count) stays strong ink. Example: My pipeline header, Open and Est. premium info, Won this month success when above zero.

**The Urgency Rule.** One rule for every date, deadline and SLA counter (`dueTone` in `src/domain/urgency.ts`, rendered by `<Due>`): past due or breached is Danger Text at 500; due today or inside its window (30 days unless the domain sets one, such as the X-date quote window) is Warning Text at 500; both carry a 14px clock. Nothing else gets an urgency color.

## Typography

**Body Font:** Inter Variable (with ui-sans-serif, system-ui)
**Mono Font:** platform mono stack, for reference IDs only

**Character:** One family at three weights, tightened by -0.16px tracking and the cv11/ss01 alternates; hierarchy comes from size and weight steps, never from a second display face.

### Hierarchy
- **Title** (600, 30px/36px): the page H1 only.
- **Metric** (600, 24px/32px, tabular): one number per stat cell (Today pipeline strip, Product overview). Never a heading.
- **Section** (500, 16px/24px): empty and error state titles, palette input.
- **Body** (400 or 500, 14px/21px): the default for cells, buttons, nav, descriptions. Medium for primary-column names and button labels.
- **Table Header** (600, 14px/21px): column headers.
- **Label** (400, 13px/18px): status labels, meta line ("Showing 50 of 206 accounts · $2.07M annual premium"), tooltips, filter chips, secondary tokens.
- **Caption** (400 or 500, 12px/16px): nav group labels, count pills, kbd hints, the "Demo" group label.

### Named Rules
**The Three Weights Rule.** 400, 500 and 600 only. Nothing light, nothing bold beyond 600.

**The Tabular Numbers Rule.** Counts, money, dates, rate changes and the meta line use tabular figures; numeric columns align right.

## Layout

App shell: a 58px top bar on the canvas with a 1px bottom line, a left sidebar that rests as a 56px icon rail and expands to 240px with labeled groups after 150ms of hover or focus (overlaying content), or pins open and reflows the page. Content is left-aligned with 32px gutters (16px under 640px) and no centered max-width on list pages.

Page rhythm: H1 (`PageTitle`), with a one-line muted description 4px below only when it carries live context (date, Office, counts) or says where an action this page cannot do lives (for example "Request changes through Service"); never a definition of the page or a business rule; saved-view tabs 24px below the header (`ViewTabs`); the toolbar 16px below the tabs; applied filter chips 12px below; the meta line 12px below; the table 8px below. Record pages (`RecordHeader`) start at the same 24px: back link, the title 12px below, the status and meta line 8px below it with 16px between items, 24px to the header divider. Gaps between toolbar items are 8px; table cells pad 12px horizontally.

**The One Toolbar Rule.** Every list uses the same toolbar row (`ListToolbar`, built into `DataTable`): search (320px), Filters (a popover of selects bound to the URL, with a count pill), view controls (Segmented), Display, Export; a flexible gap; then secondary list actions and the one primary action at the far right. All toolbar controls are 36px. Filters never sit inline as bare selects. Lists put their create action in the toolbar, not the page header; `PageTitle` actions are for pages without a list (Reports export), and for a layout switch that changes what the page is (Pipeline Board/List): it sits at the right of the title in every layout so it never moves when the view changes. The toolbar holds controls only: list-level status ("Synced from AMS · 5 min ago") goes at the right end of the meta line (`DataTable` `metaEnd`), opposite the count, never in the toolbar.

Responsive: the global search entry collapses to an icon button below 1024px; the office control and primary list action hide below 640px, where the list is a read-only rendition. Wide tables scroll horizontally with the primary column sticky.

**The No-Airy-Table Rule.** Rows are 40px, header row 40px. Never pad a table to look spacious.

## Elevation & Depth

Flat, with ring edges. Depth is conveyed by the canvas-to-white step and a 1px ring; real shadows appear only on floating layers.

### Shadow Vocabulary
- **Ring** (`box-shadow: 0 0 0 1px var(--color-line)`): every resting surface: table container, filter chips, global search entry.
- **Control** (`box-shadow: 0 0 0 1px var(--color-line-control)`): form controls, secondary buttons and every hand-built button beside them (icon "More actions" triggers, stage arrows, dialog Close), plus hover on the global search entry and avatar. Never `shadow-ring` on a button: that is the card edge.
- **Pop** (`box-shadow: 0 0 0 1px var(--color-line), 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): popovers, menus, toasts, the command palette, the hover-expanded sidebar.
- **Solid** (`@utility solid`): the lit fill of Primary and Danger buttons only (see Buttons). Never on a surface.

### Named Rules
**The Ring Not Border Rule.** Surfaces get edges from a ring shadow, never a CSS border. 1px `line` borders are reserved for structural shell dividers (top bar bottom, sidebar edge, Inbox channel header, sidebar footer), and `fill` borders for table row dividers.

**The Two-Edge Rule.** Cards and tables keep the 0.1 hairline; form controls and secondary buttons get the 0.2 control line.

## Shapes

Gently rounded and consistent, on a four-step scale only (4, 8, 12, full): 8px is the base: buttons, inputs (the global search entry included), panels, cards, callouts, table containers, nav items, popovers and toasts (the logomark uses its own squircle); 12px only for the content area, the command palette, dialogs and chat bubbles; 4px for menu items, segmented items, kbd hints, dismiss buttons, highlights and skeleton bars; full round for count pills, badges, status dots, toggles and person avatars (Business avatars take 8px). No other radius values. The table container rounds only its top corners; the pagination footer closes the bottom.

## Components

### Buttons
Compact and quiet; only one per toolbar is blue.
- **Shape:** 8px radius, 36px tall (one size: buttons, inputs, selects and segmented controls share the height so a mixed row lines up), 12px horizontal padding, 6px icon gap, 14px/500 label.
- **Primary:** Action Blue fill, white label, leading Plus icon for create actions. Drawn with the `solid` recipe (`@utility solid` in `index.css`, set `--solid`): a 1px edge 6% darker than the fill, an inset top highlight over an inset bottom shade. Hover mixes the fill 12% toward black; pressed mixes 24% and sinks with a deeper inset shadow.
There is no top sheen: a white wash over the label took Action Blue under 4.5:1. Theme-menu primaries step lightness down where a hue runs light (`--pl`: green 52%, yellow 55%) so every white label stays AA.
- **Secondary:** Field fill with the control line, Link-colored label, leading icon (Filters, Export). Hover fills Field Hover. The colored label and 0.2 edge make it read as a button; the edge matches inputs and selects.
- **Ghost:** no fill, label color; hover fills Well Grey and text goes strong. Used for icon buttons in the top bar.
- **Toggle:** a secondary button with `aria-pressed` (Assigned to me, Mine, P0/P1/P2, renewal bands). Pressed fills Well Grey with strong text and the control ring; an optional count pill follows the label. Several mutually exclusive options are a Segmented control instead.
- **Danger:** the `solid` recipe on the Danger Solid fill, white label, same hover and pressed mixes as Primary. Only for the confirm button of a destructive dialog (Discard, Delete, Cancel policy). Never a colour override on another variant.
- **Focus:** 2px Action Blue outline, 2px offset, everywhere.
- **Disabled:** 50% opacity, not-allowed cursor.

### Chips
- **Count pill** (`CountPill`): fill background, label text, 12px/500 tabular, 20px, full round. Counts only. The `active` variant (Selection Wash, Link text) marks the count on the active saved-view tab. The `alert` variant (Danger Solid, white text) is for unread and notification counts only; tab, filter and column counts stay neutral.
- **Badge** (`Badge`): the same pill for words: Sample data, Read only, Primary, Next, Demo, and coverage flags (AI, WVD, P&NC). Never a status, never colored.
- **Applied filter chip** (`FilterChip`, `FilterChips`): 28px, white with ring, 8px radius, 13px text, a 20px remove button; followed by a "Clear all" link.

### Segmented control
`Segmented`: a recessed 8px track with 2px padding and 4px-radius items; the selected item is white with a ring, 13px/500 strong. 36px everywhere. Radiogroup semantics. Used for view switchers (Board/List, Month/Week/Day), short scopes (Open/All, Month/Year to date) and small pickers. It is the only tab style: `TabBar`, `ViewTabs` and the Inbox channel tabs share its `pillTrack`/`pillItem` classes but keep navigation semantics (`aria-current` or tablist) instead of radiogroup. When the pill would nearly fill its container (popovers, narrow panels), pass `fill`: the track takes the full width and the items split it evenly, so it never leaves a thin ragged gap at the end (Display menu: Comfortable/Compact).

### Callouts
`Callout`: the one inline message, never a hand-rolled tinted or grey box. It has a status tint, a 1px ring in the tone colour, 8px radius, 8px/12px padding, a 16px solid tone icon (`ToneIcon`: filled warning triangle, danger circle, success check, info, the mark cut out in surface) and 14px ink text, with at most one trailing action. Tones: warning (needs attention, may duplicate), danger (errors that block a save; role alert), success (done), info (neutral notes: why a field is locked, where a change is made, what happens next). A recessed grey box (`bg-recessed`, 12px/8px padding) is not a message: it holds a read-only fact in place of a field (a locked Account in a sheet, a close note, a disqualified summary). The `bleed` variant is a full-width banner under a record header (archived Account, pending certificate) with a tone-coloured bottom divider instead of a ring. `AttentionCallout` is the collapsible list form of the warning tone: the title is 18px semibold Warning Text with a 20px solid icon (no count pill), one message sits plain under it, two or more become a bulleted list.

### Boards
`BoardColumn`: a recessed well per stage, a dot and 14/600 title in the stage's colour with a count pill and an optional muted figure (premium sum), cards below (`boardCard`: white, ring, 12px padding, Well Grey on hover), at most 50 per column with a link to the list for the rest. Pipeline and Service share it.

### Headings inside pages
`SubHeading` (14/600 strong) labels sub-sections inside panels, sheets, dialogs and records (never a hand-built 13px label heading); `Panel` titles and state titles use Section (16/500). No other heading steps.

### Progress
`ProgressLine`: the one progress indicator, a solid 2px Action Blue line (table refetch, AMS sync, palette search). No pulsing bars.

### Avatar
`Avatar`: photo, else initials on a light tint (93% L, 0.045 C) of a hue hashed from the name, text the same hue at 42% L; a Business account is a rounded square with a building icon instead of initials. 12px/500; 24px in rows and timelines, 28px for the top-bar account menu.

### Status Cell
An 8px colored dot plus a 13px/500 label in the hue's AA text color (info-text, success-text, warning-text, danger-text; neutral is label grey), optional muted "· reason" with a tooltip. Never a filled colored pill. Unknown statuses fall back to the neutral dot. Empty status shows a muted "—".

### Data Table
White container, ring, 8px radius (top corners only when the pagination footer closes it). 40px header row (14/600, strong) and 40px body rows with 1px fill dividers; whole-row hover in Well Grey (100ms). Sortable headers show an arrow on the active column and go link-blue on hover. The primary column carries a kind icon, the name (14/500 strong, truncated, link on hover) and a muted 13px secondary token; for agency-scope roles that token reads "Contact · Office" because Office is not a column. Empty cells show a muted "—". Dates inside 30 days render in Warning Text at 500 with a clock icon. The pagination footer is white with a ring (no separate divider), rounded bottom corners and 13px label text.

**Primary column** (`PrimaryCell`): one line, never stacked: optional kind icon, optional mono reference ID (CERT-0131, SR-10439), the name (14/500 strong, a link), then the muted 13px token. The primary column is at least 280px wide and stays sticky while the table scrolls sideways, including when a checkbox column precedes it.

**Search and pagination** are part of `DataTable`: every list has a search box in its toolbar (bound to `?q`), and long lists page through the shared footer (`TablePagination`: range, rows per page 25/50/100, Previous/Next; `?page`, `?size`). Lists never silently cut off at a fixed count.

**Saved views** are always `ViewTabs` (bound to `?view`, or `?saved` where `?view` is the Board/List switch); section tabs inside a page are `TabBar`. Both use the Segmented pill style (shared `pillTrack`/`pillItem`) with count pills; there are no underline tabs.

**Premium change** (`RateChange`): a signed percent with one decimal in tabular figures (+12.4%); +10% or more is Danger Text, −5% or less is Success Text (rules.md), anything between is ink. No arrows.

**Pipeline stages** are the one status set with its own hues (`STAGE_HUE`, `StageCell`): New 220, Contacted 260, Gathering info 295, Quoting 330, Proposed 190, each a 65% dot and a 45% label (78% in dark), kept clear of the status hues; Won and Lost use the green and red status tones. The same hue marks the stage everywhere: board column, list cell, record header and the stage bar (reached stages show their dot, the current stage its colour and underline).

**Row alignment.** Rows centre their parts vertically by default: icons and avatars centre on the text block beside them, and checkboxes are block elements so the cell centres them. Text pieces of different sizes in one line (a title and its muted meta) share a baseline instead (`items-baseline`, the checkbox `self-center`). Inline icons inside text (`Due`, "+ Add next step") are inline SVG with `align-[-2px]`, never an inline-flex wrapper, which takes its baseline from the icon and lifts the label. A table cell holds one line: two facts become two columns (Leads Last attempt / Follow up, Claims Policy / Carrier).

**Priority** is a status: dot plus label (`StatusCell`), High red, Medium orange, Low green, Normal neutral.

**Display options:** every list's Display popover sets row density (Comfortable 40px, Compact 32px, saved per list) and column visibility; the primary column cannot be hidden.

**Small tables** inside panels and sheets use the same grammar through the `mini` classes: 12px cell padding, 40px rows, fill dividers, no toolbar.

**Row lists** (widget and panel lists built as one grid per row, not a `<table>`): every column except the primary one has a fixed width, never `auto`, so a column starts at the same x in every row; columns are 24px apart (`gap-x-6`, the same as 12px + 12px table cell padding); an optional icon keeps a fixed slot even when absent; numbers align right.

**Loading:** skeleton rows only on first load, and only after 150ms, so fast loads never flash. **Refetch:** rows stay in place and a solid 2px Action Blue line runs under the header row. **Empty and error:** left-aligned, no illustration: a 24px muted (or danger) icon, a 16/500 title, a muted body, and one action.

### Inputs / Fields
- **Style:** Field fill (Field Hover on hover), 36px, 8px radius, control-line ring, 14px text. Search pads 32px left for its 16px muted icon and 12px right; selects pad 10px left and 8px right before the chevron.
- **Focus:** 2px Action Blue outline; caret in Action Blue.
- **Toggle:** 20x36 track, fill with control ring when off, Action Blue when on.

### Navigation
- **Icons:** Lucide at 1.75 stroke for 16px and larger; 12–14px inline icons keep 2. Create actions use the Plus icon, never a typed "+".
- **Sidebar:** 32px items, 8px radius, 14/500. Icons 16px at 1.75 stroke, 60% opacity until hover or active. Items sit on a wash of the strong ink, so they darken a light rail and lighten a dark one on any sidebar or app background: hover 4% with strong text, active 7% with Link Blue text and icon (dark mode 6% and 11%). On a picked app background (Color or Gradient) with a transparent sidebar, the active item takes the solved strong ink and a 10% wash instead, since blue can't be guaranteed to read on an arbitrary hue. Tokens: `--nav-hover-a`, `--nav-active-a`, `--nav-active-ink`; utilities `nav-hover`, `nav-active`. Collapsed rail shows tooltips to the right and swaps group labels for 1px dividers.
- **Saved-view tabs:** pill tabs (Segmented style) with count pills; the active tab is white with a ring and 500 weight, never blue text.
- **Top bar:** logomark (24px Layered F app icon, `/logo.svg`) and neutral wordmark, office control, Sample data badge, global search entry with a ⌘K hint; on the right, notifications, then View as and Demo controls grouped behind a 1px divider under a muted "Demo" caption, then the avatar.
- **Menus and popovers:** white, Pop shadow, 8px radius, 32px items with 4px radius; the selected option carries a blue check. One menu surface (`menuContent`/`menuItem` in `primitives.tsx`) for every dropdown, including selects: `Select` takes native `<option>`/`<optgroup>` children but opens this menu, never the OS popup, and raw `<select>` is not used. An empty-value option ending in "…" is a placeholder: muted on the trigger, left out of the list; such action pickers drop the check column.
- **Command palette:** 560px, 12px radius, Pop shadow, 48px input at 16px, over a strong/20 scrim.
- **Dialogs:** 400–440px (560px for multi-step flows), 12px radius, Pop shadow, 20px padding, 16/500 title, actions bottom-right with Cancel focused for consequential actions.
- **Page states:** No access and Not found render the empty-state grammar as the page, with its title as the H1. Areas (Settings) name who may use them instead of an owner's Book.

### Toasts
Bottom-right stack of up to three, 360px, white with Pop shadow, 8px radius, a 16px tone-colored icon and 14px ink message. Non-danger toasts dismiss after 4s; danger stays.

### Term Ribbon (signature)
A 120px, 12-month strip in each Account row, drawn from data at runtime. A 1px fill baseline, 1px inactive quarter marks, and a strong 2px "today" marker at the left edge. Renewals are 3px solid Action Blue ticks; X-dates are hollow 8px rings in Action Blue. Ticks within 30 days switch to Warning Text, and a warning band shades the first 30 days only when something is due inside it. The column header carries month labels at the quarter marks. Hover lists every date; a screen-reader summary carries the same content.

**The One Glyph Rule.** The ribbon is the only expressive element on a list surface. It stays a data glyph: no labels inside it, no color outside blue, warning and neutrals.

### Calendar
Events are tinted by task type (`TYPE_HUE`, a 14% wash with 45% hue text) and carry a 3px type-coloured leading edge, the one place a one-sided bar is allowed: on a time grid the edge is the type key, and a full ring would blur adjacent events together. Done events keep the edge but drop to Well Grey fill and Label text, with a check and strikethrough; never faded with opacity, which broke AA. Today's date in the day header is Link text, semibold. The now line is the one Danger mark that is not a bad outcome: a faint red line across the week, solid in today's column with a 12px dot, and the time in Danger Text in the gutter. It reads as "now" because every calendar uses red for it.

### Motion
100 to 200ms opacity, color, width and transform only: row hover 100ms, buttons and nav 150ms, rail expand 150ms after a 150ms intent delay, tooltips after 150ms. No entrance animations. Reduced motion collapses all durations.

## Do's and Don'ts

### Do:
- **Do** use Action Blue only for the primary action, focus, links, selection, ribbon ticks and the logomark.
- **Do** give surfaces a 1px ring at 0.1 alpha, and form controls the 0.2 control line.
- **Do** keep rows at 40px and controls at 36px with an 8px radius; 12px only for the content area, dialogs, the command palette and chat bubbles. A control never takes 12px, so the search entry matches the cards below it.
- **Do** show status as a dot plus a 13px label, and keep pills for counts and plan-like badges.
- **Do** build list pages from `PageTitle`, `ViewTabs` and `DataTable` (toolbar, filters, actions, meta), and messages from `Callout`; never hand-roll them.
- **Do** use tabular figures and right alignment for numbers, and a muted "—" for empty cells.
- **Do** keep rows in place on refetch with the 2px progress line; show skeletons only on first load after 150ms.
- **Do** carry Office as a "Contact · Office" token for agency-scope roles rather than adding a column.

### Don't:
- **Don't** introduce a second accent, an orange brand color, or Cloudflare's name or mark.
- **Don't** use filled colored pills for stage or policy status.
- **Don't** put CSS borders on cards, tables, controls or popovers; borders are for shell dividers and row dividers only.
- **Don't** use gradients, glass, or shadows outside the Ring, Control and Pop recipes and the `solid` button recipe (Primary and Danger only).
- **Don't** use weights other than 400, 500 and 600, or a second display face.
- **Don't** pad tables to look airy, or add entrance animations.
- **Don't** use arbitrary radii, font sizes, line heights or tracking (`rounded-[5px]`, `text-[10px]`); stay on the scales above.
- **Don't** lift a resting card with the Pop shadow on hover; hover fills Well Grey.
