import { site, notFound, work, projects, cases, education, community } from './data/portfolio'
import { Header, Footer, Links, CaseLink, Icon, ProfileLinks } from './components/Common'
import { Home, Brand } from './Home'
import { theme, links } from './identity'
import CaseExample from './components/CaseExample'

function CaseStudy({ item }) {
  const next = cases[(cases.indexOf(item) + 1) % cases.length]
  const isJob = work.includes(item)
  const photo = {
    'code-for-good': [
      'map',
      'Community outreach prototype with a Texas county map and screening data',
      1100,
      593,
    ],
    'wells-fargo': ['speak-900', 'Gabriel presenting during his Wells Fargo internship', 900, 1200],
    memorai: ['memory', 'MemorAI’s caregiver prototype landing screen', 806, 464],
  }[item.slug]
  return (
    <article className="reading">
      <a className="previous" href={isJob ? '/#experience' : '/#projects'}>
        <Icon name="left" /> Back to {isJob ? 'experience' : 'projects'}
      </a>
      <header>
        <p className="kicker">
          {item.name} <span> / </span> {item.date}
        </p>
        <h1>{item.title}</h1>
        <p className="byline">{item.role} · Gabriel Connolly</p>
        <p className="lede">{item.summary}</p>
        <p className="tools">{item.tools}</p>
        {item.links && (
          <div className="inline-links">
            <Links item={item} />
          </div>
        )}
      </header>
      {photo && (
        <figure className={'read-photo ' + item.slug}>
          <img
            src={'/media/' + photo[0] + '.webp'}
            srcSet={
              item.slug === 'wells-fargo'
                ? '/media/speak-480.webp 480w, /media/speak-660.webp 660w, /media/speak-900.webp 900w, /media/speak-1350.webp 1350w'
                : undefined
            }
            sizes={item.slug === 'wells-fargo' ? '(max-width:900px) 88vw, 800px' : undefined}
            alt={photo[1]}
            width={photo[2]}
            height={photo[3]}
          />
        </figure>
      )}
      <CaseExample slug={item.slug} />
      {item.details.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
      <aside className="next-case">
        <span className="kicker">Up next</span>
        <CaseLink item={next}>
          {next.name} · {next.title}
        </CaseLink>
      </aside>
    </article>
  )
}

function Resume() {
  return (
    <div className="reading resume">
      <div className="resume-actions">
        <a className="previous" href="/">
          <Icon name="left" /> Portfolio
        </a>
        <a className="button" href={site.pdf} download>
          Download PDF <Icon name="download" />
        </a>
      </div>
      <header>
        <p className="kicker">Software engineer · Backend & infrastructure</p>
        <h1>J. Gabriel Connolly</h1>
        <p>{education}</p>
        <div className="inline-links">
          <a className="text-link" href={'mailto:' + site.email}>
            {site.email}
          </a>
          <ProfileLinks />
        </div>
      </header>
      <section>
        <h2>Experience</h2>
        {work.map((item) => (
          <div className="cv-line" key={item.slug}>
            <h3>
              {item.name} <span>{item.period}</span>
            </h3>
            <strong>{item.role}</strong>
            <p>{item.summary}</p>
            {item.details && (
              <>
                <p>
                  {item.slug === 'wells-fargo'
                    ? 'Reduced entitlement calls from five to two per session, resolved 83 security and accessibility findings, and validated 20 API endpoints across two internships.'
                    : 'Used PostgreSQL job keys, three SQS queues and isolated retries to preserve partial results during provider outages.'}
                </p>
                <CaseLink item={item} />
              </>
            )}
          </div>
        ))}
      </section>
      <section>
        <h2>Selected projects</h2>
        {projects.map((item) => (
          <div className="cv-line" key={item.slug}>
            <h3>
              {item.name}
              <span>{item.date}</span>
            </h3>
            <p>{item.summary}</p>
            <p className="tools">{item.tools}</p>
            <div className="inline-links">
              <CaseLink item={item} />
              <Links item={item} />
            </div>
          </div>
        ))}
      </section>
      <section>
        <h2>Leadership</h2>
        {community.map(([name, body]) => (
          <div className="cv-line" key={name}>
            <h3>{name}</h3>
            <p>{body}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Education</h2>
        <p>{education}</p>
        <p>Dean’s List · Bright Futures Florida Academic Scholarship</p>
      </section>
    </div>
  )
}

export function Page({ page, home }) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header home={home} links={links}>
        <Brand />
      </Header>
      <main id="main" tabIndex="-1">
        {home ? (
          <Home />
        ) : page.item ? (
          <CaseStudy item={page.item} />
        ) : page === notFound ? (
          <div className="reading">
            <p className="kicker">404</p>
            <h1>Page not found</h1>
            <a href="/" className="button">
              Return to the portfolio <Icon name="arrow" />
            </a>
          </div>
        ) : (
          <Resume />
        )}
      </main>
      <Footer />
    </>
  )
}

export function Metadata({ page, path, home, noindex }) {
  const url = site.url + path
  const image = site.url + '/social.jpg'
  const person = {
    '@type': 'Person',
    '@id': site.url + '/#gabriel',
    name: site.name,
    alternateName: ['J. Gabriel Connolly', 'Gabe Connolly'],
    url: site.url + '/',
    image: site.url + '/media/head.webp',
    sameAs: [site.github, site.linkedin],
    jobTitle: 'Software Engineer',
    knowsAbout: [
      'Backend engineering',
      'Distributed systems',
      'Java',
      'Spring Boot',
      'Python',
      'PostgreSQL',
      'Amazon Web Services',
    ],
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Central Florida' },
  }
  const data = {
    '@context': 'https://schema.org',
    url,
    name: page.title,
    description: page.description,
    ...(page.item
      ? {
          '@type': 'TechArticle',
          headline: page.item.title,
          author: person,
          about: page.item.name,
          image,
        }
      : { '@type': home ? 'ProfilePage' : 'WebPage', mainEntity: person }),
  }
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="theme-color" content={theme.color} />
      <meta name="author" content={site.name} />
      <meta
        name="robots"
        content={noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}
      />
      {page !== notFound && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={page.item ? 'article' : home ? 'profile' : 'website'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={theme.alt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={theme.alt} />
      <link
        rel="preload"
        href="/fonts/display.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link rel="preload" href="/fonts/body.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      {home && (
        <link rel="preload" href="/fonts/extra.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      )}
      {page !== notFound && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
        />
      )}
    </>
  )
}
