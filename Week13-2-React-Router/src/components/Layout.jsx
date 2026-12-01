
import { NavLink, Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          <span className="brand-mark">A</span>
          <span>
            <strong>ANAR</strong>
            <small>WEB PROGRAMMING</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/demonstrations">Demonstrations</NavLink>
        </nav>

        <span className="week-pill">WEEK 13 #2</span>
      </header>

      <main className="page-wrap">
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
