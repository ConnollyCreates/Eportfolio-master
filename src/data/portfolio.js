export const site = {
  url: 'https://gabeconnolly.me',
  name: 'Gabriel Connolly',
  email: 'gconnolly0208@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gabriel-connolly',
  github: 'https://github.com/ConnollyCreates',
  pdf: '/Gabriel-Connolly-Resume.pdf',
}

export const work = [
  {
    slug: 'wells-fargo',
    name: 'Wells Fargo',
    role: 'Software Engineering Intern',
    period: 'Summers 2025 & 2026',
    date: '2025–26',
    title: 'Making an advisor platform faster',
    summary:
      'I helped migrate a .NET annuity platform to Spring Boot and React for a rollout to 20,000+ advisors. Load times fell 50–65% in internal tests.',
    tools: 'Java · Spring Boot · TypeScript · React · SQL',
    details: [
      [
        'Getting to know the system',
        'In summer 2025, I checked 20 REST endpoints with Postman and investigated errors in Splunk. I also compared how teams would deploy and scale services on Cloud Foundry and OpenShift, then presented a 15-page guide to engineering leaders.',
      ],
      [
        'Moving less data',
        'When I returned in 2026, the team was moving an annuity application from .NET to Spring Boot and React. I moved pagination to the server, rewrote SQL queries and added filters so the application could request the records an advisor needed. Database and application load times dropped 50–65% in internal tests. The planned rollout covered more than 20,000 advisors.',
      ],
      [
        'Asking for permissions fewer times',
        'The interface needed to show different actions to different advisors. I reused the existing entitlement cache to build permission-aware views, reducing calls from five to two per session. I used Spring WebClient for nonblocking requests to the service.',
      ],
      [
        'Beyond page speed',
        'I also resolved 83 security and accessibility findings through code changes, dependency updates and UI fixes.',
      ],
    ],
  },
  {
    slug: 'salt32',
    name: 'Salt32',
    role: 'Co-founder & Software Engineer',
    period: 'Apr 2026 – Present',
    date: '2026–present',
    title: 'When one provider stops answering',
    summary:
      'I co-founded Salt32 with my sister. I built the AWS worker pipeline that checks how local businesses appear in answers from four AI assistants.',
    tools: 'Spring Boot · Python · AWS SQS · S3 · PostgreSQL',
    links: [['Visit Salt32', 'https://www.salt32.com/']],
    details: [
      [
        'What a business owner sees',
        'When people ask an AI assistant for a local recommendation, which businesses get mentioned? At Salt32, we measure mentions and citations across four assistants. I built the backend that coordinates the scans and turns separate responses into a report.',
      ],
      [
        'A job can arrive twice',
        'Spring Boot coordinates the scan and Python workers consume jobs across three SQS queues. I gave each job a deterministic key and used PostgreSQL conflict handling so a second delivery can identify work already recorded.',
      ],
      [
        'Making a partial report useful',
        'One slow provider can put a whole report at risk. I isolated provider work and added retries with increasing delays. When one provider stays unavailable, we can return the other results as a partial scan. A missing answer should never be counted as an answer that omitted the business.',
      ],
      [
        'Keeping the queue healthy',
        'I added stalled-job recovery and dead-letter queues for repeated failures. Rate limits and budget checks run before external calls so a retry policy does not silently turn into runaway spending.',
      ],
    ],
  },
  {
    slug: 'oneethos',
    name: 'OneEthos',
    role: 'R&D Intern',
    period: 'Fall 2026',
    date: '2026',
    summary:
      'I joined the R&D team at OneEthos, a fintech company that builds solar financing software for installers and financial institutions.',
    tools: '',
  },
]

export const projects = [
  {
    slug: 'stackroast',
    name: 'StackRoast',
    role: 'Independent project',
    date: 'Jun 2026',
    title: 'Getting a paid report to the right person',
    summary:
      'I built a supplement research app that reached 15 paying users. Its scoring rules are separate from the AI explanations, and each report links back to its sources.',
    tools: 'Next.js · TypeScript · Python · PostgreSQL · Redis · Stripe',
    links: [
      ['Try StackRoast', 'https://trystackroast.com/'],
      ['Source code', site.github + '/stackroast'],
    ],
    details: [
      [
        'The product',
        'With StackRoast, someone can enter the supplements they take, see a preview and purchase a detailed report. I built the flow from the first ingredient search to the private results page.',
      ],
      [
        'Separating the score from the explanation',
        'I wrote Python workers to collect and clean data from more than 60 sources. The initial library covered 157 compounds and 393 references. A rules engine parses doses, normalizes daily amounts and flags interactions. An AI model explains those results separately, so changing the wording does not change the score.',
      ],
      [
        'One payment, one report',
        'A customer can return from checkout before the Stripe webhook arrives. Trusting the redirect would let someone open a report without paying. Waiting on the webhook alone could lock out a customer who already paid. I added a server-side payment check so either path could confirm a purchase.',
      ],
      [
        'Keeping reports private',
        'I protected report access with tokens, validated inputs and used Redis to rate-limit requests. I also scheduled checks for changes to the research behind paid reports.',
      ],
    ],
  },
  {
    slug: 'memorai',
    name: 'MemorAI',
    role: 'Team prototype',
    date: 'Sep 2025',
    title: 'Keeping a name attached to the right face',
    summary:
      'For a caregiver prototype, I built a face-matching API that connects familiar faces to photos, names and spoken memory prompts.',
    tools: 'FastAPI · InsightFace · FAISS · React · Azure Speech',
    links: [['Source code', site.github + '/MemorAI']],
    details: [
      [
        'A familiar face',
        'Our team prototyped a tool for families and caregivers of people with Alzheimer’s. A caregiver could associate photos and memories with a person. My part was building the service that connected a face in the camera view to the right record.',
      ],
      [
        'A reason to say “unknown”',
        'I built enrollment and recognition APIs with FastAPI. I averaged embeddings from three photos for each person and used FAISS to search for similar faces. When a match fell below the similarity threshold, the interface labeled the person as unknown.',
      ],
      [
        'When a response arrives late',
        'Multiple faces could move through the frame as requests were in flight. I added tracking and discarded outdated responses to keep labels aligned with the right faces. A recognized person could bring up a React memory card with photos and spoken prompts through Azure Speech.',
      ],
    ],
  },
  {
    slug: 'code-for-good',
    name: 'Code for Good',
    role: 'JPMorgan Chase hackathon',
    date: 'Oct 2025',
    title: 'Where should a screening van go next?',
    summary:
      'In under 24 hours, our five-person team built a map and planning tools for the Black Heart Association’s community screenings in Texas.',
    tools: 'Next.js · React · Express · Firebase · Gemini',
    details: [
      [
        'One day to build a planning tool',
        'At JPMorgan Chase Code for Good, our five-person team had less than a day to build and demonstrate a platform for the Black Heart Association. The organizers needed a way to plan heart-health outreach across Texas.',
      ],
      [
        'From counties to a route',
        'I worked on a community risk map and spreadsheet tools for tracking screenings. Our prototype paired county-level data with a screening-van route planner so organizers could see where to concentrate their next trip.',
      ],
      [
        'Keeping staff informed',
        'I also added hourly health-policy updates from KFF with Gemini summaries. We presented the prototype at the hackathon.',
      ],
    ],
  },
]

export const cases = [...work, ...projects].filter((item) => item.details)
export const casePath = (item) => '/work/' + item.slug + '/'
export const pages = {
  '/': {
    title: 'Gabriel Connolly | Backend Software Engineer · UCF 2027',
    description:
      'Gabriel Connolly builds backend systems with Java, Python and AWS. Explore two Wells Fargo internships, Salt32 and StackRoast. UCF Computer Science, May 2027.',
  },
  '/resume/': {
    title: 'Gabriel Connolly — Software Engineering Résumé',
    description:
      'Read or download Gabriel Connolly’s résumé, including software engineering work at Wells Fargo, Salt32 and OneEthos and a UCF computer science degree expected May 2027.',
  },
  ...Object.fromEntries(
    cases.map((item) => [
      casePath(item),
      {
        title: item.name + ' · ' + item.title + ' | Gabriel Connolly',
        description: item.summary,
        item,
      },
    ]),
  ),
}

export const community = [
  [
    'Knight Hacks',
    'I led a nine-person outreach team at UCF and helped organize Knight Hacks VIII for 1,024 attendees and 188 projects.',
  ],
  [
    'Theta Chi & the USO',
    'I led nine people in a philanthropy campaign that raised $18,594 for the USO. I also served as secretary, risk manager and scholarship chair.',
  ],
]
export const intro =
  'I got started writing Java plugins for game servers in high school. I learned to test, release and support my code on a server that peaked at over 1,000 concurrent players.'
export const education = 'B.S. in Computer Science, University of Central Florida · Expected May 2027'

export const notFound = {
  title: 'Page not found | Gabriel Connolly',
  description: 'Return to Gabriel Connolly’s software engineering portfolio.',
}
