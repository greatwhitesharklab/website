export const STORAGE_KEY = 'gwsl-lang'

const EN_PATHS: Record<string, true> = {
  '/': true,
  '/about': true,
  '/projects': true
}

const EN_TO_ZH: Record<string, string> = {
  '/': '/zh/',
  '/about': '/zh/about',
  '/projects': '/zh/projects'
}

function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0]
  if (path.endsWith('/index.html')) path = path.slice(0, -'index.html'.length)
  if (path.endsWith('.html')) path = path.slice(0, -'.html'.length)
  if (path.length > 1) path = path.replace(/\/+$/, '')
  return path || '/'
}

function storedLang(): 'en' | 'zh' | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'en' || value === 'zh' ? value : null
  } catch {
    return null
  }
}

function rememberLang(lang: 'en' | 'zh'): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Storage unavailable (private mode): fall back to navigator.language.
  }
}

function isZhBrowser(): boolean {
  return (navigator.language || '').toLowerCase().startsWith('zh')
}

function zhTargetFor(path: string): string | null {
  return EN_TO_ZH[normalizePath(path)] ?? null
}

export function maybeRedirect(): void {
  if (typeof window === 'undefined') return
  const path = window.location.pathname
  if (path === '/zh' || path.startsWith('/zh/')) return
  const choice = storedLang()
  if (choice === 'en') return
  if (choice !== 'zh' && !isZhBrowser()) return
  const target = zhTargetFor(path)
  if (!target) return
  window.location.replace(target + window.location.search + window.location.hash)
}

export function rememberLangClicks(): void {
  document.addEventListener(
    'click',
    (event) => {
      const element = event.target
      if (!(element instanceof Element)) return
      const anchor = element.closest('a')
      const href = anchor?.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//')) return
      if (href === '/zh' || href.startsWith('/zh/')) {
        rememberLang('zh')
      } else if (EN_PATHS[normalizePath(href)]) {
        rememberLang('en')
      }
    },
    true
  )
}

export function installLocaleRedirect(router: { onAfterRouteChanged?: (to: string) => void }): void {
  if (typeof window === 'undefined') return
  rememberLangClicks()
  maybeRedirect()
  router.onAfterRouteChanged = () => maybeRedirect()
}
