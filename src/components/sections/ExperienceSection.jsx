const experiences = [
  {
    id: 1,
    title: 'AI Intern',
    company: 'Allinton Engineering & Trading Pte Ltd',
    date: 'Dec 2026 – Present',
    highlights: [
      'Develop AI applications and automation solutions across multiple departments using large language models (LLMs), retrieval-augmented generation (RAG), and computer vision models.',
      'Automate business processes with the IT team, including product sourcing, quotation generation, sales order processing, and document management.',
      'Support software implementation and system integration between the enterprise resource planning (ERP) system and internal business systems.',
    ],
  },
  {
    id: 2,
    title: 'Teaching Assistant (Programming Fundamentals II)',
    company: 'School of Computing and Information Systems',
    date: 'Aug 2026 – Dec 2026',
    highlights: [
      'Assisted the teaching team in teaching over 50 second-year students Java programming.',
      'Provided feedback emphasising code optimisation, logic structuring, and readability, overall improving students\' code quality and debugging efficiency.',
    ],
  },
  {
    id: 3,
    title: 'Teaching Assistant (Computational Thinking and Programming)',
    company: 'School of Computing and Information Systems',
    date: 'Aug 2025 – Dec 2025',
    highlights: [
      'Assisted in teaching Python programming to over 40 first-year students.',
      'Provided feedback emphasising code optimisation, logic structuring, and readability, improving students\' code quality and debugging efficiency.',
      'Strengthened communication and technical explanation skills by simplifying complex programming concepts for diverse learners.',
    ],
  },
  {
    id: 4,
    title: 'Deputy Director',
    company: 'SMU Broadcast & Entertainment, Campus Events & Backstage',
    date: 'Jan 2025 – Dec 2025',
    highlights: [
      'Oversaw a team of 20 and led execution of campus-wide events including SMU Open House, Academic Year Opening, and various camps.',
      'Coordinated backstage operations, ensuring smooth transitions between setup and live execution.',
      'Liaised between event organisers, performers, and technical crew to align on schedules, requirements, and contingency plans.',
      'Introduced process improvements to equipment usage and task allocation workflows, enhancing event readiness and efficiency.',
      'Developed leadership and stakeholder management skills through hands-on coordination in high-pressure, time-sensitive environments.',
    ],
  },
]

const ExperienceSection = () => (
  <>
    {experiences.map(({ id, title, company, date, highlights }) => (
      <article key={id} className="entry">
        <div className="entry-head">
          <h3>{title}</h3>
          <span className="date">{date}</span>
        </div>
        <p className="entry-sub">{company}</p>
        <ul className="highlights">
          {highlights.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </article>
    ))}
  </>
)

export default ExperienceSection
