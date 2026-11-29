import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const location = useLocation()
  const isDemo = location.pathname.startsWith('/demo-')
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">A</span>
          <span><strong>ANAR</strong><small>WEB PROGRAMMING</small></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/demonstrations">Demonstrations</NavLink>
          <NavLink to="/demo-08">Final Challenge</NavLink>
        </nav>
        <span className="week-pill">WEEK 13 #2</span>
      </header>
      <main className="page-wrap">
        {isDemo && <div className="breadcrumb"><Link to="/">Overview</Link><span>/</span><Link to="/demonstrations">Demonstrations</Link><span>/</span><span>{location.pathname.split('/')[1].toUpperCase()}</span></div>}
        <Outlet />
      </main>
      <footer className="footer">
        <span>GACHON UNIVERSITY</span>
        <span>BATSUREN ANAR · 202637018</span>
        <span>REACT ROUTER · WEEK 13 #2</span>
      </footer>
    </div>
  )
}
