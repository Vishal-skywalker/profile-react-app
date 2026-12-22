import { PORTFOLIO_VERSION } from './config'
import V1App from './V1App'
import V2App from './v2/V2App'

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const path = normalizePath(window.location.pathname)

  if (path === '/v1' || path.startsWith('/v1/')) return <V1App />
  if (path === '/v2' || path.startsWith('/v2/')) return <V2App />

  return PORTFOLIO_VERSION === 'v2' ? <V2App /> : <V1App />
}

export default App
