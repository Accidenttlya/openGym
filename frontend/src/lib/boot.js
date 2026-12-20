import { registerPlugin } from '@capacitor/core'

// The HTML launch screen gives the AXIS Plus mark a brief reveal while the first view prepares.
// It remains skippable and never delays a slow load: if the app takes longer than the reveal,
// it disappears as soon as the app is ready.
const BUILT_MS = 700, REP_DELAY_MS = 750, REP_MS = 1250

export function bootWait(t, reduced) {
  if (reduced || !Number.isFinite(t)) return 0
  if (t < REP_DELAY_MS) return Math.max(0, BUILT_MS - t)
  return (REP_MS - ((t - REP_DELAY_MS) % REP_MS)) % REP_MS
}

// Wire Skip as soon as this module loads, not only after the app has rendered.
function wireBootSkip() {
  const b = document.getElementById('boot')
  const skip = document.getElementById('boot-skip')
  if (!b || !skip || skip.dataset.wired) return
  skip.dataset.wired = '1'
  skip.addEventListener('click', () => {
    if (b.__axisHideTimer) clearTimeout(b.__axisHideTimer)
    b.dataset.leaving = '1'
    b.className = 'out'
    setTimeout(() => b.remove(), 380)
  }, { once: true })
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireBootSkip, { once: true })
  else wireBootSkip()
}

export function hideBoot(e) {
  const b = document.getElementById('boot')
  if (!b || b.dataset.leaving) return
  b.dataset.leaving = '1'
  let finished = false
  const leave = () => {
    if (finished) return
    finished = true
    b.className = 'out'
    setTimeout(() => b.remove(), 380)
  }
  // An error event must keep the existing immediate error/boot handoff behaviour.
  if (typeof Event !== 'undefined' && e instanceof Event) return leave()
  const started = Number(window.__axisBootStartedAt) || Date.now()
  const remaining = Math.max(0, 3000 - (Date.now() - started))
  b.__axisHideTimer = setTimeout(leave, remaining)
}

// The phone's own launch screen stays up until the page has painted the boot screen, so the
// WebView starting up never shows as seconds of plain black (capacitor.config.json SplashScreen
// also drops it by itself after 8 s, should this never run).
export function handOverFromLaunchScreen() {
  try {
    if (!window.Capacitor?.isNativePlatform?.()) return
    registerPlugin('SplashScreen').hide({ fadeOutDuration: 180 }).catch(() => {})
  } catch { /* no plugin in this build: the launch screen goes on its own */ }
}
