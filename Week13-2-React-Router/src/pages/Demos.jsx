
import ProtectedRoute from '../components/ProtectedRoute'
import { useState } from 'react'
import {
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
  Navigate
} from 'react-router-dom'
import { projects } from '../data'

function DemoFrame({ number, title, intro, children, code }) {
  return (
    <section className="content-page">
      <div className="eyebrow">DEMONSTRATION {number} · WEEK 13 #2</div>
      <h1>{number} — {title}</h1>
      <p className="lead">{intro}</p>
      <div className="demo-columns">
        <section className="panel">
          <div className="panel-heading">LIVE INTERACTION</div>
          {children}
        </section>
        <section className="panel code-panel">
          <div className="panel-heading">KEY CONCEPT</div>
          <pre><code>{code}</code></pre>
        </section>
      </div>
    </section>
  )
}

// DEMO 01 — SETUP ROUTES

function Demo1Home() {
  return (
    <div className="live-page">
      <span className="status-dot" />
      <h3>Home route is active</h3>
      <p>This content is rendered at <code>/demo-01</code>.</p>
      <Link className="button button-secondary" to="about">
        Visit About page →
      </Link>
    </div>
  )
}

function Demo1About() {
  return (
    <div className="live-page">
      <span className="status-dot" />
      <h3>About route is active</h3>
      <p>This is a different component rendered at <code>/demo-01/about</code>.</p>
      <Link className="button button-secondary" to="..">
        ← Back to Home
      </Link>
    </div>
  )
}

function Demo1NotFound() {
  return (
    <div className="live-page">
      <span className="warning-dot" />
      <h3>404 — Route not found</h3>
      <p>The URL does not match a defined child route.</p>
      <Link className="button button-secondary" to="/demo-01">
        Return to Home
      </Link>
    </div>
  )
}

export function Demo1() {
  return (
    <DemoFrame
      number="01"
      title="Setup Routes"
      intro="Routes match the current URL and render the corresponding page component. Try all three routes below."
    >
      <div className="route-tabs">
        <NavLink to="/demo-01" end>Home</NavLink>
        <NavLink to="/demo-01/about">About</NavLink>
        <NavLink to="/demo-01/unknown">Test 404</NavLink>
      </div>
      <Routes>
        <Route index element={<Demo1Home />} />
        <Route path="about" element={<Demo1About />} />
        <Route path="*" element={<Demo1NotFound />} />
      </Routes>
    </DemoFrame>
  )
}

// DEMO 02 — LINK VS NAVLINK

export function Demo2() {
  const location = useLocation()

  return (
    <DemoFrame
      number="02"
      title="Link vs NavLink"
      intro="Both navigate without a full page reload. NavLink can automatically style the currently active destination."
    >
      <div className="route-tabs">
        <Link to="/demo-02">Basic Link</Link>
        <NavLink to="/demo-02/about">NavLink · About</NavLink>
      </div>
      <div className="live-page">
        <h3>
          {location.pathname.endsWith('/about') ? 'About page' : 'Home page'}
        </h3>
        <p>Current path: <code>{location.pathname}</code></p>
        <p>Use the highlighted NavLink to identify the active route.</p>
      </div>
      <div className="info-strip">
        <strong>Remember:</strong> Use Link or NavLink for internal navigation instead of a plain anchor tag.
      </div>
    </DemoFrame>
  )
}

// DEMO 03 — URL PARAMETERS

function ProjectList() {
  return (
    <div className="project-list">
      {projects.map(p => (
        <Link className="project-row" to={p.id} key={p.id}>
          <span className="project-number">0{p.id}</span>
          <span>
            <strong>{p.title}</strong>
            <small>{p.category}</small>
          </span>
          <span className="row-arrow">↗</span>
        </Link>
      ))}
    </div>
  )
}

function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return (
      <div className="live-page">
        <h3>Project not found</h3>
        <Link to="/demo-03/projects">Back to projects</Link>
      </div>
    )
  }

  return (
    <div className="live-page">
      <div className="eyebrow">DYNAMIC PARAMETER · ID {id}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p><strong>Technologies:</strong> {project.technologies.join(' · ')}</p>
      <p>useParams() returned <code>{JSON.stringify({ id })}</code></p>
      <Link className="button button-secondary" to="/demo-03/projects">
        ← All projects
      </Link>
    </div>
  )
}

export function Demo3() {
  return (
    <DemoFrame
      number="03"
      title="URL Parameters: useParams()"
      intro="Select a project. The same detail component reads a different ID from the URL and displays the matching project."
    >
      <Routes>
        <Route index element={<Navigate to="projects" replace />} />
        <Route path="projects" element={<ProjectList />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
      </Routes>
    </DemoFrame>
  )
}

// DEMO 04 — PROGRAMMATIC NAVIGATION

function NavigationDestination() {
  const location = useLocation()

  return (
    <div className="live-page">
      <span className="status-dot" />
      <h3>
        {location.pathname.endsWith('about')
          ? 'You are viewing the About page'
          : 'You are viewing the Home page'}
      </h3>
      <p>Current URL: <code>{location.pathname}</code></p>
    </div>
  )
}

export function Demo4() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <DemoFrame
      number="04"
      title="Programmatic Navigation: useNavigate()"
      intro="These buttons call navigate() to change the route. Watch the current page and URL update."
    >
      <div className="button-row">
        <button className="button button-primary" onClick={() => navigate('/demo-04/home')}>
          Go to Home
        </button>
        <button className="button button-primary" onClick={() => navigate('/demo-04/about')}>
          Go to About
        </button>
        <button className="button button-secondary" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
        <button className="button button-secondary" onClick={() => navigate('/demo-04/home', { replace: true })}>
          Navigate with Replace
        </button>
      </div>
      <NavigationDestination />
      <div className="info-strip">
        Current location: <code>{location.pathname}</code>
      </div>
    </DemoFrame>
  )
}

// DEMO 05 — NESTED ROUTES

function DashboardLayout() {
  return (
    <div className="nested-demo">
      <div className="route-tabs">
        <NavLink to="/demo-05/dashboard" end>Dashboard</NavLink>
        <NavLink to="/demo-05/dashboard/profile">Profile</NavLink>
        <NavLink to="/demo-05/dashboard/settings">Settings</NavLink>
      </div>
      <div className="nested-outlet">
        <Outlet />
      </div>
    </div>
  )
}

function DashboardHome() {
  return (
    <div className="live-page">
      <h3>Dashboard Home</h3>
      <p>This is the index child route rendered inside the shared dashboard layout.</p>
    </div>
  )
}

function DashboardProfile() {
  return (
    <div className="live-page">
      <h3>Profile</h3>
      <p>Profile content appears inside the same parent layout.</p>
    </div>
  )
}

function DashboardSettings() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="live-page">
      <h3>Settings</h3>
      <label className="toggle-line">
        <input
          type="checkbox"
          checked={enabled}
          onChange={e => setEnabled(e.target.checked)}
        />
        Enable notifications
      </label>
      <p>Notifications are {enabled ? 'enabled' : 'disabled'}.</p>
    </div>
  )
}

export function Demo5() {
  return (
    <DemoFrame
      number="05"
      title="Nested Routes and Outlet"
      intro="Choose Dashboard, Profile or Settings. The child page changes inside the shared layout without replacing it."
    >
      <Routes>
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<DashboardProfile />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Routes>
    </DemoFrame>
  )
}

// DEMO 06 — SEARCH PARAMETERS

const topics = [
  'React Router',
  'JavaScript',
  'HTML and CSS',
  'Python Programming',
  'Web Development',
  'React Components',
  'Vite'
]

export function Demo6() {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') || ''

  const filtered = topics.filter(t =>
    t.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DemoFrame
      number="06"
      title="URL Search Parameters"
      intro="Type in the search field. The query string updates as you type, and the visible results are filtered."
    >
      <label className="field-label" htmlFor="topic-search">
        Search programming topics
      </label>
      <input
        id="topic-search"
        className="text-input"
        value={search}
        onChange={e => setParams(e.target.value ? { search: e.target.value } : {})}
        placeholder="Try React or Python..."
      />
      <div className="info-strip">
        URL query: <code>{search ? `?search=${encodeURIComponent(search)}` : 'No search parameters'}</code>
      </div>
      <div className="result-list">
        {filtered.length
          ? filtered.map(t => (
              <div className="result-item" key={t}>
                {t}<span>↗</span>
              </div>
            ))
          : <p className="muted">No matching topics. Try another search.</p>}
      </div>
      <button className="button button-secondary" onClick={() => setParams({})}>
        Clear search
      </button>
    </DemoFrame>
  )
}

// DEMO 07 — PROTECTED ROUTES

export function Demo7({ authenticated, setAuthenticated }) {
  const location = useLocation()
  const navigate = useNavigate()

  const from = location.state?.from?.pathname || '/demo-07/dashboard'

  return (
    <DemoFrame
      number="07"
      title="Protected Routes"
      intro="Log in to open the protected dashboard. Logging out and trying to open it again redirects you to this login page."
    >
      <div className="auth-status">
        <span className={authenticated ? 'status-dot' : 'warning-dot'} />
        <span>
          Authentication: <strong>{authenticated ? 'LOGGED IN' : 'NOT LOGGED IN'}</strong>
        </span>
      </div>

      <Routes>
        <Route
          path="login"
          element={
            authenticated
              ? <Navigate to="/demo-07/dashboard" replace />
              : (
                <div className="live-page">
                  <h3>Demo Login</h3>
                  <p>This is a simulated login for learning purposes.</p>
                  <button
                    className="button button-primary"
                    onClick={() => {
                      setAuthenticated(true)
                      navigate(from, { replace: true })
                    }}
                  >
                    Log in
                  </button>
                </div>
              )
          }
        />

        <Route
          path="dashboard"
          element={
            <ProtectedRoute authenticated={authenticated}>
              <div className="live-page">
                <h3>Protected Dashboard</h3>
                <p>You can see this page because you are logged in.</p>
                <button
                  className="button button-secondary"
                  onClick={() => {
                    setAuthenticated(false)
                    navigate('/demo-07/login', { replace: true })
                  }}
                >
                  Log out
                </button>
              </div>
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={authenticated ? '/demo-07/dashboard' : '/demo-07/login'}
              replace
            />
          }
        />
      </Routes>

      <div className="route-tabs">
        <Link to="/demo-07/login">Login page</Link>
        <Link to="/demo-07/dashboard">Protected dashboard</Link>
      </div>
      <div className="info-strip">
        Learning note: production applications must validate authentication on the server too.
      </div>
    </DemoFrame>
  )
}

// MAIN PORTFOLIO COMPONENTS

function PortfolioLayout() {
  return (
    <div className="portfolio-shell">
      <div className="portfolio-nav">
        <div>
          <strong>ANAR<span>.</span></strong>
          <small>COMPUTER ENGINEERING</small>
        </div>
        <nav>
          <NavLink to="" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
      <Outlet />
    </div>
  )
}

function PortfolioHome() {
  return (
    <div className="portfolio-hero">
      <div className="eyebrow">GACHON UNIVERSITY · COMPUTER ENGINEERING</div>
      <h2>Hello, I'm <span>Anar.</span></h2>
      <p>I build web experiences and keep learning through practical projects.</p>
      <div className="button-row">
        <Link className="button button-primary" to="/projects">Explore projects</Link>
        <Link className="button button-secondary" to="/about">About me</Link>
      </div>
    </div>
  )
}

function PortfolioAbout() {
  return (
    <div className="portfolio-content">
      <div className="eyebrow">ABOUT</div>
      <h2>About me</h2>
      <p>
        I'm Batsuren Anar, a Computer Engineering student at Gachon University.
        I'm developing my skills in web development, programming and software
        engineering through coursework and personal projects.
      </p>
      <div className="skill-chips">
        {['HTML', 'CSS', 'JavaScript', 'React', 'Python'].map(x => (
          <span key={x}>{x}</span>
        ))}
      </div>
    </div>
  )
}

// PROJECT FILTERING — useState AND .filter()

function PortfolioProjects() {
  const [selectedTech, setSelectedTech] = useState('All')

  const technologies = [
    'All',
    ...new Set(projects.flatMap(p => p.technologies))
  ]

  const filteredProjects = projects.filter(
    p =>
      selectedTech === 'All' ||
      p.technologies.includes(selectedTech)
  )

  return (
    <div className="portfolio-content">
      <div className="eyebrow">SELECTED WORK</div>
      <h2>Projects</h2>

      <div className="button-row">
        {technologies.map(tech => (
          <button
            key={tech}
            className={`button ${
              selectedTech === tech
                ? 'button-primary'
                : 'button-secondary'
            }`}
            onClick={() => setSelectedTech(tech)}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="portfolio-projects">
        {filteredProjects.map(p => (
          <Link
            className="portfolio-project"
            to={`/projects/${p.id}`}
            key={p.id}
          >
            <span className="eyebrow">{p.category}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <span className="card-link">View project details →</span>
          </Link>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p>No projects found for this technology.</p>
      )}
    </div>
  )
}

// PROJECT DETAILS — useParams AND useNavigate

function PortfolioProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const p = projects.find(x => x.id === id)

  if (!p) {
    return (
      <div className="portfolio-content">
        <h2>Project not found</h2>
        <button
          className="button button-secondary"
          onClick={() => navigate(-1)}
        >
          ← Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="portfolio-content">
      <div className="eyebrow">
        {p.category} · PROJECT {p.id}
      </div>

      <h2>{p.title}</h2>
      <p>{p.description}</p>

      <h3>Technologies</h3>
      <div className="skill-chips">
        {p.technologies.map(x => (
          <span key={x}>{x}</span>
        ))}
      </div>

      <h3>Project Links</h3>
      <div className="button-row">
        <a
          className="button button-primary"
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo ↗
        </a>
        <a
          className="button button-secondary"
          href={p.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub Repository ↗
        </a>
      </div>

      <div style={{ marginTop: '24px' }}>
        <button
          className="button button-secondary"
          onClick={() => navigate(-1)}
        >
          ← Go Back
        </button>
      </div>
    </div>
  )
}

// CONTACT FORM

function PortfolioContact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSubmitted(false)
  }

  function submit(e) {
    e.preventDefault()
    console.log('Portfolio contact form submission:', form)
    setSubmitted(true)
  }

  return (
    <div className="portfolio-content">
      <div className="eyebrow">GET IN TOUCH</div>
      <h2>Contact</h2>

      <form className="contact-form" onSubmit={submit}>
        <label>
          Name
          <input
            className="text-input"
            name="name"
            value={form.name}
            onChange={update}
            required
          />
        </label>

        <label>
          Email
          <input
            className="text-input"
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            required
          />
        </label>

        <label>
          Message
          <textarea
            className="text-input"
            name="message"
            rows="5"
            value={form.message}
            onChange={update}
            required
          />
        </label>

        <button className="button button-primary" type="submit">
          Send message
        </button>

        {submitted && (
          <p className="success-message">
            Message captured successfully. Check the browser console for the submitted data.
          </p>
        )}
      </form>
    </div>
  )
}

// REUSABLE 404 PAGE

function PortfolioNotFound() {
  return (
    <div className="portfolio-content">
      <div className="eyebrow">404 ERROR</div>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button-primary" to="/">
        Return Home
      </Link>
    </div>
  )
}

// DEMO 08 — COMPLETE PORTFOLIO CHALLENGE

export function Demo8() {
  return (
    <DemoFrame
      number="08"
      title="Complete Portfolio Challenge"
      intro="A mini portfolio combining shared navigation, nested routes, dynamic project details and a controlled contact form."
    >
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route index element={<PortfolioHome />} />
          <Route path="about" element={<PortfolioAbout />} />
          <Route path="projects" element={<PortfolioProjects />} />
          <Route path="projects/:id" element={<PortfolioProjectDetail />} />
          <Route path="contact" element={<PortfolioContact />} />
          <Route path="*" element={<PortfolioNotFound />} />
        </Route>
      </Routes>
    </DemoFrame>
  )
}

// MAIN PORTFOLIO — INCLUDING THE CATCH-ALL 404 ROUTE

export function MainPortfolio() {
  return (
    <Routes>
      <Route element={<PortfolioLayout />}>
        <Route index element={<PortfolioHome />} />
        <Route path="about" element={<PortfolioAbout />} />
        <Route path="projects" element={<PortfolioProjects />} />
        <Route path="projects/:id" element={<PortfolioProjectDetail />} />
        <Route path="contact" element={<PortfolioContact />} />
        <Route path="*" element={<PortfolioNotFound />} />
      </Route>
    </Routes>
  )
}
