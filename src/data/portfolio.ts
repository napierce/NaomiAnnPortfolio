/** Source: supplied résumé; newer role, team attribution, and release updates from Naomi. */
export const profile = {
  name: 'Naomi Ann Pierce',
  email: 'napierce@mun.ca',
  linkedin: 'https://www.linkedin.com/in/naomiannpierce/',
  github: 'https://github.com/napierce',
  resume: "/Resume'26.pdf",
  role: 'Software Developer',
  company: 'Avalon Holographics',
};

export const currentFocus = [
  { title: 'Design system', text: 'Building a unified UI language and reusable interface patterns, progressively bringing consistency to Avalon applications.' },
  { title: 'User insight', text: 'Working with sales and customer feedback to understand pain points, recurring needs, and opportunities to reduce friction.' },
  { title: 'UI/UX', text: 'Researching UX principles, usability laws, and interaction patterns to improve complex technical workflows.' },
  { title: 'Engineering', text: 'Developing, debugging, refactoring, and maintaining C++ software for 3D rendering workflows.' },
];

export const experience = [
  {
    company: 'Avalon Holographics', role: 'Software Co-op',
    dates: 'Jan–Apr 2025 · Sept–Dec 2025',
    text: 'Across two co-op terms, I debugged C++ issues involving GUI, rendering, and UX in 3D rendering applications. I led end-to-end UI/UX redesigns for two applications, gathering user requirements and conducting UX research before implementing menu, toolbar, and radial GUI systems, additional components, theme support, and an updated logo style. I also refactored existing code into modular, reusable components to improve maintainability.',
    stats: [{ value: '50+', label: 'issues resolved' }, { value: '2', label: 'application redesigns' }],
  },
  {
    company: 'Bell Canada Enterprises', role: 'National Transport Network Manager Intern',
    dates: 'Jan–Apr 2023 · Sept–Dec 2023 · May–Aug 2024',
    text: 'Across three internship terms, I led the augmentation and deployment of transport network elements and collaborated with cross-functional teams on network solutions. I carried out network cleanup to reduce incomplete jobs, aided circuit design, finalized detailed work plans, and analyzed technical specifications to support accurate implementation.',
    stats: [{ value: '100+', label: 'network elements' }, { value: '3', label: 'internship terms' }],
  },
];

export const projects = {
  trip: {
    name: 'Trip Tailor', category: 'Team project · Web application',
    role: 'Frontend development',
    team: 'Built with the Trip Tailor development team',
    headline: 'Personalized travel planning.',
    description: 'A team-built web application where users can create, share, and explore personalized trip itineraries.',
    contribution: 'I primarily contributed to frontend development, implementing interface functionality with JavaScript, React, and CSS to support a seamless user experience.',
    tags: ['React', 'JavaScript', 'CSS'],
    images: [
      { src: '/TMainFeed.jpg', alt: 'Trip Tailor feed with destinations and shared itineraries', label: 'Explore trips' },
      { src: '/TFeed.jpg', alt: 'Trip Tailor itinerary details', label: 'Plan the details' },
      { src: '/Filter.jpg', alt: 'Trip Tailor filters for narrowing trip results', label: 'Filter trips' },
      { src: '/Nav.jpg', alt: 'Trip Tailor navigation controls', label: 'Navigation' },
    ],
  },
  earworm: {
    name: 'Earworm', category: 'Featured team project',
    role: 'Frontend development, with occasional full-stack contributions',
    headline: 'Music reviews & discovery.',
    description: 'A music review and discovery app I’m building with the Earworm development team.',
    contribution: 'My primary contribution is the cross-platform frontend: translating design concepts into responsive mobile and web interfaces in Flutter, and integrating Firebase for real-time data, authentication, and media handling. I also make occasional full-stack contributions as the team develops the app.',
    release: 'iOS & Android launching soon',
    releaseNote: 'Currently in TestFlight. Public mobile releases are planned in the coming weeks, with a website to follow.',
    team: 'Built with the Earworm development team',
    tags: ['Flutter', 'Dart', 'Firebase'],
    features: ['Rate albums & write reviews', 'Discover music through community charts', 'Build a personal music profile', 'Share music in conversations', 'Log listens & save albums to lists'],
    // New screenshots are used when these exact files exist under public/earworm/.
    currentScreens: [
      { src: '/earworm/feed.webp', alt: 'Earworm discovery feed with album artwork, community reviews, and ratings', label: 'Discovery feed', detail: 'Album discovery and community reviews in one feed.' },
      { src: '/earworm/charts.webp', alt: 'Earworm community charts with ranked albums and genre and date filters', label: 'Community charts', detail: 'Browse albums by community ratings, time period, and genre.' },
      { src: '/earworm/review.webp', alt: 'Earworm review editor with a star rating control and formatted review input', label: 'Review editor', detail: 'Rate an album and write a review in a focused editing flow.' },
      { src: '/earworm/profile.webp', alt: 'Earworm music profile with favorite albums and recent reviews', label: 'Music profile', detail: 'A personal view of favorite albums, reviews, and listening taste.' },
      { src: '/earworm/add.webp', alt: 'Earworm action sheet for writing a review, logging a listen, or saving an album', label: 'Quick actions', detail: 'Review, log, and save music from a single action sheet.' },
      { src: '/earworm/settings.webp', alt: 'Earworm settings with account, appearance, and music data controls', label: 'Settings', detail: 'Account, appearance, and music data controls.' },
    ],
    images: [
      { src: '/MainFeed.jpg', alt: 'Earworm community feed with album ratings and reviews', label: 'Discover & discuss' },
      { src: '/Plus.jpg', alt: 'Earworm interface for creating a music review', label: 'Write a review' },
      { src: '/LogIn.jpg', alt: 'Earworm login interface', label: 'Log in' },
      { src: '/Signup.jpg', alt: 'Earworm signup interface', label: 'Join the community' },
    ],
  },
};

export const toolkit = [
  { name: 'Languages', items: ['Python', 'C++', 'C#', 'JavaScript', 'Go', 'Dart', 'Kotlin'] },
  { name: 'Frontend & UI', items: ['CSS', 'React', 'Next.js', 'Material UI', 'ImGui', 'Flutter'] },
  { name: 'Frameworks & data', items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'Node.js', 'Firebase'] },
  { name: 'Design & 3D', items: ['Figma', 'Canva', 'Blender', 'OnShape', 'SolidWorks'] },
  { name: 'Tools', items: ['Git', 'Jira', 'Jenkins', 'Azure', 'SAP', 'Google Applications', 'Microsoft Applications'] },
];
export const education = {
  university: 'Memorial University of Newfoundland', degree: 'Bachelor of Engineering',
  program: 'Computer Engineering — Co-op', dates: '2021–2026',
  courses: ['Algorithms & Data Structures', 'Software Design', 'Visual Computing', 'Computer Architecture', 'Computer Security', 'Concurrent Programming', 'Mobile Software Development', 'Digital Logic', 'Software Development Practice'],
};
