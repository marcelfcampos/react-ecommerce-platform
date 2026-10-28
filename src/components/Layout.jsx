
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <div className="app-layout">
      <Header />

      <div className="app-layout__content">
        <Outlet />
      </div>

      <Footer />
    </div>
  )
}

export default Layout
