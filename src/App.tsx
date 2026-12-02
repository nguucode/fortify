import { lazy, Suspense, useState, type ComponentType } from 'react'
import { X } from 'lucide-react'
import { useIsMobile } from '@/app/media'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router'
import * as RTooltip from '@radix-ui/react-tooltip'
import { AppProvider } from '@/app/store'
import { allNavItems } from '@/app/sitemap'
import { Sidebar } from '@/components/shell/Sidebar'
import { TopBar } from '@/components/shell/TopBar'
import { CommandPalette } from '@/components/shell/CommandPalette'
import { RouteAnnouncer } from '@/components/shell/RouteAnnouncer'
import { Shortcuts } from '@/components/shell/Shortcuts'
import { ToastProvider } from '@/components/ui/toast'
import { NotBuiltPage } from '@/pages/NotBuiltPage'
import { useInboundArrivals } from '@/mock/inboundArrivals'

// Route pages load on demand: the shell paints first, and Product's spec docs, Reports' charts and Settings stay out of first load.
const page = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) => lazy(() => load().then((m) => ({ default: m[name] })))
const AccountsPage = page(() => import('@/pages/AccountsPage'), 'AccountsPage')
const LeadPage = page(() => import('@/pages/LeadsPages'), 'LeadPage')
const LeadsPage = page(() => import('@/pages/LeadsPages'), 'LeadsPage')
const OpportunityPage = page(() => import('@/pages/PipelinePages'), 'OpportunityPage')
const PipelinePage = page(() => import('@/pages/PipelinePages'), 'PipelinePage')
const PoliciesPage = page(() => import('@/pages/PoliciesPages'), 'PoliciesPage')
const PolicyPage = page(() => import('@/pages/PoliciesPages'), 'PolicyPage')
const RenewalPage = page(() => import('@/pages/RenewalsPages'), 'RenewalPage')
const RenewalsPage = page(() => import('@/pages/RenewalsPages'), 'RenewalsPage')
const ServicePage = page(() => import('@/pages/ServicePages'), 'ServicePage')
const ServiceRequestPage = page(() => import('@/pages/ServicePages'), 'ServiceRequestPage')
const AccountPage = page(() => import('@/pages/AccountPage'), 'AccountPage')
const ContactPage = page(() => import('@/pages/ContactsPages'), 'ContactPage')
const ContactsPage = page(() => import('@/pages/ContactsPages'), 'ContactsPage')
const TasksPage = page(() => import('@/pages/TasksPage'), 'TasksPage')
const XDatesPage = page(() => import('@/pages/XDatesPages'), 'XDatesPage')
const CertificatePage = page(() => import('@/pages/CertificatesPages'), 'CertificatePage')
const CertificatesPage = page(() => import('@/pages/CertificatesPages'), 'CertificatesPage')
const ClaimPage = page(() => import('@/pages/ClaimsPages'), 'ClaimPage')
const ClaimsPage = page(() => import('@/pages/ClaimsPages'), 'ClaimsPage')
const InboxPage = page(() => import('@/pages/InboxPage'), 'InboxPage')
const ReportsPage = page(() => import('@/pages/ReportsPage'), 'ReportsPage')
const SettingsCarriers = page(() => import('@/pages/SettingsPages'), 'SettingsCarriers')
const SettingsDataSync = page(() => import('@/pages/SettingsPages'), 'SettingsDataSync')
const SettingsIndex = page(() => import('@/pages/SettingsPages'), 'SettingsIndex')
const SettingsIntegrations = page(() => import('@/pages/SettingsPages'), 'SettingsIntegrations')
const SettingsLayout = page(() => import('@/pages/SettingsPages'), 'SettingsLayout')
const SettingsLicenses = page(() => import('@/pages/SettingsPages'), 'SettingsLicenses')
const SettingsOffices = page(() => import('@/pages/SettingsPages'), 'SettingsOffices')
const SettingsPipeline = page(() => import('@/pages/SettingsPages'), 'SettingsPipeline')
const SettingsRoles = page(() => import('@/pages/SettingsPages'), 'SettingsRoles')
const SettingsTemplates = page(() => import('@/pages/SettingsPages'), 'SettingsTemplates')
const SettingsUsers = page(() => import('@/pages/SettingsPages'), 'SettingsUsers')
const CalendarPage = page(() => import('@/pages/CalendarPage'), 'CalendarPage')
const TodayPage = page(() => import('@/pages/TodayPage'), 'TodayPage')
const ProductBacklog = page(() => import('@/pages/ProductPages'), 'ProductBacklog')
const ProductEpic = page(() => import('@/pages/ProductPages'), 'ProductEpic')
const ProductGlossary = page(() => import('@/pages/ProductPages'), 'ProductGlossary')
const ProductLayout = page(() => import('@/pages/ProductPages'), 'ProductLayout')
const ProductObjectModel = page(() => import('@/pages/ProductPages'), 'ProductObjectModel')
const ProductOverview = page(() => import('@/pages/ProductPages'), 'ProductOverview')
const ProductRoles = page(() => import('@/pages/ProductPages'), 'ProductRoles')
const ProductSitemap = page(() => import('@/pages/ProductPages'), 'ProductSitemap')
const ProductStory = page(() => import('@/pages/ProductPages'), 'ProductStory')
const ProductStoryMap = page(() => import('@/pages/ProductPages'), 'ProductStoryMap')

const BUILT = new Set(['/accounts', '/contacts', '/tasks', '/calendar', '/x-dates', '/certificates', '/claims', '/settings', '/inbox', '/reports', '/today', '/leads', '/pipeline', '/policies', '/renewals', '/service', '/product'])

/** US-FND-011: below 768px editing is hidden; say so once per session. */
function ReadOnlyBanner() {
  const mobile = useIsMobile()
  const [gone, setGone] = useState(() => {
    try {
      return sessionStorage.getItem('fortify.readOnlyBanner') === '0'
    } catch {
      return false
    }
  })
  if (!mobile || gone) return null
  return (
    <div className="flex items-center gap-2 border-b border-line bg-recessed px-4 py-2 text-sm text-ink">
      <span className="flex-1">Editing is available on tablet and desktop.</span>
      <button
        aria-label="Dismiss"
        onClick={() => {
          setGone(true)
          try {
            sessionStorage.setItem('fortify.readOnlyBanner', '0')
          } catch {
            /* storage blocked */
          }
        }}
        className="grid size-7 place-items-center rounded-md text-label hover:bg-fill"
      >
        <X aria-hidden className="size-4" />
      </button>
    </div>
  )
}

function Shell() {
  const [palette, setPalette] = useState(false)
  // US-INB-011: the open conversation (if any) reads arrivals at once.
  useInboundArrivals(() => (location.pathname === '/inbox' ? new URLSearchParams(location.search).get('c') : null))
  return (
    <div className="flex h-dvh flex-col">
      <a href="#main" className="sr-only z-[60] rounded-md bg-surface px-3 py-2 text-base font-medium text-link shadow-pop focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to main content
      </a>
      <TopBar onOpenPalette={() => setPalette(true)} />
      {/* Outside <main>: inside it, the notice pushed full-height pages (Inbox) 45px past the fold. */}
      <ReadOnlyBanner />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        {/* scroll-padding keeps focused controls clear of sticky record headers (2.4.11). */}
        <main id="main" tabIndex={-1} className="m-2.5 min-w-0 flex-1 scroll-pt-40 overflow-y-auto rounded-lg bg-(--chrome-content) shadow-(--chrome-content-ring) outline-none max-sm:m-1.5">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
        <RouteAnnouncer />
        <Shortcuts />
      </div>
      <CommandPalette open={palette} onOpenChange={setPalette} />
    </div>
  )
}

export function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <RTooltip.Provider>
          <BrowserRouter>
            <Routes>
              <Route element={<Shell />}>
                <Route index element={<Navigate to="/today" replace />} />
                <Route path="/accounts" element={<AccountsPage />} />
                <Route path="/accounts/:id" element={<AccountPage />} />
                <Route path="/contacts" element={<ContactsPage />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/x-dates" element={<XDatesPage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/certificates/:id" element={<CertificatePage />} />
                <Route path="/claims" element={<ClaimsPage />} />
                <Route path="/claims/:id" element={<ClaimPage />} />
                <Route path="/inbox" element={<InboxPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsLayout />}>
                  <Route index element={<SettingsIndex />} />
                  <Route path="users" element={<SettingsUsers />} />
                  <Route path="offices" element={<SettingsOffices />} />
                  <Route path="roles" element={<SettingsRoles />} />
                  <Route path="pipeline" element={<SettingsPipeline />} />
                  <Route path="templates" element={<SettingsTemplates />} />
                  <Route path="carriers" element={<SettingsCarriers />} />
                  <Route path="licenses" element={<SettingsLicenses />} />
                  <Route path="data-sync" element={<SettingsDataSync />} />
                  <Route path="integrations" element={<SettingsIntegrations />} />
                </Route>
                <Route path="/calendar" element={<CalendarPage />} />
                <Route path="/contacts/:id" element={<ContactPage />} />
                <Route path="/today" element={<TodayPage />} />
                <Route path="/leads" element={<LeadsPage />} />
                <Route path="/leads/:id" element={<LeadPage />} />
                <Route path="/pipeline" element={<PipelinePage />} />
                <Route path="/pipeline/:id" element={<OpportunityPage />} />
                <Route path="/policies" element={<PoliciesPage />} />
                <Route path="/policies/:id" element={<PolicyPage />} />
                <Route path="/renewals" element={<RenewalsPage />} />
                <Route path="/renewals/:id" element={<RenewalPage />} />
                <Route path="/service" element={<ServicePage />} />
                <Route path="/service/:id" element={<ServiceRequestPage />} />
                <Route path="/product" element={<ProductLayout />}>
                  <Route index element={<ProductOverview />} />
                  <Route path="sitemap" element={<ProductSitemap />} />
                  <Route path="object-model" element={<ProductObjectModel />} />
                  <Route path="roles" element={<ProductRoles />} />
                  <Route path="glossary" element={<ProductGlossary />} />
                  <Route path="backlog" element={<ProductBacklog />} />
                  <Route path="backlog/map" element={<ProductStoryMap />} />
                  <Route path="epics" element={<Navigate to="/product/backlog" replace />} />
                  <Route path="stories" element={<Navigate to="/product/backlog" replace />} />
                  <Route path="epics/:code" element={<ProductEpic />} />
                  <Route path="stories/:id" element={<ProductStory />} />
                </Route>
                {allNavItems.filter((i) => !BUILT.has(i.route)).map((i) => (
                  <Route key={i.id} path={`${i.route}/*`} element={<NotBuiltPage />} />
                ))}
                <Route path="*" element={<NotBuiltPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </RTooltip.Provider>
      </ToastProvider>
    </AppProvider>
  )
}
