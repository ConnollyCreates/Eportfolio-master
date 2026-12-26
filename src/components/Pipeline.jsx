import { trace } from './model'

const workers = [
  ['A', 64, 'M252 161 379 87 450 87', 'M450 86 500 86 622 157 622 215'],
  ['B', 148, 'M252 161 322 120 410 171 450 171', 'M450 171 538 171 622 220'],
  ['C', 232, 'M252 161 415 255 450 255', 'M450 255 553 255 622 215'],
  ['D', 316, 'M252 161 252 239 424 339 450 339', 'M450 339 487 339 622 261 622 215'],
]

function Deck({ y, radius = 74, depth = 18, lit = false }) {
  const r = radius,
    h = r * 0.55
  return (
    <g
      transform={'translate(0 ' + y + ')'}
      className={lit ? 'lit-deck' : 'deck'}
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      <path
        d={'M-' + r + ' 0V' + depth + 'L0 ' + (h + depth) + ' ' + r + ' ' + depth + 'V0Z'}
        fill="url(#body)"
        stroke="currentColor"
      />
      <path
        d={'M0 ' + h + 'v' + depth + 'L' + r + ' ' + depth + 'V0Z'}
        fill="url(#side)"
        stroke="currentColor"
      />
      <path
        d={'M0 -' + h + ' ' + r + ' 0 0 ' + h + ' -' + r + ' 0Z'}
        fill={lit ? 'url(#lime)' : 'url(#slab)'}
        stroke="currentColor"
      />
      <path d={'M-' + (r - 9) + ' 10l13 7'} stroke={lit ? '#b9ff70' : '#7bc4ff'} strokeWidth="3" />
      <path
        transform={'translate(' + (r - 13) + ' 11) skewY(-29)'}
        d="M0 0h2m-7 0h2m-7 0h2"
        strokeWidth="3"
        stroke="currentColor"
      />
    </g>
  )
}

function Diagram() {
  return (
    <svg className="pipeline" viewBox="0 0 704 400" role="img" aria-labelledby="diagram-title">
      <title id="diagram-title" data-diagram-label="">
        Salt32 scan model. The API sends work through SQS to four providers. The report receives four
        results.
      </title>
      <defs>
        <pattern id="mesh" patternUnits="userSpaceOnUse" width="64" height="36">
          <path d="M0 18 32 0 64 18 32 36Z" fill="none" stroke="#243439" strokeWidth=".85" />
          <circle cx="32" r="1.8" fill="#4c6267" />
        </pattern>
        <radialGradient id="edge">
          <stop offset=".28" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fade">
          <ellipse cx="354" cy="195" rx="422" ry="240" fill="url(#edge)" />
        </mask>
        <linearGradient id="body" x2=".92" y2=".28">
          <stop stopColor="#29434b" />
          <stop offset="1" stopColor="#12252c" />
        </linearGradient>
        <linearGradient id="side">
          <stop stopColor="#0d191f" />
          <stop offset="1" stopColor="#203840" />
        </linearGradient>
        <linearGradient id="slab" x2=".8" y2="1">
          <stop stopColor="#37505a" />
          <stop offset=".95" stopColor="#15232b" />
        </linearGradient>
        <linearGradient id="lime" x2=".8" y2=".9">
          <stop stopColor="#e2ffb4" />
          <stop offset="1" stopColor="#9aec57" />
        </linearGradient>
        <linearGradient id="db">
          <stop stopColor="#25424e" />
          <stop offset=".4" stopColor="#19323e" />
          <stop offset=".9" stopColor="#101e25" />
          <stop offset="1" stopColor="#243a42" />
        </linearGradient>
      </defs>
      <rect width="704" height="400" fill="url(#mesh)" mask="url(#fade)" />
      <g className="cables" fill="none" strokeLinejoin="round">
        <path d="M82 251 252 153" className="path" />
        <path d="M82 251 252 153" className="packet" />
        <path d="M80 235 80 150 174 96 252 142" className="repeat-path" />
        {workers.map(([id, , start, end]) => (
          <g key={id} className={'wire w' + id}>
            <path d={start} className="path" />
            <path d={end} className="path outbound" />
            <path d={start} className="packet" />
            <path d={end} className="packet outbound" />
          </g>
        ))}
      </g>
      <g transform="translate(85 209)" className="hardware">
        <Deck y={26} radius={67} />
        <Deck y={0} radius={67} />
        <g
          transform="matrix(1 .55 -1 .55 0 0)"
          stroke="#befd7a"
          fill="none"
          strokeWidth="4.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m-12-13-13 13 13 13m24-26 13 13-13 13M4-18-4 18" />
        </g>
      </g>
      <g transform="translate(252 103)" className="hardware">
        <Deck y={56} />
        <Deck y={28} />
        <Deck y={0} lit />
        <g transform="matrix(1 .55 -1 .55 0 0)" stroke="#192b1c" strokeWidth="6">
          <path d="M-22-14h44M-22-1h44M-22 12h44" />
        </g>
      </g>
      {workers.map(([id, y]) => (
        <g className="hardware worker" data-worker={id} key={id} transform={'translate(450 ' + y + ')'}>
          <Deck y={0} depth={17} radius={49} />
          <path d="m-21 0 21-12 21 12L0 12Z" fill="currentColor" />
          <text x="64" y="3">
            {id}
          </text>
        </g>
      ))}
      <g transform="translate(620 155)" className="storage" strokeWidth="1.5" stroke="#a6dcff">
        {[60, 30, 0].map((y) => (
          <g key={y} transform={'translate(0 ' + y + ')'}>
            <path d="M-51 0v22a51 21 0 0 0 102 0V0" fill="url(#db)" />
            <ellipse rx="51" ry="21" fill="url(#slab)" />
            <path d="M-40 20l9 4" stroke="#bafa72" strokeWidth="3.5" />
          </g>
        ))}
        <ellipse rx="33" ry="13" fill="none" opacity=".55" />
      </g>
      <g className="map-labels" textAnchor="middle">
        <text x="84" y="320">
          API
        </text>
        <text x="252" y="37">
          SQS
        </text>
        <text x="450" y="393">
          PROVIDERS
        </text>
        <text x="622" y="297">
          REPORT
        </text>
      </g>
      <g className="dup-note">
        <text x="82" y="105" textAnchor="middle">
          +1 REPLAY
        </text>
      </g>
    </svg>
  )
}

export default function Pipeline({ standalone = false }) {
  const state = trace('standard')
  return (
    <figure className="sim" data-demo="standard" id="systems">
      <figcaption>
        <span>
          {standalone ? (
            <b>Salt32</b>
          ) : (
            <a href="/work/salt32/">
              <b>Salt32 ↗</b>
            </a>
          )}{' '}
          / Scan pipeline
        </span>
        <span className="sim-label">Simulation</span>
      </figcaption>
      <Diagram />
      <div className="sim-control enhance" role="group" aria-label="Choose a queue scenario">
        {[
          ['standard', 'Normal'],
          ['duplicate', 'Duplicate job'],
          ['timeout', 'Provider outage'],
        ].map(([mode, title]) => (
          <button key={mode} type="button" data-mode={mode} aria-pressed={mode === 'standard'}>
            {title}
          </button>
        ))}
      </div>
      <div className="sim-read" aria-live="polite" aria-atomic="true">
        <div>
          <strong data-output="">4/4 · Complete</strong>
          <span data-deliveries="">4 deliveries</span>
        </div>
        <span data-message="">{state.message}</span>
      </div>
    </figure>
  )
}
