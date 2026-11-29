import { Link } from 'react-router-dom'
import { lessons } from '../data'

export default function Demonstrations() {
  return <section className="content-page">
    <div className="eyebrow">WEEK 13 · LECTURE 02</div><h1>Demonstrations</h1>
    <p className="lead">Choose a lesson. Each example includes a working route or interaction, not just a code sample.</p>
    <div className="lesson-grid">
      {lessons.map(item => <Link className="lesson-card" to={item.path} key={item.id}>
        <div className="lesson-card-top"><span>{item.id}</span><span>↗</span></div>
        <div className="eyebrow">{item.category}</div><h3>{item.title}</h3><p>{item.description}</p>
        <span className="card-link">Open demonstration →</span>
      </Link>)}
    </div>
  </section>
}
