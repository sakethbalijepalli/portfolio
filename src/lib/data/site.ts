export const site = {
  url: 'https://sakethbalijepalli.com',
  name: 'Saketh Balijepalli',
  role: 'Backend engineer',
  email: 'sakethb2@gmail.com',
  resume: '/Saketh-Balijepalli-Resume.pdf',
  description:
    'Senior backend engineer in Hyderabad, India, working in Java and Spring Boot. Helped cut p99 latency by 50 to 60% on a US lending platform. Try working models of his projects.',
  links: [
    { label: 'GitHub', href: 'https://github.com/sakethbalijepalli' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sakethbalijepalli/' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/sakethbalijepalli/' },
    { label: 'X', href: 'https://x.com/saketh_b98' },
    { label: 'Instagram', href: 'https://instagram.com/saketh_balijepalli' },
    { label: 'Discord', href: 'https://discord.com/users/312264899843588096' }
  ]
};

export type Job = { when: string; where: string; role: string; text: string[] };

export const jobs: Job[] = [
  {
    when: 'October 2026 to now',
    where: 'Terac',
    role: 'Software engineering task author, AI coding evaluations',
    text: [
      'I write the engineering tasks that AI coding agents are measured on. Nine so far, on a React, Bun and SQLite application, covering persistence, authentication, concurrency and crash recovery.',
      'The tasks carry 246 graded acceptance cases, and 26 deliberately broken versions of the code that prove each test catches what it claims to catch.'
    ]
  },
  {
    when: 'October 2025 to now',
    where: 'Independent',
    role: 'Backend and AI engineering',
    text: ['Building SpaceBook and a multi-agent system, both below, and contributing to open source.']
  },
  {
    when: 'August 2024 to September 2025',
    where: 'Career break',
    role: 'UPSC civil services preparation',
    text: ['A full year studying governance, economics and public policy for India’s national civil services exam.']
  }
];

export const earlier: Job[] = [
  {
    when: 'August to November 2020',
    where: 'IntentBI',
    role: 'Java developer, contract',
    text: ['Connected social media APIs, including Facebook, Twitter and LinkedIn, to an analytics dashboard.']
  },
  {
    when: '2015 to 2019',
    where: 'Gitam University',
    role: 'B.Tech, computer science',
    text: ['Final-year project on secure deduplication of encrypted cloud storage.']
  }
];

export const merged = [
  {
    repo: 'GitLab',
    text: 'Removed a dead alert for the default Duo namespace.',
    ref: 'gitlab-org/gitlab !259456',
    date: 'October 2026',
    href: 'https://gitlab.com/gitlab-org/gitlab/-/merge_requests/259456'
  },
  {
    repo: 'CQEngine Next',
    text: 'Made the build fail when line coverage drops below 80%.',
    ref: 'MSaifAsif/cqengine-next #51',
    date: 'November 2026',
    href: 'https://github.com/MSaifAsif/cqengine-next/pull/51'
  },
  {
    repo: 'Data Loader',
    text: 'Moved ObjectMapper into Spring configuration and injected it.',
    ref: 'Stock-Trading/data-loader-1 #33',
    date: 'September 2026',
    href: 'https://github.com/Stock-Trading/data-loader-1/pull/33'
  }
];

export const small = [
  {
    repo: 'GitLab docs',
    text: 'Corrected the curl examples on the deploy keys page.',
    ref: 'gitlab-org/gitlab !256496',
    date: 'September 2026',
    href: 'https://gitlab.com/gitlab-org/gitlab/-/merge_requests/256496'
  },
  {
    repo: 'KanaDojo',
    text: 'Added a common-mistake entry for people learning Japanese.',
    ref: 'lingdojo/kana-dojo #31456',
    date: 'October 2026',
    href: 'https://github.com/lingdojo/kana-dojo/pull/31456'
  }
];

export const tools = [
  { group: 'Most days', items: 'Java, Spring Boot, Spring Security, SQL, PostgreSQL, MySQL, Docker, Git' },
  { group: 'At work in fintech', items: 'AWS, Jenkins, Maven, Gradle, Liquibase, Redis, JMeter, SonarQube, JUnit, Mockito' },
  { group: 'In projects', items: 'Python, Go, TypeScript, Google ADK, Spring AI, Next.js, SvelteKit, Flyway, Razorpay' }
];
