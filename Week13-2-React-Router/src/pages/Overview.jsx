import { Link } from 'react-router-dom'
import { lessons } from '../data'

export default function Overview() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">WEEK 13 · LECTURE 02</div>
        <h1>React Router</h1>
        <p className="hero-copy">Eight practical demonstrations covering routing, navigation, dynamic pages and complete React applications.</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/demonstrations">Start learning <span>→</span></Link>
          <span className="muted">8 practical demonstrations</span>
        </div>
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      </section>
      <section className="section-block">
        <div className="section-heading"><div><div className="eyebrow">COURSE CONTENT</div><h2>All demonstrations</h2></div><span className="muted">08 LESSONS</span></div>
        <div className="lesson-grid">
          {lessons.map(item => <Link className="lesson-card" to={item.path} key={item.id}>
            <div className="lesson-card-top"><span>{item.id}</span><span>↗</span></div>
            <div className="eyebrow">{item.category}</div>
            <h3>{item.title}</h3><p>{item.description}</p>
          </Link>)}
        </div>
      </section>
    </>
  )
}
