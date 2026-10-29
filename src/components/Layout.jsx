
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <div className="app-layout">
      <Header />

      <main className="app-layout__content">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
