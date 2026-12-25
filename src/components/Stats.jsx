// @ts-check
const highlights = [
  { value: '50', label: 'Editorial and brand projects' },
  { value: '12', label: 'Publishers and academic institutions' },
]

export default function Stats() {
  return (
    <section id="experience" aria-labelledby="stats-title">
      <h3 id="stats-title" className="sr-only">
        Experience
      </h3>
      <dl className="stats-grid">
        {highlights.map(({ value, label }) => (
          <div className="stat" key={label}>
            <dt>{label}</dt>
            <dd>
              {value}
              <span>+</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
