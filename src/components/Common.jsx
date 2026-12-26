import SignalIcon from './SignalIcon'
import { site, casePath, community, intro } from '../data/portfolio'

export function Icon({ name, size = 19 }) {
  if (name === 'github' || name === 'linkedin')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        {name === 'github' ? (
          <path d="M12 .75a11.5 11.5 0 0 0-3.64 22.4c.57.11.78-.25.78-.55v-2.18c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.56-.29-5.24-1.28-5.24-5.69 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.17a10.95 10.95 0 0 1 5.76 0c2.19-1.48 3.16-1.17 3.16-1.17.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.2c0 .31.2.67.79.55A11.5 11.5 0 0 0 12 .75Z" />
        ) : (
          <path
            d="M3 2h18c.55 0 1 .45 1 1v18c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1V3c0-.55.45-1 1-1Zm4.8 17V9.4H4.7V19h3.1ZM6.25 8.05a1.79 1.79 0 1 0 0-3.58 1.79 1.79 0 0 0 0 3.58ZM19.4 19v-5.48c0-2.92-1.45-4.36-3.61-4.36-1.66 0-2.41.92-2.82 1.56V9.4H9.91V19H13v-4.76c0-1.27.34-2.44 1.79-2.44 1.43 0 1.54 1.36 1.54 2.51V19h3.07Z"
            fillRule="evenodd"
          />
        )}
      </svg>
    )
  const paths = {
    upRight: 'M5 19 19 5M5 5h14v14',
    up: 'M12 21V3m-8 8 8-8 8 8',
    left: 'M21 12H3m8-8-8 8 8 8',
    down: 'M12 3v18m8-8-8 8-8-8',
    plus: 'M4 12h16M12 4v16',
    resume: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4',
    pin: 'M12 22s7-7.2 7-13a7 7 0 0 0-14 0c0 5.8 7 13 7 13Zm0-10a3 3 0 1 0 0-6 3 3 0 1 0 0 6',
  }
  return paths[name] ? (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  ) : (
    <SignalIcon name={name} size={size} />
  )
}

export function ProfileLinks({ compact = false }) {
  return (
    <div className="socials">
      {['github', 'linkedin'].map((name, i) => {
        const label = ['GitHub', 'LinkedIn'][i]
        return (
          <a key={name} href={site[name]} aria-label={label} title={label}>
            <Icon name={name} size={21} />
            {!compact && label}
          </a>
        )
      })}
    </div>
  )
}

export function CopyEmail() {
  return (
    <button
      type="button"
      className="copyEmail enhance"
      aria-label="Copy email address"
      title="Copy email address"
      data-copy={site.email}
    >
      <Icon name="copy" />
      <span role="status" className="copyStatus" />
    </button>
  )
}

export function Header({ children, links, home }) {
  const prefix = home ? '' : '/'
  return (
    <header className="mast">
      <div className="wrap mast-inner">
        <a className="brand" href="/">
          {children}
          <span className="sr"> — Gabriel Connolly home</span>
        </a>
        <nav className="desktop-nav" aria-label="Main">
          {links.map(([id, label]) => (
            <a href={prefix + '#' + id} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <div className="mast-actions">
          <a className="top-resume" href="/resume/">
            Résumé <Icon name="upRight" size={16} />
          </a>
          <a className="top-email" href={'mailto:' + site.email}>
            <Icon name="mail" size={18} /> Email me
          </a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Navigation menu">
            <Icon name="menu" />
            <Icon name="close" />
          </summary>
          <nav aria-label="Mobile">
            {links.map(([id, label]) => (
              <a href={prefix + '#' + id} key={id}>
                {label}
                <Icon name="arrow" />
              </a>
            ))}
            <a href="/resume/">
              Résumé
              <Icon name="resume" />
            </a>
            <a href={'mailto:' + site.email}>
              Email me
              <Icon name="mail" />
            </a>
            <ProfileLinks />
          </nav>
        </details>
      </div>
    </header>
  )
}

export function CaseLink({ item, children = 'Read case study', className = 'text-link' }) {
  return (
    <a href={casePath(item)} className={className}>
      {children}
      <span className="sr"> about {item.name}</span> <Icon name="arrow" size={18} />
    </a>
  )
}

export function Links({ item }) {
  return item.links?.map(([label, url]) => (
    <a className="text-link" key={url} href={url}>
      {label}
      <span className="sr"> for {item.name}</span> <Icon name="upRight" size={16} />
    </a>
  ))
}

export function Footer() {
  return (
    <footer className="end" id="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>Get in touch</h2>
            <p>
              I graduate in May 2027. I’d love to talk about backend engineering, infrastructure and the
              teams building them.
            </p>
          </div>
          <div className="reach">
            <a className="email-link" href={'mailto:' + site.email}>
              {site.email} <Icon name="upRight" />
            </a>
            <CopyEmail />
          </div>
        </div>
        <div className="colophon">
          <span>© 2026 Gabriel Connolly</span>
          <ProfileLinks />
          <a className="text-link" href={site.pdf} download>
            Résumé PDF <Icon name="download" size={17} />
          </a>
          <a className="back-top" href="#root">
            Top <Icon name="up" size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export function Story({ photo = 'lift' }) {
  const lifting = photo === 'lift'
  return (
    <div className="story">
      <div className="story-photo">
        <img
          src={'/media/' + photo + '-900.webp'}
          srcSet={
            '/media/' +
            photo +
            '-480.webp 480w, /media/' +
            photo +
            '-660.webp 660w, /media/' +
            photo +
            '-900.webp 900w'
          }
          sizes="(max-width: 760px) 88vw, (max-width: 1350px) 39vw, 515px"
          loading="lazy"
          alt={
            lifting
              ? 'Gabriel competing in a deadlift event'
              : 'Gabriel with fellow Theta Chi students in Cincinnati'
          }
          width="900"
          height={lifting ? 600 : 675}
        />
      </div>
      <div className="story-copy">
        <p>
          {intro} I still like that short distance between writing code and hearing from the people using
          it.
        </p>
        <p>
          I’m finishing my B.S. in Computer Science at the University of Central Florida. Outside of
          class, I train for strongman competitions and organize events with other students.
        </p>
        {community.map(([title, body], i) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>
              {body}{' '}
              {i === 0 && (
                <a href="https://2025.knighthacks.org/">
                  See the event <Icon name="upRight" size={14} />
                </a>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
