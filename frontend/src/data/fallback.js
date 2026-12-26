// Exact mirror of backend/app/data.py — ensures instant paint & resilient offline fallback.
// NO phone number exposed anywhere. Only Gmail: harshithb238@gmail.com.

export const FALLBACK_PORTFOLIO = {
  profile: {
    name: 'Harshith B',
    handle: 'HARSHITH.B',
    role_primary: 'AI Engineer',
    role_secondary: 'Full-Stack Software Developer',
    location: 'Bengaluru, India',
    coordinates: '12.9716° N · 77.5946° E',
    email: 'harshithb238@gmail.com',
    github_url: 'https://github.com/Harshith-b?tab=repositories',
    github_profile: 'https://github.com/Harshith-b',
    linkedin_url: 'https://www.linkedin.com/in/harshith-b-7966a5296/',
    availability: 'Open to AI Engineering & Backend Roles',
    status_code: 'TRACK LIVE · GEN-AI READY',
    headline: 'Engineering intelligent systems with motorsport precision.',
    bio: 'Computer Science graduate specializing in Python Full Stack Development, Backend Engineering, and Generative AI. I architect scalable REST APIs, multimodal RAG pipelines, OCR-driven automation platforms, and agentic workflows — combining clean systems thinking with the discipline of finding the fastest line around every corner.',
    focus_areas: [
      'Generative AI & LLMs',
      'Multimodal RAG Pipelines',
      'Agentic AI · LangGraph · MCP',
      'FastAPI & Django Backends',
      'Document Intelligence & OCR',
    ],
    portrait: '/harshith-portrait.png',
    telemetry_stats: [
      { label: 'DEGREE GPA', value: '7.97', unit: '/ 10', code: 'EDU-DBIT' },
      { label: 'PDF SCALE', value: '1,000+', unit: 'PAGES', code: 'RAG-CORE' },
      { label: 'FLAGSHIP BUILDS', value: '03', unit: 'SYSTEMS', code: 'ENG-PROD' },
      { label: 'EXPERIENCE', value: '02', unit: 'ROLES', code: 'EXP-LOG' },
    ],
  },
  experience: [
    {
      id: 'techtheos',
      sector: 'STINT 02',
      role: 'AI Engineer Intern',
      company: 'TECHTHEOS TECHNOLOGIES',
      period: 'Dec 2026 — Present',
      location: 'India',
      status: 'CURRENT',
      highlights: [
        'Building Python-based AI/ML applications and backend service implementations.',
        'Integrating Generative AI, LLMs, and prompt engineering into live application workflows.',
        'Developing REST APIs and scalable backend services with Python frameworks.',
        'Engineering document processing, structured data extraction, and AI-powered automation pipelines.',
        'Collaborating across debugging, testing, and iterative delivery of AI-driven solutions.',
      ],
      tags: ['Python', 'LLMs', 'Generative AI', 'REST APIs', 'Automation', 'Prompt Engineering'],
    },
    {
      id: 'samsung',
      sector: 'STINT 01',
      role: 'AI & Computer Vision Intern',
      company: 'Samsung Innovation Campus',
      period: '2023',
      location: 'Bengaluru, India',
      status: 'COMPLETED',
      highlights: [
        'Completed intensive hands-on training in Artificial Intelligence, Machine Learning, Data Processing, and Computer Vision.',
        'Built a real-time Gesture Recognition System using Python, OpenCV, and MediaPipe.',
        'Executed data preprocessing, normalization, feature extraction, and feature engineering to lift model accuracy.',
        'Analyzed end-to-end data pipelines to optimize latency, robustness, and runtime efficiency.',
      ],
      tags: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision', 'ML', 'Feature Engineering'],
    },
  ],
  projects: [
    {
      id: 'multimodal-rag',
      sector: 'S1',
      sector_name: 'GENERATIVE AI · DOCUMENT INTELLIGENCE',
      title: 'Multimodal GenAI RAG Platform',
      subtitle: 'Ask natural-language questions across 1,000+ page PDFs — text, charts & diagrams.',
      year: '2026',
      category: 'AI / RAG',
      accent: '#E10600',
      metrics: [
        { label: 'Scale', value: '1,000+ page PDFs' },
        { label: 'Retrieval', value: 'pgvector Semantic Search' },
        { label: 'Async Engine', value: 'Celery + Redis' },
        { label: 'Deployment', value: 'Docker + JWT Auth' },
      ],
      architecture: [
        'PyMuPDF extracts text layers, embedded images, financial charts, and diagrams from massive PDFs.',
        'Celery + Redis process heavy ingestion asynchronously without blocking FastAPI workers.',
        'Google Gemini multimodal models + LangChain synthesize grounded answers across visual and textual context.',
        'PostgreSQL (pgvector) stores dense embeddings with JWT-enforced user-level data isolation.',
      ],
      highlights: [
        'Built RESTful APIs with FastAPI for document uploads, async ingestion tracking, and RAG Q&A.',
        'Integrated Google Gemini multimodal models via LangChain to reason over charts, diagrams, and prose.',
        'Engineered full Docker containerization, JWT authentication, and per-user semantic isolation.',
      ],
      tech_stack: [
        'Python',
        'FastAPI',
        'Google Gemini API',
        'LangChain',
        'PostgreSQL (pgvector)',
        'Redis',
        'Celery',
        'PyMuPDF',
        'Docker',
        'JWT',
      ],
      github_url: 'https://github.com/Harshith-b?tab=repositories',
    },
    {
      id: 'icr-rpa',
      sector: 'S2',
      sector_name: 'OCR AUTOMATION · WORKFLOW ENGINEERING',
      title: 'ICR — Intelligent Capture & RPA',
      subtitle: 'End-to-end banking document capture, validation, human review & portal RPA.',
      year: '2026',
      category: 'Full-Stack / OCR',
      accent: '#111318',
      metrics: [
        { label: 'Pipeline', value: 'OCR → Validate → RPA' },
        { label: 'Workflows', value: 'Accounts, Loans, Cards' },
        { label: 'Governance', value: 'RBAC + Audit Logs' },
        { label: 'Automation', value: 'Playwright Bot' },
      ],
      architecture: [
        'RapidOCR, OpenCV, and PyMuPDF preprocess scanned banking forms for high-accuracy text extraction.',
        'Pydantic schemas enforce strict field mapping, document classification, and automated validation.',
        'Role-based review queues route exceptions through human-in-the-loop admin approval workflows.',
        'Playwright-based RPA automatically fills approved applications inside a simulated banking portal.',
      ],
      highlights: [
        'Built full-stack Django platform automating account opening, loan, and credit card applications.',
        'Implemented RBAC authentication, Admin approval gates, full audit logging, and status tracking.',
        'Designed a responsive operations dashboard for application monitoring and RPA execution visibility.',
      ],
      tech_stack: [
        'Python',
        'Django',
        'RapidOCR',
        'OpenCV',
        'PyMuPDF',
        'Playwright',
        'PostgreSQL',
        'Pydantic',
        'HTML5',
        'CSS3',
        'JavaScript',
      ],
      github_url: 'https://github.com/Harshith-b?tab=repositories',
    },
    {
      id: 'order-routing-api',
      sector: 'S3',
      sector_name: 'ALGORITHMIC BACKEND · LOGISTICS API',
      title: 'Order Routing API',
      subtitle: 'Constraint-based intelligent logistics & fleet allocation engine.',
      year: '2025',
      category: 'Backend / Algorithms',
      accent: '#475569',
      metrics: [
        { label: 'Routing Math', value: 'Haversine Formula' },
        { label: 'Consistency', value: 'Idempotent & Atomic' },
        { label: 'Optimization', value: 'Weighted Scoring' },
        { label: 'Verification', value: 'Automated API Tests' },
      ],
      architecture: [
        'Evaluates hard constraints: vehicle capacity, driver availability, license class, depot proximity, and restrictions.',
        'Haversine geospatial distance calculation ranks nearby fleet assets for minimal deadhead mileage.',
        'Custom scoring algorithm balances vehicle utilization, driver ratings, and order priority.',
        'Database transactions and idempotency keys guard assignment, cancellation, and completion lifecycles.',
      ],
      highlights: [
        'Engineered RESTful allocation backend using Django and Django REST Framework.',
        'Prevented double-allocation via atomic transactions, idempotent order intake, and live resource state.',
        'Wrote comprehensive automated API tests covering constraints, batch processing, and lifecycle edges.',
      ],
      tech_stack: [
        'Python',
        'Django',
        'Django REST Framework',
        'SQLite',
        'REST APIs',
        'Haversine Algorithm',
        'Automated Testing',
      ],
      github_url: 'https://github.com/Harshith-b?tab=repositories',
    },
  ],
  skills_matrix: [
    {
      code: 'SPEC-01',
      category: 'AI & Emerging Tech',
      items: [
        'Generative AI',
        'LLMs',
        'RAG Pipelines',
        'LangChain',
        'LangGraph',
        'Agentic AI',
        'Model Context Protocol (MCP)',
        'OCR',
        'Machine Learning',
        'Computer Vision',
      ],
    },
    {
      code: 'SPEC-02',
      category: 'Programming & Backend',
      items: [
        'Python',
        'FastAPI',
        'Django (DWF & DRF)',
        'SQL',
        'SQLAlchemy',
        'PostgreSQL (pgvector)',
        'Java (Core & JEE)',
        'RESTful APIs',
        'JavaScript',
        'HTML5 & CSS3',
      ],
    },
    {
      code: 'SPEC-03',
      category: 'Data & Visualization',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Data Visualization', 'PyMuPDF', 'OpenCV', 'RapidOCR'],
    },
    {
      code: 'SPEC-04',
      category: 'Systems, Cloud & Tooling',
      items: [
        'Data Structures & Algorithms',
        'OOP',
        'DBMS',
        'Operating Systems',
        'Docker',
        'Redis & Celery',
        'Playwright',
        'Git & GitHub',
        'AWS Fundamentals',
      ],
    },
  ],
  education: {
    institution: 'Don Bosco Institute Of Technology, Bengaluru',
    degree: 'Bachelor of Engineering — Computer Science',
    period: 'Dec 2020 — Jul 2024',
    gpa: '7.97 / 10',
  },
  certifications: [
    {
      title: 'Python Full Stack With Gen AI',
      issuer: 'Recursive Coders',
      period: 'Aug 2026 — Nov 2026',
      summary:
        'Intensive training across Python, OOP, Django, DRF, SQL, HTML, CSS, JavaScript, and Generative AI — building end-to-end full-stack apps and REST APIs.',
    },
    {
      title: 'Java Full Stack Development',
      issuer: 'Pentagon Space',
      period: 'Certified',
      summary: 'Core Java, JEE, backend architecture, relational databases, and full-stack software fundamentals.',
    },
  ],
  paddock: {
    eyebrow: 'OFF-TRACK // THE PADDOCK',
    title: 'Speed, balance, and data — on and off the terminal.',
    intro:
      'The exact mindset that makes great software and reliable AI systems drives my life away from the keyboard: finding clean lines, managing trade-offs under pressure, and studying telemetry to shave tenths off every iteration.',
    disciplines: [
      {
        code: '01',
        name: 'Go-Karting',
        tag: 'ON TRACK',
        summary: 'Chasing consistency, late braking points, and apex discipline — pure mechanical feedback without assists.',
        metric_label: 'FOCUS',
        metric_value: 'Apex & Consistency',
        parallel: 'Like profiling an API: cut wasted motion, carry momentum through every sector.',
      },
      {
        code: '02',
        name: 'Bike Riding',
        tag: 'OPEN ROAD',
        summary: 'Two wheels, crisp throttle control, and long rides that reset mental bandwidth and sharpen situational awareness.',
        metric_label: 'FOCUS',
        metric_value: 'Balance & Line Vision',
        parallel: 'Look where you want to go — in system architecture and through sweeping corners.',
      },
      {
        code: '03',
        name: 'Formula 1',
        tag: 'TELEMETRY',
        summary: 'Obsessed with race strategy, undercut timing, aero efficiency, and how data engineers win Sundays.',
        metric_label: 'OBSESSION',
        metric_value: 'Strategy & Aero',
        parallel: 'Real-time telemetry is just production observability at 320 km/h.',
      },
      {
        code: '04',
        name: 'MotoGP',
        tag: 'PRECISION',
        summary: 'Following lean-angle mastery, tire management, and razor-thin margins where physics leaves zero room for error.',
        metric_label: 'OBSESSION',
        metric_value: 'Grip & Racecraft',
        parallel: 'Small incremental tuning beats reckless rewrites every single season.',
      },
    ],
  },
}

export function localAskFallback(question) {
  const q = question.toLowerCase()
  const parts = []
  const topics = []

  if (/rag|gemini|pdf|pgvector|celery|multimodal|langchain/.test(q)) {
    topics.push('Multimodal GenAI RAG')
    parts.push(
      'Harshith built a Multimodal GenAI RAG Platform with FastAPI, Google Gemini API, LangChain, PostgreSQL (pgvector), Redis, Celery, PyMuPDF, Docker, and JWT — handling 1,000+ page PDFs including charts and diagrams.'
    )
  }
  if (/icr|ocr|rpa|playwright|banking|rapidocr/.test(q)) {
    topics.push('ICR & RPA')
    parts.push(
      'His ICR — Intelligent Capture & RPA platform (Django, RapidOCR, OpenCV, PyMuPDF, Playwright, PostgreSQL, Pydantic) automates banking document extraction, validation, human review, and portal automation.'
    )
  }
  if (/route|routing|logistics|fleet|haversine|order/.test(q)) {
    topics.push('Order Routing API')
    parts.push(
      'The Order Routing API (Django + DRF) optimizes fleet allocation with the Haversine formula, constraint matching, weighted scoring, atomic transactions, and automated API tests.'
    )
  }
  if (/intern|work|techtheos|samsung|experience|gesture/.test(q)) {
    topics.push('Experience')
    parts.push(
      'Currently an AI Engineer Intern at TECHTHEOS TECHNOLOGIES (Dec 2026 – Present). Previously interned at Samsung Innovation Campus Bengaluru (2023), building a real-time Gesture Recognition System with Python, OpenCV, and MediaPipe.'
    )
  }
  if (/kart|bike|ride|f1|formula|motogp|motor|hobby|hobbies/.test(q)) {
    topics.push('Paddock / Motorsports')
    parts.push(
      'Off-track, Harshith enjoys go-karting, bike riding, and closely follows Formula 1 and MotoGP — fascinated by telemetry, strategy, and cornering precision.'
    )
  }
  if (/contact|email|gmail|github|linkedin|phone|number/.test(q)) {
    topics.push('Contact')
    parts.push(
      'Reach Harshith via email at harshithb238@gmail.com (no phone number is published), or through his GitHub and LinkedIn links on this page.'
    )
  }
  if (!parts.length) {
    topics.push('Overview')
    parts.push(
      'Harshith B is an AI Engineer and Python Full-Stack Developer in Bengaluru building GenAI/RAG pipelines, OCR/RPA platforms, and resilient backend APIs — and living for F1, MotoGP, karting, and bike riding off the keyboard.'
    )
  }

  return {
    answer: parts.join(' '),
    matched_topics: topics,
    suggested_followups: [
      'Tell me about the Multimodal RAG platform',
      'What is his current internship?',
      'Why motorsports & AI?',
      'How can I contact Harshith?',
    ],
    mode: 'local-preview',
  }
}
