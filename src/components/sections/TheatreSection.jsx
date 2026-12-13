import InlineList from '../InlineList'

const disciplines = [
  {
    title: 'Theatre Lighting',
    skills: ["Arts Camp Glam Night 2026", "Symphonia Grandioso VI", "Arts Camp Glam Night 2025", "SoundFoundry Cypher 2025", "Ardiente Un Paso 2025"],
  },
  {
    title: 'Live Sound Support',
    skills: ["Freelance", "Arts Camp Glam Night '26", "Arts Camp Glam Night '25", "SMU Broadcast & Entertainment"],
  },
  {
    title: 'Stage Management',
    skills: ["SMU Open House 2025", "SMU Academic Year Opening 2025"],
  },
]

// Newest first
const productions = [
  {
    id: 4,
    title: 'Arts Camp 2026 - Glam Night',
    subtitle: "The closing night of ACF Arts Camp",
    roles: ['Lighting Designer', 'Sound System Designer'],
  },
  {
    id: 3,
    title: 'SMU Symphonia Grandioso VI',
    subtitle: "One of Symphonia's annual concerts, staged at the School of the Arts (SOTA)",
    roles: ['Lighting Designer'],
  },
  {
    id: 2,
    title: 'SMU Ardiente Un Paso 2025',
    subtitle: "Ardiente's annual showcase",
    roles: ['Lighting Designer'],
  },
  {
    id: 1,
    title: 'Arts Camp 2025 - Glam Night',
    subtitle: "The closing night of ACF Arts Camp",
    roles: ['Lighting Designer', 'Sound System Designer'],
  },
]

const TheatreSection = () => (
  <>
    <div className="credit-groups">
      {disciplines.map(({ title, skills }) => (
        <div key={title} className="credit-group">
          <h3 className="sub-heading">{title}</h3>
          <ul role="list" className="credit-list">
            {skills.map(show => (
              <li key={show}>{show}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="production-gallery">
      <h3 className="sub-heading">Productions & Events</h3>
      <div className="gallery-grid">
        {productions.map(({ id, title, subtitle, roles }) => (
          <article key={id} className="gallery-item">
            <div className="production-info">
              <h4>{title}</h4>
              {subtitle && <p className="subtitle">{subtitle}</p>}
              <InlineList items={roles} className="roles" />
            </div>
          </article>
        ))}
      </div>
    </div>
  </>
)

export default TheatreSection
