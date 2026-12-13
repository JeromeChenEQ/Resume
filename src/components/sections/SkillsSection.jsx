import InlineList from '../InlineList'

const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python', 'Java', 'JavaScript', 'PHP', 'SQL', 'HTML', 'CSS', 'Vue', 'React'],
  },
  {
    title: 'AI/ML',
    skills: ['PyTorch', 'Deep Learning', 'Computer Vision', 'LLMs', 'RAG'],
  },
  {
    title: 'Cloud & Infrastructure',
    skills: ['Azure', 'AWS', 'NGINX', 'PostgreSQL', 'Linux', 'Git'],
  },
  {
    title: 'Security',
    skills: ['Cryptography (AES, RSA)', 'Wireshark'],
  },
  {
    title: 'Soft Skills',
    skills: ['Leadership', 'Communication', 'Problem Solving', 'Project Coordination'],
  },
  {
    title: 'Languages',
    skills: ['English (Fluent)', 'Mandarin Chinese (Fluent)', 'Japanese (Advanced)'],
  },
]

const SkillsSection = () => (
  <dl className="skill-groups">
    {skillGroups.map(({ title, skills }) => (
      <div key={title} className="skill-row">
        <dt>{title}</dt>
        <dd><InlineList items={skills} /></dd>
      </div>
    ))}
  </dl>
)

export default SkillsSection
