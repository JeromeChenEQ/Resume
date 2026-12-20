const education = [
  {
    id: 1,
    institution: 'Singapore Management University (SMU)',
    qualification: 'Bachelor of Science (Information Systems)',
    date: 'Aug 2024 – May 2028 (expected)',
    details: [
      'GPA: 3.71 / 4.0',
      "Dean's List: AY2025-26",
      'Major: Product Development · Second Major: Cybersecurity',
    ],
  },
  {
    id: 2,
    institution: 'Catholic Junior College',
    qualification: 'GCE A-Levels',
    date: '2020 – 2021',
    details: [
      'H2 Physics · H2 Chemistry · H2 Mathematics · H1 Economics',
    ],
  },
  {
    id: 3,
    institution: "St. Patrick's School",
    qualification: 'GCE O-Levels',
    date: '2016 – 2019',
    details: [],
  },
]

const EducationSection = () => (
  <>
    {education.map(({ id, institution, qualification, date, details }) => (
      <article key={id} className="entry">
        <div className="entry-head">
          <h3>{institution}</h3>
          <span className="date">{date}</span>
        </div>
        <p className="entry-sub">{qualification}</p>
        {details.length > 0 && (
          <ul className="details">
            {details.map((line, idx) => (
              <li key={idx}>{line}</li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </>
)

export default EducationSection
