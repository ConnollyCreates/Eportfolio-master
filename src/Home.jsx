import { work, site, projects } from './data/portfolio'
import { Icon, ProfileLinks, CaseLink, Links, Story } from './components/Common'
import Pipeline from './components/Pipeline'

export function Brand() {
  return (
    <>
      <svg width="34" height="37" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <path d="m32 5 26 14-26 14L6 19Zm-20 23 20 11 20-11 6 4-26 14L6 32Zm0 13 20 11 20-11 6 4-26 14L6 45Z" />
      </svg>
      <span>
        GC<span className="brand-rule">/</span>
        <small>Engineering</small>
      </span>
    </>
  )
}

function Intro() {
  return (
    <div className="relay-hero wrap">
      <section aria-labelledby="identity" className="relay-intro">
        <p className="kicker">
          <span className="slashes" aria-hidden="true" />
          Backend & infrastructure
        </p>
        <h1 id="identity">
          Gabriel <br />
          Connolly<span>.</span>
        </h1>
        <p className="relay-lede">
          I’m a software engineer who builds queue workers, payment flows and APIs. I co-founded{' '}
          <strong>Salt32</strong> and spent two summers at <strong>Wells Fargo</strong>.
        </p>
        <p className="relay-school">
          UCF Computer Science <span>/</span> May 2027
        </p>
        <div className="relay-actions">
          <a href="/resume/" className="button">
            View résumé <Icon name="upRight" size={17} />
          </a>
          <ProfileLinks compact />
          <a href={'mailto:' + site.email} className="mobile-contact" aria-label="Email Gabriel">
            <Icon name="mail" size={22} />
          </a>
        </div>
      </section>
      <Pipeline />
    </div>
  )
}

function SectionTitle({ label, number }) {
  return (
    <div className="relay-title">
      <span className="kicker">/ 0{number}</span>
      <h2>{label}</h2>
    </div>
  )
}

function Experience() {
  return (
    <section className="wrap relay-section" id="experience">
      <SectionTitle label="Experience" number={1} />
      <div>
        {work.map((item) => (
          <article key={item.slug} className="relay-job">
            <div className="job-meta">
              <p>{item.period}</p>
              <h3>{item.name}</h3>
              <div>{item.role}</div>
            </div>
            <div>
              {item.details ? (
                <>
                  <p>{item.summary}</p>
                  <p className="tools">{item.tools}</p>
                  <div className="inline-links">
                    <CaseLink item={item} />
                    <Links item={item} />
                  </div>
                </>
              ) : (
                <p>{item.summary}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="wrap relay-section" id="projects">
      <SectionTitle label="Selected builds" number={2} />
      <div className="projects-list">
        {projects.map((item, i) => (
          <article key={item.slug}>
            <p className="tools">
              {item.role} <span>/</span> {item.date}
            </p>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <details>
              <summary>
                {
                  [
                    'What if the customer returns before the webhook?',
                    'How I handled stale results',
                    'How we planned outreach',
                  ][i]
                }
                <Icon name="plus" size={18} />
              </summary>
              <p>{item.details[i === 2 ? 1 : 2][1]}</p>
            </details>
            <div className="inline-links">
              <CaseLink item={item} />
              <Links item={item} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Intro />
      <div className="quick-facts">
        <div className="wrap">
          {[
            ['50–65%', 'Lower load times in internal tests', 'Wells Fargo', '/work/wells-fargo/'],
            ['3 queues', 'Retry-safe AWS scan pipeline', 'Salt32', '/work/salt32/'],
            [
              '15 paying users',
              'Stripe checkout and report delivery',
              'StackRoast',
              '/work/stackroast/',
            ],
          ].map(([num, desc, label, href]) => (
            <a key={label} href={href}>
              <span className="kicker">
                {label} <Icon name="upRight" size={16} />
              </span>
              <strong>{num}</strong>
              <span>{desc}</span>
            </a>
          ))}
        </div>
      </div>
      <Experience />
      <Projects />
      <section className="wrap relay-about" id="about">
        <SectionTitle label="About me" number={3} />
        <Story />
      </section>
    </>
  )
}
