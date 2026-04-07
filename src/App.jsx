import Home from './pages/Home'
import Photos from './pages/Photos'
import Robot from './pages/Robot'

function getCurrentPath() {
  if (typeof window === 'undefined') {
    return '/'
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '')

  return normalizedPath || '/'
}

function App() {
  const currentPath = getCurrentPath()
  const Page =
    currentPath === '/robot'
      ? Robot
      : currentPath === '/photos' || currentPath === '/gallery'
        ? Photos
        : Home

  return (
    <div className="min-h-screen overflow-x-clip bg-neutral-950 font-sans text-white antialiased selection:bg-orange-500/30">
      <Page />
    </div>
  )
}

export default App
