import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initData } from './app/store'
import { rebaseInbox } from './mock/inbox-seed'
import type { Dataset } from './domain/types'

// The 2 MB mock dataset is its own chunk: the shell's code loads first, then the data, then the first render.
// Fetched in parallel with the app code, not one after the other.
const [{ default: seed }, { App }] = await Promise.all([import('./mock/data/dataset.json'), import('./App')])
initData(rebaseInbox(seed as unknown as Dataset))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
