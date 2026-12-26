import { work, projects, casePath } from './data/portfolio'
import { Icon, ProfileLinks, CaseLink, Links, Story } from './components/Common'
import Print from './components/Print'

// React 18 passes through the native lowercase attribute in server-rendered HTML.
const heroPriority = { fetchpriority: 'high' }

export function Brand() {
  return (
    <>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="4.7">
          <path d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6M4.7 27.3 27.3 4.7" />
        </g>
      </svg>
      <span>Gabe Connolly</span>
    </>
  )
}

function Photo() {
  return (
    <figure className="field-photo" aria-label="Gabriel in and outside of work">
      <div className="frame">
        <img
          data-shot=""
          {...heroPriority}
          src="/media/speak-900.webp"
          srcSet="/media/speak-480.webp 480w, /media/speak-660.webp 660w, /media/speak-900.webp 900w, /media/speak-1350.webp 1350w"
          sizes="(max-width:760px) 88vw, (max-width:1300px) 38vw, 493px"
          width="900"
          height="1200"
          loading="eager"
          alt="Gabriel presenting at Wells Fargo in Charlotte"
        />
      </div>
      <figcaption>
        <div aria-live="polite" aria-atomic="true">
          <span data-number="">01 / 03</span>
          <span data-caption="">Wells Fargo · Charlotte, NC</span>
        </div>
        <div className="field-arrows enhance">
          <button aria-label="Previous photo" data-slide="-1">
            <Icon name="left" size={19} />
          </button>
          <button aria-label="Next photo" data-slide="1">
            <Icon name="arrow" size={19} />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}

function Intro() {
  return (
    <section className="field-hero" aria-labelledby="identity">
      <div className="field-copy">
        <p className="kicker hero-role">
          <span />
          Software engineer <b>/</b> Orlando, FL
        </p>
        <h1 id="identity">
          Gabriel <br />
          <em>Connolly</em>
          <span>.</span>
        </h1>
        <p className="field-lede">
          I build backend systems and cloud infrastructure. I interned twice at{' '}
          <strong>Wells Fargo</strong> and co-founded <strong>Salt32</strong>. I graduate from{' '}
          <strong>UCF</strong> in May 2027.
        </p>
        <div className="field-actions">
          <a href="/resume/" className="button">
            View résumé <Icon name="upRight" size={18} />
          </a>
          <ProfileLinks />
        </div>
      </div>
      <Photo />
    </section>
  )
}

function Heading({ section, children }) {
  return (
    <div className="field-heading">
      <span aria-hidden="true">0{section}.</span>
      <h2>{children}</h2>
    </div>
  )
}

function Experience() {
  return (
    <section className="field-section" id="experience">
      <Heading section="1">Experience</Heading>
      <div className="field-jobs">
        {work.map((item) => (
          <article key={item.slug}>
            <p>{item.period}</p>
            <div>
              <h3>{item.name}</h3>
              <p>{item.role}</p>
            </div>
            {item.details ? (
              <div>
                <p>{item.summary}</p>
                <div className="inline-links">
                  <CaseLink item={item} />
                  <Links item={item} />
                </div>
              </div>
            ) : (
              <div>
                <p>{item.summary}</p>
              </div>
            )}
          </article>
        ))}
      </div>
      <details className="earlier">
        <summary>
          Earlier Java work <Icon name="plus" />
        </summary>
        <p>
          From 2021 to 2023, I contributed to game server plugins at The Region and took on freelance
          commissions. I built administration tools and custom commands in Java using the Spigot API.
        </p>
      </details>
    </section>
  )
}

function Projects() {
  return (
    <section className="field-section" id="projects">
      <Heading section="2">Selected projects</Heading>
      <div className="field-projects">
        {projects.map((item, i) => (
          <article key={item.slug}>
            <a className="print-link" href={casePath(item)}>
              <Print index={i} />
              <h3>
                {item.name} <Icon name="upRight" size={22} />
              </h3>
            </a>
            <p>{item.summary}</p>
            <div className="inline-links">
              <CaseLink item={item} />
              {item.links && (
                <a
                  href={item.links.at(-1)[1]}
                  className="text-link"
                  aria-label={'View ' + item.name + ' on GitHub'}
                >
                  GitHub <Icon name="upRight" size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Home() {
  return (
    <div className="wrap">
      <Intro />
      <Experience />
      <Projects />
      <section className="field-section" id="about">
        <Heading section="3">Beyond the work</Heading>
        <Story />
      </section>
    </div>
  )
}
