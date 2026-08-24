/**
 * data/skills.js
 * All skill data consumed by js/components/skills-grid.js
 * and js/components/skills-progress.js
 */
window.SKILLS_DATA = [
  // ── Frontend ──────────────────────────────────────────
  { id:'html',       name:'HTML5',       category:'frontend', level:'Expert',       percent:95, icon:'assets/icons/html5.svg' },
  { id:'css',        name:'CSS3',        category:'frontend', level:'Expert',       percent:92, icon:'assets/icons/css3.svg' },
  { id:'javascript', name:'JavaScript',  category:'frontend', level:'Expert',       percent:90, icon:'assets/icons/javascript.svg' },
  { id:'typescript', name:'TypeScript',  category:'frontend', level:'Advanced',     percent:82, icon:'assets/icons/typescript.svg' },
  { id:'react',      name:'React',       category:'frontend', level:'Advanced',     percent:88, icon:'assets/icons/react.svg' },
  { id:'nextjs',     name:'Next.js',     category:'frontend', level:'Intermediate', percent:75, icon:'assets/icons/nextjs.svg' },
  { id:'tailwind',   name:'Tailwind',    category:'frontend', level:'Advanced',     percent:85, icon:'assets/icons/tailwind.svg' },
  { id:'sass',       name:'Sass/SCSS',   category:'frontend', level:'Advanced',     percent:80, icon:'assets/icons/sass.svg' },

  // ── Backend ───────────────────────────────────────────
  { id:'nodejs',     name:'Node.js',     category:'backend',  level:'Advanced',     percent:82, icon:'assets/icons/nodejs.svg' },
  { id:'express',    name:'Express.js',  category:'backend',  level:'Advanced',     percent:80, icon:'assets/icons/express.svg' },
  { id:'mongodb',    name:'MongoDB',     category:'backend',  level:'Intermediate', percent:72, icon:'assets/icons/mongodb.svg' },
  { id:'postgresql', name:'PostgreSQL',  category:'backend',  level:'Intermediate', percent:68, icon:'assets/icons/postgresql.svg' },
  { id:'python',     name:'Python',      category:'backend',  level:'Intermediate', percent:65, icon:'assets/icons/python.svg' },
  { id:'graphql',    name:'GraphQL',     category:'backend',  level:'Intermediate', percent:60, icon:'assets/icons/graphql.svg' },

  // ── Tools ─────────────────────────────────────────────
  { id:'git',        name:'Git',         category:'tools',    level:'Expert',       percent:92, icon:'assets/icons/git.svg' },
  { id:'github',     name:'GitHub',      category:'tools',    level:'Expert',       percent:90, icon:'assets/icons/github.svg' },
  { id:'docker',     name:'Docker',      category:'tools',    level:'Intermediate', percent:65, icon:'assets/icons/docker.svg' },
  { id:'vscode',     name:'VS Code',     category:'tools',    level:'Expert',       percent:95, icon:'assets/icons/vscode.svg' },
  { id:'webpack',    name:'Webpack',     category:'tools',    level:'Intermediate', percent:70, icon:'assets/icons/webpack.svg' },
  { id:'jest',       name:'Jest',        category:'tools',    level:'Intermediate', percent:72, icon:'assets/icons/jest.svg' },

  // ── Design ────────────────────────────────────────────
  { id:'figma',      name:'Figma',       category:'design',   level:'Advanced',     percent:80, icon:'assets/icons/figma.svg' },
  { id:'photoshop',  name:'Photoshop',   category:'design',   level:'Intermediate', percent:60, icon:'assets/icons/photoshop.svg' },
];

/** Skills shown in the progress bar section */
window.SKILLS_FEATURED = ['javascript','react','nodejs','css','typescript','figma'];
