import { work, projects, casePath, site, intro, community } from './data/portfolio'
import { Icon, ProfileLinks, CaseLink, Links } from './components/Common'

function Stripes() {
  return (
    <svg viewBox="0 0 61 52" width="42" height="36" fill="currentColor" aria-hidden="true">
      <path d="M12 9h10L10 43H0ZM30 0h11L22 52H11ZM45 9h10L43 43H33Z" />
    </svg>
  )
}
// React 18 passes through the native lowercase attribute in server-rendered HTML.
const heroPriority = { fetchpriority: 'high' }

export function Brand() {
  return (
    <>
      <Stripes />
      <span>G. Connolly</span>
    </>
  )
}

function Cover() {
  return (
    <section className="cover" aria-labelledby="identity">
      <picture>
        <source media="(max-width: 620px)" srcSet="/media/lift-900.webp" />
        <img
          {...heroPriority}
          src="/media/lift-1440.webp"
          srcSet="/media/lift-900.webp 900w, /media/lift-1440.webp 1440w, /media/lift-2000.webp 2000w"
          sizes="(max-width:900px) 100vw, 80vw"
          width="1440"
          height="960"
          alt="Gabriel Connolly at a strongman competition, completing a deadlift"
        />
      </picture>
      <div className="wrap cover-text">
        <div className="kicker cover-meta">
          <span>Software engineer</span>
          <span>UCF · May 2027</span>
        </div>
        <h1 id="identity">
          Gabriel <br />
          <em>Connolly</em>
        </h1>
        <p>
          I build backend systems. I co-founded Salt32 and spent two summers at Wells Fargo working on
          software for financial advisors.
        </p>
        <div className="cover-actions">
          <a className="button" href="#experience">
            Experience <Icon name="down" size={17} />
          </a>
          <a href="/resume/" className="text-link">
            Résumé <Icon name="upRight" size={17} />
          </a>
          <ProfileLinks compact />
        </div>
        <a className="cover-caption" href="#about">
          <span>Strongman</span>
          <span>Deadlift · 230 kg</span>
          <Icon name="down" size={17} />
        </a>
      </div>
    </section>
  )
}

function Heading({ number, children, tag }) {
  return (
    <div className="score-title">
      <span className="score-no" aria-hidden="true">
        {number}
      </span>
      <h2>{children}</h2>
      <span className="kicker">{tag}</span>
    </div>
  )
}

function Jobs() {
  return (
    <section className="wrap score" id="experience">
      <Heading number="01" tag="Internships & ventures">
        Experience
      </Heading>
      <article className="feature">
        <div>
          <p className="kicker">{work[0].period} · Charlotte, NC</p>
          <h3>Wells Fargo</h3>
          <strong>Software Engineering Intern</strong>
          <p>
            I helped migrate a legacy annuity platform to Spring Boot and React for a rollout to 20,000+
            advisors. I rewrote SQL queries and moved pagination to the server.
          </p>
          <div className="performance">
            <b>50–65%</b>
            <span>
              lower load times
              <br />
              in internal tests
            </span>
          </div>
          <CaseLink item={work[0]}>Read the engineering story</CaseLink>
        </div>
        <figure>
          <img
            src="/media/speak-900.webp"
            srcSet="/media/speak-480.webp 480w, /media/speak-660.webp 660w, /media/speak-900.webp 900w"
            sizes="(max-width:760px) 88vw, (max-width:1500px) 35vw, 530px"
            width="900"
            height="1200"
            alt="Gabriel speaking at a Wells Fargo podium"
            loading="lazy"
          />
        </figure>
      </article>
      {work.slice(1).map((item) => (
        <article className="side-job" key={item.slug}>
          <div>
            <p className="kicker">{item.period}</p>
            <h3>{item.name}</h3>
          </div>
          <div>
            <strong>{item.role}</strong>
            <p>{item.summary}</p>
            {item.details && (
              <div className="inline-links">
                <CaseLink item={item} />
                <Links item={item} />
              </div>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

function Projects() {
  return (
    <section className="project-wrap" id="projects">
      <div className="wrap score">
        <Heading number="02" tag="Selected work">
          Projects
        </Heading>
        {projects.map((item, i) => (
          <article className="build" key={item.slug}>
            <div>
              <p className="kicker">{item.date}</p>
              <h3>
                <a href={casePath(item)}>
                  {item.name} <Icon name="upRight" size={25} />
                </a>
              </h3>
              <span>{item.role}</span>
            </div>
            <div>
              <p>{item.summary}</p>
              <div className="inline-links">
                <CaseLink item={item} />
                <Links item={item} />
              </div>
            </div>
            <div className="result">
              <strong>{['15', '3', '5'][i]}</strong>
              <span>{['paying users', 'photos per person', 'team members'][i]}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Chapters() {
  return (
    <section className="off-clock" id="about">
      <div className="wrap score">
        <Heading number="03" tag="Training & leadership">
          Off the clock
        </Heading>
        <div className="chapter-grid">
          <figure>
            <img
              width="900"
              height="1347"
              src="/media/log-900.webp"
              srcSet="/media/log-480.webp 480w, /media/log-660.webp 660w, /media/log-900.webp 900w"
              sizes="(max-width:760px) 88vw, (max-width:1500px) 38vw, 570px"
              alt="Gabriel pressing a log overhead at a strongman event"
              loading="lazy"
            />
            <figcaption>
              <Stripes /> Strongman · Log press
            </figcaption>
          </figure>
          <div>
            <p className="intro">{intro}</p>
            <p>
              I’m now a computer science senior at the University of Central Florida. Outside of
              engineering, I train for strongman competitions. I also like getting people together to
              build something for the community.
            </p>
            <div className="chapters">
              {community.map(([title, text], i) => (
                <details key={title} open={i === 0}>
                  <summary>
                    <span>{title}</span>
                    <Icon name="plus" size={24} />
                  </summary>
                  <p>
                    {text}{' '}
                    {i === 0 ? (
                      <a href="https://2025.knighthacks.org/">
                        Knight Hacks VIII <Icon name="upRight" size={14} />
                      </a>
                    ) : (
                      'I received Theta Chi’s international Resolute Man Award.'
                    )}
                  </p>
                </details>
              ))}
            </div>
            <a className="text-link" href={site.github}>
              More of my work on GitHub <Icon name="upRight" size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Cover />
      <Jobs />
      <Projects />
      <Chapters />
    </>
  )
}
