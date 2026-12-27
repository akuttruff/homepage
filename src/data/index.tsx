import React from 'react';
import { Link } from 'react-router-dom';
import { ClojureVideo, GraphQLVideo } from '../media';
import {
  jamaLogo,
  littleBirdLogo,
  renewLogo,
  skywardLogo,
  zendeskLogo,
  violinPhoto,
  flightInsightsPhoto,
} from '../img';

export interface RouteType {
  link: string;
  title: string;
}

const routes: RouteType[] = [
  {
    link: '/home',
    title: 'Home',
  }, {
    link: '/work',
    title: 'Work',
  }, {
    link: '/software',
    title: 'Software',
  }, {
    link: '/music',
    title: 'Music',
  }, {
    link: '/knitting',
    title: 'Knitting',
  },
];

export interface SocialLinkType {
  url: string;
  /** What the link is called, since it shows only an icon. */
  label: string;
  icon: React.ReactNode;
}

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-linkedin" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-github" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const socialLinks: SocialLinkType[] = [
  {
    url: 'https://github.com/akuttruff',
    label: 'GitHub',
    icon: <GithubIcon />,
  }, {
    url: 'https://www.linkedin.com/in/amiekuttruff/',
    label: 'LinkedIn',
    icon: <LinkedinIcon />,
  },
];

export interface EducationDetailType {
  schoolLink: string;
  school: string;
  subject: string;
}

const educationDetails: EducationDetailType[] = [
  {
    schoolLink: 'https://www.tufts.edu',
    school: 'Tufts University',
    subject: '— B.A. International Letters and Visual Studies (2009)',
  }, {
    schoolLink: 'https://www.uni-tuebingen.de/',
    school: 'Universität Tübingen',
    subject: '— German Studies (2005)',
  },
];

/** Shown on Home and in the resume's contact line. */
export const email = 'amie.kuttruff@gmail.com';

export const summary: { paragraphs: React.ReactNode[] } = {
  paragraphs: [
    "I'm a senior software engineer focused on platform engineering. I build the secure foundations that applications depend on, from access control and API schemas to large-scale data migrations and shared UI libraries. Across the stack, I've modernized legacy codebases in TypeScript, React, Ruby, Java, and Clojure.",
    <>
      Outside my work at <Link to="/work">Zendesk</Link>, I write{' '}
      <Link to="/software">open-source software</Link> and self-host it on my Mac Studio via Tailscale.
      I also <Link to="/knitting">knit</Link>, and <Link to="/music">play the violin</Link>.
    </>,
    <>
      You can reach me at <a href={`mailto:${email}`}>{email}</a>.
    </>,
  ],
};

export interface MusicDetailsType {
  title: string;
  description: string;
  img: string;
  performances: PerformanceType[];
}

export interface PerformanceType {
  title: string;
  url: string;
  /** Where and when, in a line of grey under the title. */
  venue: string;
  date: string;
  description: string;
}

const musicDetails: MusicDetailsType = {
  title: 'Music',
  description: 'I\'m a classical violinist drawn to performance art and collaborations with dancers and sound artists.',
  img: violinPhoto,
  performances: [
    {
      title: 'Interval / Habitat',
      url: 'https://www.oregoncontemporary.org/chiara-giovando-show-4',
      venue: 'Disjecta, Portland, OR',
      date: 'November 20, 2015',
      description: 'Byron Westbrook\'s installation of light and multi-channel sound, curated by Chiara Giovando, hosted four evenings of performances. I played in a string trio with Justin Smith and Patti King on the second night, Ensembles.',
    },
  ],
};

export interface TalkDetailType {
  title: string;
  talkSrc: string;
  location: string;
  summaryId: string;
  summary: string;
  talkComponent: React.ReactNode;
}

const talkDetails: TalkDetailType[] = [
  {
    title: 'Deepen and Diversify the Clojure Community with Junior Engineers',
    talkSrc: 'https://2016.clojurewest.org/speakers#akuttruff',
    location: 'Clojure/West 2016 · Seattle, WA',
    summaryId: 'clojure-summary',
    summary: 'The simplicity of the Clojure language and the supportive, collaborative spirit of its community played a pivotal role in my success as a junior engineer. I felt frustrated with cryptic \'method_missing\' stack traces in my first years of programming, and Clojure reshaped the way I saw code and data. This talk examines elements of the language that help and hinder newcomers, ways in which teams can better support junior developers, and how companies can create value by investing in upcoming talent.',
    talkComponent: <ClojureVideo />,
  }, {
    title: 'Schema-Driven Development with GraphQL and React Apollo',
    talkSrc: 'https://renewfinancial.com/government',
    location: 'Renew Financial 2018 · Portland, OR',
    summaryId: 'graphql-summary',
    summary: 'GraphQL is a query language and server-side runtime for processing queries and mutations of data. It\'s language-agnostic, and allows you to define your own type system. With GraphQL, the shape of your query matches the shape of your response data, without the over- or under-fetching of data that you get with REST APIs. Combined with React Apollo, GraphQL is a breath of fresh air for the full-stack development landscape.',
    talkComponent: <GraphQLVideo />,
  },
];

export interface ProjectDetailType {
  title: string;
  url: string;
  /** The language and main tools, in a line of grey after the name. */
  stack: string;
  /** Plain text, or text with links in it. */
  blurb: React.ReactNode;
}

const projectDetails: ProjectDetailType[] = [
  {
    title: 'minimal-mcp-deep-research',
    url: 'https://github.com/akuttruff/minimal-mcp-deep-research',
    stack: 'TypeScript, MCP',
    blurb: 'A security-first MCP server for web research, with guards against prompt injection and SSRF.',
  }, {
    title: 'LM Chat',
    url: 'https://github.com/akuttruff/lm-chat',
    stack: 'TypeScript, React, MCP',
    blurb: 'A self-hosted alternative to cloud chatbots for phones, powered by LLMs on a home computer.',
  }, {
    title: 'Weft',
    url: 'https://github.com/akuttruff/weft',
    stack: 'Rust, MCP',
    blurb: 'A coding agent for the terminal that routes each task to the local model best suited for it.',
  }, {
    title: 'Whetstone',
    url: 'https://github.com/akuttruff/whetstone',
    stack: 'TypeScript, React',
    blurb: 'Algorithm practice with code reviews and on-demand hints from an open-weights model.',
  }, {
    title: 'Cairn',
    url: 'https://github.com/akuttruff/cairn',
    stack: 'TypeScript, React, SQLite',
    blurb: 'A nutrition log and training planner that adapts to your progress with a built-in coach.',
  },
];

export interface WorkDetailType {
  img: string;
  alt: string;
  companyUrl: string;
  company: string | null;
  timeRange: string;
  title: string;
  descriptionItems: React.ReactNode[];
}

/** A link to one of Zendesk's pages about a feature, opening in a new tab. */
const zd = (href: string, text: string): React.ReactNode => (
  <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
);

const workDetails: WorkDetailType[] = [
  {
    img: zendeskLogo,
    alt: 'Zendesk logo',
    companyUrl: 'https://www.zendesk.com',
    company: 'ZENDESK',
    timeRange: 'Aug 2021 – present',
    title: 'Senior Software Engineer',
    descriptionItems: [
      <>
        Led the extension of role-based permissions for {zd('https://support.zendesk.com/hc/en-us/articles/5914453843994', 'custom objects')}
        {' '}to {zd('https://support.zendesk.com/hc/en-us/articles/6034260247066', 'light agents and contributors')},
        {' '}giving companies control over what each support role can see and change
      </>,
      <>
        Set the technical direction for {zd('https://support.zendesk.com/hc/en-us/articles/11599114716570-Announcing-field-level-permissions-for-custom-objects', 'field-level permissions')},
        {' '}and extended the Scala permissions service to support end-user access across every type of data
      </>,
      <>
        Built {zd('https://support.zendesk.com/hc/en-us/articles/10689819118746-Defining-parent-child-relationships-for-custom-objects#topic_sl2_2kf_2jc', 'roll-up fields')},
        {' '}which total or count a record&apos;s related records, across the Rails data model and the React admin UI
      </>,
      <>
        Created the export experience that lets customers move
        {' '}{zd('https://developer.zendesk.com/documentation/custom-data/custom-objects/migrating/introduction/', 'legacy custom objects')}
        {' '}to the new version before the old one is retired
      </>,
      'Implemented filtering of record search fields by each ticket\'s context, across the Java GraphQL API and the agent and help center interfaces',
      'Contributed to the shared field-management React component library used across Zendesk',
    ],
  }, {
    img: skywardLogo,
    alt: 'Skyward logo',
    companyUrl: 'https://techcrunch.com/2017/02/16/verizon-buys-skyward-a-drone-operations-company/',
    company: 'SKYWARD',
    timeRange: 'Jul 2018 – Aug 2021',
    title: 'Senior Front End Engineer',
    descriptionItems: [
      'Implemented OAuth single sign-on for the Skyward Cloud Platform',
      'Led the migration of the Skyward Cloud Platform from AngularJS to React/Redux, improving performance and maintainability for a commercial drone operations platform at scale',
      'Architected new features with React hooks and Apollo Client, and optimized state management for large-scale data visualizations',
      'Implemented comprehensive unit and E2E test coverage for the frontend',
      'Improved the CI/CD pipeline and established coding standards adopted across the frontend team',
    ],
  }, {
    img: renewLogo,
    alt: 'Renew Financial logo',
    companyUrl: 'https://renewfinancial.com/',
    company: 'RENEW FINANCIAL',
    timeRange: 'Oct 2017 – Jun 2018',
    title: 'Software Engineer II',
    descriptionItems: [
      'Migrated Renew Financial UI from AngularJS to React/Redux with TypeScript, delivering a responsive experience across mobile and desktop',
      'Built a reusable component library with Storybook, used across product teams, and drove adoption of TypeScript strict mode and Jest test coverage',
      'Optimized the build pipeline and automated E2E testing with Cypress, shortening release cycles',
    ],
  }, {
    img: jamaLogo,
    alt: 'Jama Software logo',
    companyUrl: 'https://www.jamasoftware.com',
    company: 'JAMA SOFTWARE',
    timeRange: 'Feb 2016 – Oct 2017',
    title: 'Software Engineer',
    descriptionItems: [
      'Developed autoscaled microservices on AWS ECS with Java and Spring Boot, and built the automated CI/CD pipelines behind them',
      'Refactored Jama\'s legacy codebase from Java/EXT.js to React/Redux with TypeScript, improving performance and maintainability of the requirements-management product',
      'Implemented requirements-management UI features and established unit test coverage for the frontend',
    ],
  }, {
    img: littleBirdLogo,
    alt: 'Little Bird logo',
    companyUrl: 'https://techcrunch.com/2016/11/17/sprinklr-acquires-littlebird-a-tool-for-finding-experts-on-anything-via-twitter',
    company: 'LITTLE BIRD',
    timeRange: 'Jan 2014 – Dec 2015',
    title: 'Software Engineer',
    descriptionItems: [
      'Built network graph analysis software across the stack, with a Ruby on Rails backend, a Clojure/ClojureScript frontend, and a React.js UI',
      'Implemented data visualization features with D3 and Gephi, and built a feature set for the analysis engine backed by PostgreSQL and MongoDB',
      'Created the team\'s automated browser testing framework and established its Git workflow and CI practices',
    ],
  },
];

export {
  routes,
  socialLinks,
  educationDetails,
  musicDetails,
  talkDetails,
  projectDetails,
  workDetails,
};
