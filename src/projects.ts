export const github = 'https://github.com/Adityaraj-Gupta-JI';
export const projects = [
  {
    number: '01',
    title: 'TRANSOS',
    discipline: 'GO / SYSTEMS',
    year: 'IN PROGRESS',
    description:
      'Exploring how Windows environment information can be captured and translated into Linux-oriented configuration artifacts. Native Linux application is future work.',
    href: `${github}/TransOS`,
    skin: 'acid',
    question: 'Can a machine environment be described in a way another system can understand?',
    approach:
      'Capture Windows environment details and translate them into portable configuration artifacts.',
    boundary: 'Native Linux apply is not implemented.',
  },
  {
    number: '02',
    title: 'RESOLVEX',
    discipline: 'COMPUTATION',
    year: 'RESEARCH',
    description:
      'A research plan for proof-guided investigations into Post Correspondence Problem instances and program termination, with the limits of decidability kept in view.',
    href: `${github}/ResolveX-Research`,
    skin: 'pink',
    question: 'Where does computational proof stop being possible?',
    approach:
      'Investigate PCP instances and termination questions through proposed residual-state searches and proof techniques.',
    boundary: 'Solver engines and benchmarks are not implemented or validated.',
  },
  {
    number: '03',
    title: 'SUBSTRATA',
    discipline: 'TYPESCRIPT / DATA',
    year: 'EXPERIMENTAL',
    description: 'Exploring multitenant data architecture and developer-facing database tooling.',
    href: `${github}/SubStrata-Engine`,
    skin: 'blue',
    question: 'How flexible can data structures be without hiding their costs?',
    approach: 'Explore multitenant data models and developer-facing database tools.',
    boundary: 'The workspace is experimental. Production readiness has not been established.',
  },
  {
    number: '04',
    title: 'NOVACHAIN',
    discipline: 'JAVASCRIPT / WEB3',
    year: 'PROTOTYPE',
    description:
      'A browser-based environment for exploring blockchain and consensus concepts through interaction.',
    href: `${github}/NovaChain`,
    skin: 'orange',
    question: 'Can complex blockchain ideas become understandable through interaction?',
    approach: 'Build a browser-based environment for exploring blockchain and consensus behavior.',
    boundary: 'Educational prototype, not a live financial network.',
  },
];
