// Original line prints for the project index.
export default function Print({ index }) {
  const rows = Array.from({ length: 22 }, (_, i) => i)
  return (
    <svg
      className={'etch p' + index}
      viewBox="0 0 380 238"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      {index === 0 && (
        <g transform="rotate(-33 190 119)">
          <rect x="76" y="70" width="228" height="98" rx="49" strokeWidth="2.4" />
          {rows.map((i) => (
            <path key={i} d={'M' + (121 + 3.45 * i) + ' 70 a24 49 0 1 0 0 98'} />
          ))}
          {rows.slice(1, 15).map((i) => (
            <ellipse key={i} cx="240" cy="119" rx={50 - i * 2.95} ry={49 - i * 2.9} />
          ))}
        </g>
      )}
      {index === 1 && (
        <g transform="translate(190 119) scale(1.32 .88)">
          {rows.map((i) => (
            <ellipse
              key={i}
              cx={21 * Math.cos((i * Math.PI) / 11)}
              cy={21 * Math.sin((i * Math.PI) / 11)}
              rx="78"
              ry="41"
              transform={'rotate(' + i * 8.18 + ')'}
            />
          ))}
          <circle r="15" fill="currentColor" />
        </g>
      )}
      {index === 2 && (
        <g transform="translate(190 82)">
          {rows.map((i) => (
            <path
              key={i}
              transform={'translate(0 ' + 3.25 * i + ')'}
              d={
                'M-140 18-40 ' +
                (-38 + i * 0.7) +
                ' Q-20 ' +
                (-48 + i * 0.7) +
                ' 1 ' +
                (-22 + i * 0.55) +
                ' Q22 0 53 -22 L137 11 34 64Z'
              }
            />
          ))}
          <circle cx="30" cy="-35" r="9" fill="currentColor" />
          <path d="M30-34V1" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}
