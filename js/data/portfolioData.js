/**
 * Pure portfolio configuration data.
 * Open/Closed: add new projects or slides here without touching UI or game logic.
 */
export const SECTIONS = [
  {
    kind: 'project',
    id: 'under-cover-vr',
    pillTitle: 'Under Cover',
    years: 'Jan 2022 - Jul 2023',
    title: 'Under Cover',
    studio: 'Sigtrap Games',
    logo: './assets/logo-undercover.png',
    progressInfo: false,
    officialRole: 'Lead Level Designer',
    equivalentRole: 'UX Designer/Software developer',
    tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)', 'Meta Quest'],
    summary: 'Shipped co-op VR title. Led user experience validation, mentored junior designers, partnered with the Technical Director to scope internal tooling, and paired qualitative playtests with automated bot telemetry.',
    contributions: [
      'Ran usability playtests, interviews, surveys & readability validation',
      'Analysed automated bot telemetry to tune difficulty & user flow',
      'Scoped bespoke internal workflow tools with Technical Director',
      'Implemented state-driven boss & interaction logic in Unity (.NET)',
      'Performance profiling & optimisation for Meta Quest hardware',
      'Led & mentored junior designers; maintained UX standards'
    ],
    media: [
      {
        type: 'video',
        videoId: 'YHbopImfz6Y',
        label: 'Trailer'
      }
    ],
    recommendations: [
      {
        quote: 'Mitchel exhibited exceptional leadership skills by mentoring junior designers and spearheading crucial improvements in our project workflows.',
        author: 'Gary Ashurst',
        role: 'Art Director, Sigtrap Games',
        avatar: './assets/rec-gary.jpg'
      },
      {
        quote: 'Whilst completing his own tickets, Mitchel steadily always had time, no matter what, to help me and other juniors + put out fires if need be.',
        author: 'Danté Smith',
        role: 'Jr. Designer, Sigtrap Games',
        avatar: './assets/rec-dante.jpg'
      },
      {
        quote: 'He would always be approachable and would find time for any technical/tooling questions, and was an invaluable aid organising, scripting and implementing dialogue.',
        author: 'Tom Bennett',
        role: 'Sound Designer, Sigtrap Games',
        avatar: './assets/rec-tom.jpg'
      },
      {
        quote: 'Patient, loves working in a group and has the ability to communicate well and invests time in teaching so I learn a lot from him.',
        author: 'Irene Marina Barbe',
        role: 'Jr. Designer, Sigtrap Games',
        avatar: './assets/rec-irene.jpg'
      }
    ]
  },
  {
    kind: 'project',
    id: 'mafia-de',
    pillTitle: 'Mafia: DE',
    years: 'Jan 2019 - Sep 2020',
    title: 'Mafia: Definitive Edition',
    studio: 'Hangar 13 (Take-Two)',
    logo: './assets/logo-hangar13.png',
    progressInfo: false,
    officialRole: 'World Designer',
    equivalentRole: 'UX Designer/Software developer',
    tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Proprietary Engine'],
    summary: "Creating a complete remaster of the original Mafia, I worked on several locations in the expansive world before taking design ownership of Salieri's Bar, implementing features, NPC interactions, dialogue, and collectibles.",
    contributions: [
      "End-to-end UX & technical ownership of Salieri's Bar central hub",
      'Implemented state-driven NPC interactions, events & mission hooks',
      'Validated player wayfinding, navigation readability & cognitive load',
      'Applied bespoke scripted solutions for open-world management',
      'Resolved cross-discipline QA bugs',
      'Collaborated daily with engineers, animators & environment teams'
    ],
    media: [
      { type: 'video', videoId: '3a5cqV8PUQs', label: 'Trailer' }
    ],
    recommendations: [
      {
        quote: 'I have learned to depend on his keen design mind and his ability to quickly absorb new knowledge and effectively apply his skills to level design, scripting, prototyping, and bug fixing.',
        author: 'Adam Rozycki',
        role: 'Lead Design, Hangar 13',
        avatar: './assets/rec-adam.jpg'
      }
    ]
  },
  {
    kind: 'project',
    id: 'zombie-army-vr',
    pillTitle: 'Zombie Army: VR',
    years: 'Oct 2023 - Feb 2024',
    title: 'Zombie Army: VR',
    studio: 'XR Games',
    logo: './assets/logo-zombiearmy.jpg',
    progressInfo: false,
    officialRole: 'Sr. Level Designer',
    equivalentRole: 'UX Designer/Software developer',
    tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)', 'VR'],
    summary: 'Short-term contract with XR Games to brush up level design, creating new content as well as improving existing levels. Push combat design forward with bespoke events and encounters. Took opportunity to collaborate with tools programmers to expand and streamline error-prone design tool set.',
    contributions: [
      'Audited and overhauled user flow, wayfinding and pacing, syncing two players in a multiplayer environment',
      'Partnered with Unity (.NET) developers to expand & streamline internal tools',
      'Standardised reusable, visually clear templated workflows to speed up implementation',
      'Scripted state-based encounters, challenges & audio/progress triggers'
    ],
    media: [
      { type: 'video', videoId: 'cNHmdPCmt9Q', label: 'Trailer' }
    ],
    recommendations: [
      {
        quote: 'When Mitchel joined our project, he quickly adapted to the design tools I had developed, requiring minimal onboarding and swiftly implementing effective level design solutions.',
        author: 'Luca De Simone',
        role: 'Sr. Unity Developer, XR Games',
        avatar: './assets/rec-luca.jpg'
      }
    ]
  },
  {
    kind: 'nda-group',
    id: 'nda-rd-work',
    pillTitle: 'Smaller R&D',
    title: 'NDA projects without examples',
    intro: 'Recent UX research, A/B testing, rapid prototyping, and systems architecture work conducted under non-disclosure agreements. Due to NDA, presented as summaries and recommendations.',
    cards: [
      {
        title: 'Linx Interactive',
        titleBold: 'Linx Interactive',
        titleRest: 'Pizza Panic! & Unannounced Prototypes',
        studio: 'Linx Interactive',
        years: '2025 - 2026',
        logo: null,
        officialRole: 'Sr. Game Designer',
        equivalentRole: 'UX Designer/Software developer',
        tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)'],
        summary: 'Refactored and balanced scoring and upgrade systems based on testing data, designed tutorial telemetry tracking plans, and ran internal A/B testing on unannounced prototypes to measure readability and engagement of users.',
        contributions: [
          'Designed & ran internal A/B tests on unannounced prototypes for onboarding & readability',
          'Authored tutorial data-tracking plans & demographic user personas for game-difficulty testing',
          'Slowly standardised prototyping tooling to increase pace of next prototypes',
          'Explored LLM-integrated tools, workflows, and platform interactions with major client'
        ]
      },
      {
        title: 'Shiny Dynamics Unannounced IP',
        titleBold: 'Shiny Dynamics',
        titleRest: 'Unannounced IP',
        studio: 'Shiny Dynamics',
        years: 'Feb 2024 - Oct 2024',
        logo: './assets/logo-shiny.jpg',
        officialRole: 'Lead Game Designer',
        equivalentRole: 'UX Designer/Software developer',
        tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 5'],
        summary: 'Joined recent startup Shiny Dynamics in making their first IP. Rapidly explored, prototyped, and documented mechanical and genre approaches, while researching market and players and crafting a fitting setting and backdrop.',
        contributions: [
          'Led design production & authored core product design, including mechanical systems and UX specifications',
          'Ran rapid concept-to-prototype cycles in Unreal Engine 5, between show & tells',
          'Conducted market & player demographic research to guide product direction',
          'Established repeatable design standards and cross-team documentation'
        ]
      },
      {
        title: 'Hangar 13 Unannounced Project (Cancelled)',
        titleBold: 'Hangar 13',
        titleRest: 'Unannounced Project (Cancelled)',
        studio: 'Hangar 13 (Take-Two)',
        years: 'Sep 2020 - Nov 2021',
        logo: './assets/logo-hangar13.png',
        officialRole: 'World Designer',
        equivalentRole: 'UX Designer/Software developer',
        tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Proprietary Engine'],
        summary: 'Owned multiple interactive locations and encounter systems from wireframe blockout through near-final director sign-off prior to Take-Two cancelling the unannounced project.',
        contributions: [
          'Owned end-to-end spatial wireframing & challenge implementation',
          'Scripted interactive state logic & environmental changing problem-solving challenges',
          'Maintained proper flow between open-world and local states, and encounters',
          'Paired directly with environment & engineering teams through sign-off'
        ],
        todoNote: null
      }
    ],
    recommendations: [
      {
        quote: 'Whether an entire level or a simple mechanic, it would always be grounded in a bedrock of the project. As a lead he sets strong, clear expectations and goals.',
        author: 'Pip Simms',
        role: 'Narrative Designer, Shiny Dynamics',
        avatar: './assets/rec-pip.jpg'
      },
      {
        quote: 'His designs were always sound, structured, clear and fun. He has all the theoretical and practical knowledge of a great designer.',
        author: "Andrea D'Acunzo",
        role: 'Sr. Game Designer, Shiny Dynamics',
        avatar: './assets/rec-andrea.jpg'
      },
      {
        quote: 'A great designer with a careful eye for details and loads of creativity. Highly recommended!',
        author: 'Ronny Reber',
        role: 'Co-founder, Shiny Dynamics',
        avatar: './assets/rec-ronny.jpg'
      },
      {
        quote: 'Mitchel is a great developer to work with, I personally cant recommend enough, an asset to any studio.',
        author: 'Phil Irving',
        role: 'Art Director, Shiny Dynamics',
        avatar: './assets/rec-phil.jpg'
      }
    ]
  },
  {
    kind: 'project',
    id: 'grip-combat-racing',
    pillTitle: 'GRIP',
    years: '2015 (~1 Year)',
    title: 'GRIP: Combat Racing',
    studio: 'Caged Element · Breda University',
    logo: './assets/logo-cagedelement.png',
    progressInfo: false,
    officialRole: 'Technical Designer',
    equivalentRole: 'UX Designer/Software developer',
    tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
    summary: 'University collaboration with Caged Element in my third year. my role was to engineer user feedback and telegraph systems, interactive destructible events, and reusable Blueprint prefabs for the wider design team.',
    contributions: [
      'Built reusable UE4 Blueprint prefabs to accelerate team implementation',
      'Scripted real-time player feedback systems & custom HLSL/material shaders',
      'Connecting technical solutions bridging art special effects assets and gameplay systems'
    ],
    media: [
      { type: 'video', videoId: 'rP8vMGK9wdA', label: 'Trailer' }
    ],
    recommendations: []
  },
  {
    kind: 'project',
    id: 'personal-archive',
    pillTitle: 'Archive',
    years: 'Breda University',
    title: 'Foundations & Archival Projects',
    studio: 'Breda University of Applied Sciences',
    logo: './assets/logo-buas.png',
    progressInfo: true,
    officialRole: 'BSc Creative Media & Game Technologies',
    equivalentRole: 'UX Designer/Software developer',
    tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)', 'Unreal Engine 4'],
    summary: 'Archival modular spatial kits, RTS onboarding UX studies, and scripting fundamentals (C#, Lua, UE4 Blueprint).',
    contributions: [
      'Modular spatial architecture & metric standardisation',
      'RTS onboarding & tutorial UX group project',
      'Scripting fundamentals in C#, Lua, and UE4 Blueprint'
    ],
    media: [
      {
        type: 'video',
        videoId: 'FEObpcabgEA',
        label: 'Reel',
        info: {
          officialRole: 'BSc Creative Media & Game Technologies',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)', 'Unreal Engine 4'],
          summary: 'Modular level blockset, assets, and design. Fan level based of "Dishonored", an action stealth game set in industrial 19th century England.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-02-mockup.jpg',
        alt: 'Spatial wireframe mockup for tunnel layout',
        label: 'Wireframe Layout',
        info: {
          officialRole: 'Spatial Wireframing & Navigation Flow',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: 'Mockup level-sketch with multi-path traversal and verticality.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-03-scoped-kit.png',
        alt: 'Reduced scope pass for modular kit',
        label: 'Scope Optimisation',
        info: {
          officialRole: 'Scope & Asset Optimisation',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: 'Vertical slice selection: a section chosen to recreate in full to validate direction before investing a large timeframe in the project.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-01-tunnel-kit.png',
        alt: 'Dishonored-inspired modular tunnel kit',
        label: 'Modular Kit',
        info: {
          officialRole: 'Modular Spatial Architecture',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: 'Modular tunnel kit designed around standardised metrics for rapid layout iteration, and later expansion.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-04-rts-tutorial.png',
        alt: 'Group project: RTS onboarding tutorial',
        label: 'RTS Onboarding UX',
        info: {
          officialRole: 'Onboarding UX - RTS Group Project',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unity (.NET)'],
          summary: 'Structured tutorial level flow and visual feedback for user, for a real-time strategy game. Made in a short time with a team of 4.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-05-study1.png',
        alt: 'Wayfinding and lighting study',
        label: 'Study 01',
        info: {
          officialRole: 'Wayfinding & Visual Hierarchy Study',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: '3D and architectural silhouette readability study for Breda University.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-06-study2.png',
        alt: 'Spatial framing study',
        label: 'Study 02',
        info: {
          officialRole: 'Spatial Framing Study',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: '3D environmental study exercise for Breda University'
        }
      },
      {
        type: 'image',
        src: './assets/archive-07-study3.png',
        alt: 'Scene composition study',
        label: 'Study 03',
        info: {
          officialRole: 'Scene Readability Study',
          equivalentRole: 'UX Designer/Software developer',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: 'Early 3D and silhouette readability project for Breda University.'
        }
      },
      {
        type: 'image',
        src: './assets/archive-08-study4.png',
        alt: 'Archival environment layout study',
        label: 'Study 04',
        info: {
          officialRole: 'Archival Layout Study',
          equivalentRole: 'Unreal Engine 4',
          tags: ['UX', 'Systems', 'Interaction', 'Tooling', 'Unreal Engine 4'],
          summary: 'Early 3D composition study from Breda University.'
        }
      }
    ],
    recommendations: []
  }
];
