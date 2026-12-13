const projects = [
  {
    id: 5,
    title: 'Deep Learning and Computer Vision',
    date: 'Sep 2026 – Nov 2026',
    highlights: [
      'Trained and evaluated a single multi-task model that classifies satellite radar (SAR) images and detects their objects, adapting the TerraMind Earth-observation foundation model with parameter-efficient fine-tuning (mixture-of-experts LoRA).',
      'Reached +45.5% over the course reference model on the validation leaderboard, with 64% higher detection accuracy (mAP), while training 40M of 127M parameters on a single 12 GB consumer GPU.',
      'Ran controlled ablations across backbones, loss weighting, training length and augmentation, finding that 90° rotations halve detection accuracy because of SAR imaging geometry, and that small objects were the main source of error.',
    ],
  },
  {
    id: 3,
    title: 'Enterprise Solution Management, ESMOS',
    date: 'Jan 2026 – May 2026',
    award: 'Longlisted for DELL Cloud Native Award',
    highlights: [
      'Built 3 systems on Microsoft Azure: an e-commerce site, ticketing system, and staff training platform.',
      'Configured NGINX load balancing, Apache web servers, and self-hosted PostgreSQL and MariaDB databases across 5 VMs.',
      'Resolved a simulated cyberattack on an Odoo production environment hosted on Azure IaaS, applying ITIL 4 incident and problem management frameworks.',
      'Implemented Azure Monitor, Grafana, and Prometheus for internal observability; BetterStack for external monitoring.',
    ],
  },
  {
    id: 4,
    title: 'Grib Eats',
    date: 'Jan 2026 – Apr 2026',
    highlights: [
      'Built a food delivery application using a microservices architecture following Service-Oriented Architecture (SOA) principles, containerised with Docker.',
      'Designed independent services for ordering, notifications, and delivery coordination, communicating via RabbitMQ (AMQP) and Gmail (SMTP).',
      'Developed the front end in React.js with Python and Java powering the back-end microservices.',
    ],
  },
  {
    id: 2,
    title: 'Spectrum',
    date: 'Mar 2026',
    highlights: [
      'Developed an AI-assisted triage tool for GovTech\'s Personal Alert Button operator workflow at Hackomania 2026.',
      'Leveraged OpenAI\'s LLM to automatically translate, transcribe, and classify the severity and urgency of incoming audio recordings.',
      'Built the front end with React.js; developed back-end services in Python and vanilla JavaScript.',
    ],
  },
  {
    id: 1,
    title: 'WADE',
    date: 'Aug 2025 – Dec 2025',
    highlights: [
      'Built a heritage exploration webapp for Singapore, enabling users to discover cultural sites and engage with Singaporean history through interactive digital experiences.',
      'Implemented gamified activities including location-based easter egg hunts and photo challenges to drive user engagement with heritage landmarks.',
      'Developed the front end with Vue.js and JavaScript; handled user authentication and data persistence via Supabase.',
    ],
  },
]

const ProjectsSection = () => (
  <>
    {projects.map(({ id, title, date, highlights, award }) => (
      <article key={id} className="entry">
        <div className="entry-head">
          <h3>{title}</h3>
          <span className="date">{date}</span>
        </div>
        {award && (
          <p className="award">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5L2.6 9.3l6.5-.9z" />
            </svg>
            {award}
          </p>
        )}
        <ul className="highlights">
          {highlights.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </article>
    ))}
  </>
)

export default ProjectsSection
