import { numberOf } from '../../data/projects'
// Geometric navigation marks. These are never used as project evidence.
const range = (n) => Array.from({ length: n }, (_, i) => i)
function pattern(id) {
  switch (id) {
    case 1:
      return range(12).map((i) => (
        <ellipse key={i} cx="240" cy="121" rx="45" ry="104" transform={`rotate(${30 * i} 240 180)`} />
      ))
    case 2:
      return range(10).map((i) => <path key={i} d={`M${i * 27 - 140} 390 260 ${i * 21 - 44} 645 390`} />)
    case 3:
      return range(6).map((i) => (
        <path key={i} strokeWidth="19" d={`M${i * 87 - 63} 62 l120 118 -120 118`} />
      ))
    case 4:
      return range(9).map((i) => (
        <rect key={i} x="110" y="46" height="268" width="260" transform={`rotate(${10 * i} 240 180)`} />
      ))
    case 5:
      return range(14).map((i) => (
        <path key={i} d={`M-10 ${40 + i * 21} C150 400 320 -40 490 ${40 + i * 21}`} />
      ))
    case 6:
      return range(11).map((i) => <path key={i} d={`M${60 + i * 32} 300 v-240 l42 34 v240z`} />)
    case 7:
      return range(16).map((i) => (
        <circle key={i} cx={110 + i * 16} cy={180 + Math.sin(i * 0.42) * 60} r="92" />
      ))
    case 8:
      return range(8).map((i) => (
        <rect
          key={i}
          x={-70 + i * 21}
          y={-45 + i * 21}
          width={620 - 42 * i}
          height={450 - 42 * i}
          rx="200"
          strokeWidth="8"
          transform="rotate(-32 240 180)"
        />
      ))
    case 9:
      return range(4).map((i) => (
        <path key={i} strokeWidth="28" d="M240 -15V153L380 13" transform={`rotate(${i * 90} 240 180)`} />
      ))
    default:
      return range(18).map((i) => (
        <circle
          key={i}
          cx={240 + Math.sin(i / 4) * 75}
          cy={180 + Math.cos(i / 4) * 58}
          r={120 - i * 4}
        />
      ))
  }
}
export default function IndexArt({ project }) {
  return (
    <div aria-hidden className={'index-art tone-' + (project.id % 3)}>
      <svg viewBox="0 0 480 360" fill="none" stroke="currentColor" strokeWidth="3" focusable="false">
        {pattern(project.id)}
      </svg>
      <span className="folio-cover-number type-meta">Index / {numberOf(project)}</span>
    </div>
  )
}
