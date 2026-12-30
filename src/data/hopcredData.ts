import hopcredCampusHero from '../assets/images/hopcred_campus_hero.webp';
import hopcredSymbolDark from '../assets/images/hopcred_symbol.png';
import hopcredSymbolWhite from '../assets/images/hopcred_symbol_white.png';

export const HOPCRED_PROJECT = {
  slug: 'hopcred',
  name: 'HopCred',
  tagline: 'Make Every Credit Count',
  category: 'College Transfer Credit Intelligence',
  industry: 'Education Technology',
  projectType: 'College Transfer Credit Intelligence',
  liveUrl: 'http://fa8hhrf5wdeb1ndnrthpvuic.14.195.114.sslip.io/',
  shortDesc:
    'Connect the learning you have already earned with the opportunities waiting at your next university. Structured transcript intake, AI-assisted course comparison, and human-led advisor review.',
  heroImage: hopcredCampusHero,
  symbolDark: hopcredSymbolDark,
  symbolWhite: hopcredSymbolWhite,
  overviewTitle: 'Where earned credits find their next home.',
  overviewBody:
    'HopCred is a higher education credit transfer intelligence platform that helps students and universities turn prior coursework into clear degree pathways. Rather than starting over when a student changes direction, HopCred brings academic records, course context, and program comparisons together so teams can review supporting evidence while keeping every final equivalency decision with the institution.',
  principleQuote:
    'Every transfer decision should be clear enough for a student to understand—and grounded enough for an institution to stand behind.',
  principlePillars: ['Human judgment.', 'Clear evidence.', 'Student-centered guidance.'],
  problemStatement:
    'When students move between institutions, prior coursework and hard-earned credits are often buried inside static transcripts and disconnected review steps. Without structured course context and transparent evidence, students struggle to understand how previous study fits a new program—while admissions, registrar, and advising teams spend extra effort manually organizing records before making a determination.',
  objectives: [
    'Bring academic records and course details into one clear, structured view attached to their source institution.',
    'Surface potential course alignments and supporting evidence comparing prior learning with destination program requirements.',
    'Keep institutional teams firmly in the loop so every final credit decision stays with the people who know the program.',
    'Give prospective transfer students a guided first step directly inside a university’s own transfer page.',
  ],
  highlights: [
    { value: '1,200+', label: 'Example courses in catalog', note: 'Illustrative · institution-configured' },
    { value: '01 — 04', label: 'Guided transfer steps', note: 'Your record to next steps' },
    { value: 'Human-led', label: 'Review status', note: 'Final decisions by institution' },
    { value: 'PDF / JPG / PNG', label: 'Transcript intake formats', note: 'Demo preview upload' },
  ],
  targetAudience: [
    {
      title: 'Transfer Students',
      description:
        'Explore how previously completed coursework and credits may fit a target degree program before committing to a new chapter.',
    },
    {
      title: 'Admissions Teams',
      description:
        'Offer a guided transfer-credit first step directly on university transfer pages to welcome prospective students with clarity.',
    },
    {
      title: 'Registrar Operations',
      description:
        'Review structured incoming coursework records attached to source institutions, course codes, grades, and credit values.',
    },
    {
      title: 'Academic Advisors',
      description:
        'Inspect AI-assisted course alignment suggestions alongside learning outcomes and institutional policy before recording a review state.',
    },
  ],
  studentJourney: [
    {
      step: '01 — The beginning',
      title: 'It starts with everything they’ve already learned.',
      description: 'Courses, projects, and hard-earned credits carry a story worth understanding.',
    },
    {
      step: '02 — The connection',
      title: 'Make prior learning visible to the next institution.',
      description: 'Bring academic records into one clear view, ready for meaningful comparison.',
    },
    {
      step: '03 — What’s next',
      title: 'Turn a transfer into forward momentum.',
      description: 'Help students understand possible pathways before they commit to a new chapter.',
    },
  ],
  processSteps: [
    {
      step: '01 / Bring it together',
      title: 'Gather the academic record.',
      description: 'Transcripts and course details come together in one clear view.',
      detail: '10 credits · Structured record ready for review',
    },
    {
      step: '02 / Find the context',
      title: 'Compare with a program.',
      description: 'Previous learning is mapped to relevant course requirements.',
      detail: 'CS 210 → CS 120 · Potential fit',
    },
    {
      step: '03 / Move forward',
      title: 'Review with an advisor.',
      description: 'People make the final decision with the evidence in view.',
      detail: 'Advisor review · Evidence attached',
    },
  ],
  verifiedModules: [
    {
      title: 'Transcript Intake & Structured Parsing',
      status: 'Available in reference app',
      description:
        'Demonstrates converting an uploaded transcript (PDF, JPG, or PNG demo preview) into a structured, legible record showing institution, course codes, titles, grades, and total credits while keeping every course linked to its source.',
    },
    {
      title: 'Course Information & Comparison',
      status: 'Available in reference app',
      description:
        'Side-by-side comparison of previously completed coursework against destination degree requirements, displaying course descriptions, credit values, grades, and AI-assisted alignment indicators clearly labeled as awaiting human review.',
    },
    {
      title: 'Advisor Review Workspace (Human-in-the-Loop)',
      status: 'Available in reference app',
      description:
        'Tabbed review experience (Overview, Evidence, Decision) allowing reviewers to examine why a match was suggested and toggle review states ("Needs more detail" or "Mark reviewed") without automatically awarding official credit.',
    },
    {
      title: 'Embedded University Transfer Guide Widget',
      status: 'Available in reference app',
      description:
        'A 4-step guided student intake widget (01 Your record, 02 Coursework, 03 Your program, 04 Next steps) designed to live directly inside a university’s own transfer admissions page.',
    },
    {
      title: 'Plans Scoping & Institutional Inquiry',
      status: 'Available in reference app',
      description:
        'Dedicated Plans, FAQ, About, and Contact sections supporting custom campus pilots, implementation scoping, and institutional inquiry submissions.',
    },
  ],
  scopeNotes: [
    'The public HopCred reference application showcases the core transfer intelligence workflow, guided student widget, and advisor review interface.',
    'Public user registration/login portals, automated official credit awarding, and downloadable analytics/reporting dashboards are not exposed in the live reference application and are therefore excluded.',
    'Sample transcripts, catalog counts (1,200+ example courses), and course comparisons (Springfield State → Northbridge University) are explicitly labeled as illustrative examples.',
  ],
  illustrativeTranscript: {
    institution: 'Springfield State',
    studentLabel: 'Jordan Avery · Undergraduate · 2022–2024',
    recordId: 'Record 08-24-SS',
    totalCredits: '10.0',
    courses: [
      { code: 'CS 210', title: 'Introduction to Programming', credits: '3.0', grade: 'A−' },
      { code: 'MATH 180', title: 'Discrete Structures', credits: '4.0', grade: 'B+' },
      { code: 'ENG 110', title: 'College Writing', credits: '3.0', grade: 'A' },
    ],
  },
  illustrativeComparison: {
    source: {
      institution: 'Springfield State',
      initials: 'SS',
      code: 'CS 210',
      title: 'Introduction to Programming',
      summary: 'Programming fundamentals, problem decomposition, variables, and introductory data structures.',
      meta: '3 credits · Grade A−',
    },
    destination: {
      institution: 'Northbridge University',
      initials: 'NH',
      code: 'CS 120',
      title: 'Introduction to Computing',
      summary: 'Computational thinking, core programming concepts, and foundational application design.',
      meta: '3 credits · Core',
    },
    evidence: [
      'Core concepts align',
      'Comparable course level',
      'Outcomes available to review',
    ],
    suggestionNote:
      'Illustrative only. This suggestion is not an official credit award or final institutional decision.',
  },
  reviewTabs: [
    {
      key: 'overview',
      label: 'Overview',
      text: 'Compare prior coursework with the destination program before deciding how to proceed.',
    },
    {
      key: 'evidence',
      label: 'Evidence',
      text: 'Learning outcomes and course level appear similar. Review course descriptions and institutional policy before making a determination.',
    },
    {
      key: 'decision',
      label: 'Decision',
      text: 'Your team retains control of every final equivalency decision. Recording a review state never automatically awards official credit.',
    },
  ],
  widgetSteps: [
    {
      num: '01',
      label: 'Your record',
      title: 'Start with what you’ve learned.',
      desc: 'Add a transcript (PDF, JPG, or PNG · demo preview) to see how previous coursework may fit.',
    },
    {
      num: '02',
      label: 'Coursework',
      title: 'Keep every course in context.',
      desc: 'Structured entries stay attached to their source institution, credit value, and grade.',
    },
    {
      num: '03',
      label: 'Your program',
      title: 'Compare with destination requirements.',
      desc: 'Review potential course alignments with supporting evidence kept visible.',
    },
    {
      num: '04',
      label: 'Next steps',
      title: 'Move forward with an advisor.',
      desc: 'Share organized context so institutional reviewers can guide the final determination.',
    },
  ],
  whyBenefits: [
    {
      num: '01',
      title: 'Keep the full course context',
      description: 'Every course remains attached to its source institution, credit value, and grade.',
    },
    {
      num: '02',
      title: 'Make every review easier to follow',
      description: 'Structured records and visible evidence give reviewers clarity from the start.',
    },
    {
      num: '03',
      title: 'Leave final decisions with people',
      description: 'AI surfaces potential alignments while institutional teams retain full equivalency authority.',
    },
  ],
  outcomesForStakeholders: {
    students: [
      'Understand how prior learning may align before committing to a transfer pathway',
      'Guided 4-step transfer intake experience right inside a university’s transfer page',
      'Clearer visibility into what information is reviewed and how next steps work',
    ],
    institutions: [
      'Supports admissions, registrar operations, and advising in a single considered workflow',
      'Scales institution-configured program reviews without removing human oversight',
      'Flexible scoping around each campus’s programs, implementation needs, and support',
    ],
  },
  faqs: [
    {
      question: 'Does HopCred make official transfer-credit decisions?',
      answer:
        'No. HopCred surfaces potential course alignments and supporting evidence. Each institution retains authority over its final credit decisions.',
    },
    {
      question: 'Who is HopCred designed for?',
      answer:
        'HopCred supports students exploring transfer pathways and the admissions, registrar, and advising teams who review them.',
    },
    {
      question: 'What information can be reviewed?',
      answer:
        'Teams can review prior coursework, credit values, course details, destination requirements, and the evidence behind a suggested match.',
    },
    {
      question: 'How can my institution get started?',
      answer:
        'Every implementation is shaped around your programs and workflow. Contact our team to discuss a pilot or campus-wide approach.',
    },
  ],
  referenceContact: {
    location: 'Head Office — USA',
    hours: '9:00 AM - 5:00 PM (EST / EDT)',
    email: 'contact@deemsys.ai',
    phone: '+1-614-440-7875',
    address: 'Deemsys Inc, 800 Cross Pointe Road, Suite A, Gahanna, OH 43230, USA.',
  },
};
