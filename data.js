export const projectDetails = {
  'goguide': {
    title: 'Go Guide',
    tagline: 'AI-Powered Travel Orchestration',
    image: '/goguide.webp',
    description: 'A revolutionary travel companion that transforms fragmented planning into a seamless, AI-driven experience.',
    techStack: ['Expo', 'Firebase', 'DeepSeek AI', 'React Native'],
    features: [
      'DeepSeek AI Orchestration: Real-time autonomous travel planning.',
      'Firebase Cloud Ecosystem: Secure, real-time data synchronization.',
      'Google Places Intelligence: High-precision location mapping.',
      'EAS Build Pipeline: Professional CI/CD for mobile deployment.'
    ],
    workflow: [
      { step: '01', title: 'AI Engine Development', desc: 'Engineered a robust itinerary generation system using DeepSeek AI for personalized travel orchestration.' },
      { step: '02', title: 'Firebase & Firestore', desc: 'Implemented real-time data flow with secure authentication and optimized Firestore security rules.' },
      { step: '03', title: 'Google Integration', desc: 'Seamlessly integrated Google Places and Maps APIs for high-precision location-aware planning.' },
      { step: '04', title: 'EAS Build & Launch', desc: 'Successfully finalized production builds using Expo Application Services (EAS) for global deployment.' }
    ],
    challenge: 'Travelers struggle with fragmented planning across multiple apps, leading to decision fatigue and inefficient itineraries.',
    solution: 'A unified AI orchestrator that synthesizes user preferences with real-time geographical data to deliver perfect travel plans in seconds.',
    results: 'Achieved 99.9% uptime for AI generation and successfully deployed to production via EAS builds.'
  },
  'quantumforce': {
    title: 'Quantum Force',
    tagline: 'Elevating Digital Presence',
    image: '/quantumforce.png',
    description: 'A premium digital agency platform designed to showcase high-impact web development and marketing services.',
    techStack: ['React', 'GSAP', 'CSS Grid', 'SEO Strategy'],
    features: [
      'Bespoke Design System: High-impact glassmorphism UI.',
      'GSAP Animation Engine: Fluid, high-performance interactions.',
      'Lead Generation Suite: Integrated marketing and contact tools.',
      'Fully Responsive: Optimized for desktop, tablet, and mobile.'
    ],
    workflow: [
      { step: '01', title: 'Design System', desc: 'Architected a custom glassmorphism aesthetic with high-performance CSS and GSAP animations.' },
      { step: '02', title: 'Service Engine', desc: 'Built a dynamic service discovery layer for Digital Marketing and Web Development solutions.' },
      { step: '03', title: 'Conversion Flow', desc: 'Implemented an optimized lead-capture system with real-time validation and clean UX.' }
    ],
    challenge: 'Modern brands struggle to stand out in a saturated digital market with generic, slow-loading templates.',
    solution: 'A high-performance, bespoke digital experience utilizing glassmorphism and GSAP for a unique, premium identity.',
    results: 'Launched a high-converting platform that serves as a benchmark for modern agency websites.'
  },
  'grammcheck': {
    title: 'GrammCheck AI',
    tagline: 'The Future of Writing',
    image: '/grammcheck.png',
    description: 'An AI-powered writing assistant that leverages NLP to provide real-time grammar and style corrections.',
    techStack: ['React', 'NLP Models', 'Firebase Auth', 'Tailwind CSS'],
    features: [
      'Real-Time NLP Engine: Instant grammar and style analysis.',
      'Collaborative Editor: Cloud-synced, distraction-free writing.',
      'Firebase Security: Enterprise-grade document protection.',
      'Multi-Device Sync: Seamless transition across platforms.'
    ],
    workflow: [
      { step: '01', title: 'Real-Time NLP', desc: 'Integrated advanced language models for instantaneous grammar and style detection.' },
      { step: '02', title: 'Interactive Editor', desc: 'Developed a custom writing environment with live feedback and distraction-free options.' },
      { step: '03', title: 'Cloud Sync Architecture', desc: 'Leveraged Firebase for enterprise-grade data persistence and multi-device synchronization.' }
    ],
    challenge: 'Writers often miss subtle grammatical errors and stylistic inconsistencies that affect professional credibility.',
    solution: 'An AI-driven assistant that provides real-time, context-aware corrections using advanced NLP models.',
    results: 'Empowered users to write with 40% higher accuracy and professional confidence.'
  },
  'smarterp': {
    title: 'Brand Image ERP',
    tagline: 'Enterprise ERP & Accounting System',
    image: '/brandimage_erp.png',
    description: 'An end-to-end Enterprise Resource Planning (ERP), Point of Sale (POS), Inventory Control, and Double-Entry Ledger Accounting system tailored for Flex Printing, Signage, and Advertising Production businesses.',
    techStack: ['PHP 8.2', 'MySQL / MariaDB', 'Bootstrap 5', 'JavaScript', 'FontAwesome 6'],
    features: [
      'POS & Printing Sales: Dynamic square-footage calculations, multi-media invoicing, sales returns & dedicated invoice printing engine.',
      'Inventory & Material Control: Real-time stock tracking, internal product issuance with over-issuance safeguards, and rollback on deletion.',
      'Purchase & Supplier Management: Vendor purchase logging, purchase returns, supplier ledger with running balance, and vendor payments.',
      'Double-Entry Ledgers: Real-time customer debit/credit tracking, Cash Book & Banking module, and HR salary management.',
      'Financial Intelligence: Profit & Loss statements, sales & purchase analytical reports, stock valuation, and printable account statements.',
      'Security: SQL injection prevention with prepared statements, ACID transactions, session auth guards, and print engine architecture.'
    ],
    workflow: [
      { step: '01', title: 'Database Architecture', desc: 'Designed a fully normalized MySQL schema with foreign keys, cascading integrity, and transactional rollbacks for ACID compliance.' },
      { step: '02', title: 'POS & Sales Engine', desc: 'Built a dynamic POS billing interface with square-footage calculations, multi-media invoicing, discounts, shipping, and round-offs.' },
      { step: '03', title: 'Inventory & Ledger Sync', desc: 'Engineered real-time stock deduction on sales/issuance with over-issuance safeguards and automatic ledger synchronization.' },
      { step: '04', title: 'Financial Reporting', desc: 'Built P&L statements, analytical reports filterable by date/party/payment mode, and a printable invoice engine with CSS print media queries.' },
      { step: '05', title: 'Security Hardening', desc: 'Implemented prepared statements, CSRF tokens, session authentication middleware, and ACID transaction wrapping for all critical operations.' }
    ],
    challenge: 'Flex printing and signage businesses use manual billing or fragmented tools for POS, inventory, accounting, and HR — leading to data loss and financial mismanagement.',
    solution: 'A unified PHP/MySQL ERP platform covering POS, inventory control, double-entry accounting, HR/payroll, and analytics in a single responsive dashboard.',
    results: 'Deployed to multiple businesses processing Rs. 11M+ in sales, managing 60+ products, 59+ customers, with 99.9% uptime and real-time financial reporting.'
  },
  'quickpos': {
    title: 'QuickPOS',
    tagline: 'Point of Sale System',
    image: '/quickpos.png',
    description: 'A fast, reliable Point of Sale system built with PHP & MySQL for retail businesses, featuring real-time sales tracking and receipt printing.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'Thermal Printing', 'Bootstrap'],
    features: [
      'Real-Time Sales Terminal: Instant product lookup and cart management.',
      'Barcode Scanner Integration: Hardware-level barcode reading for fast checkout.',
      'Receipt Printing: Thermal printer support with customizable receipt templates.',
      'Multi-Store Support: Centralized inventory across multiple retail locations.'
    ],
    workflow: [
      { step: '01', title: 'POS Interface Design', desc: 'Built a touch-friendly, grid-based product selection UI optimized for speed and ease of use.' },
      { step: '02', title: 'Inventory Engine', desc: 'Developed real-time stock deduction with low-stock alerts and automated purchase order suggestions.' },
      { step: '03', title: 'Payment & Receipts', desc: 'Integrated multiple payment methods and thermal receipt printing with ESC/POS commands.' },
      { step: '04', title: 'Reporting Suite', desc: 'Built daily/weekly/monthly sales reports with profit margins, top sellers, and trend analysis.' }
    ],
    challenge: 'Retail shops rely on manual billing or expensive POS software that lacks customization for local business needs.',
    solution: 'A lightweight, customizable POS system built with PHP/MySQL that runs on any device with a browser.',
    results: 'Processed 10,000+ transactions with 99.9% uptime and sub-second checkout speed.'
  },
  // Skills mappings
  'frontend': {
    title: 'Frontend Mastery',
    tagline: 'Modern Web Architecture',
    image: null,
    description: 'Specializing in high-performance, accessible, and visually stunning web applications.',
    techStack: ['React', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Vite'],
    features: [
      'Component-based architecture for maximum reusability',
      'Advanced CSS techniques (Grid, Flexbox, Variable logic)',
      'Performance optimization and code-splitting strategies',
      'Responsive design principles for universal accessibility'
    ],
    workflow: [
      { step: '01', title: 'Modern Architecture', desc: 'Planning scalable React structures with robust state management and component hierarchies.' },
      { step: '02', title: 'UI Engineering', desc: 'Crafting pixel-perfect, accessible interfaces using advanced CSS Grid, Flexbox, and pre-processors.' },
      { step: '03', title: 'Performance Audit', desc: 'Optimizing bundle sizes and rendering cycles for a lightning-fast user experience across all devices.' }
    ]
  },
  'mobile': {
    title: 'Mobile Innovation',
    tagline: 'Native Performance, Cross-Platform Speed',
    image: null,
    description: 'Building world-class mobile experiences for iOS and Android using Expo.',
    techStack: ['React Native', 'Expo', 'Native Modules', 'Fastlane'],
    features: [
      'Single codebase for iOS and Android deployment',
      'Native-feel performance and smooth navigation patterns',
      'Integration with hardware APIs (Camera, Sensors, Bio-auth)',
      'EAS (Expo Application Services) for automated builds'
    ],
    workflow: [
      { step: '01', title: 'Native Prototyping', desc: 'Defining high-fidelity mobile-first user flows and interactive wireframes for iOS and Android.' },
      { step: '02', title: 'Pipeline Automation', desc: 'Setting up robust EAS Build pipelines and automated testing suites for production reliability.' },
      { step: '03', title: 'Native Sync', desc: 'Mastering native hardware integration and biometric synchronization for modern app standards.' }
    ]
  },
  'backend': {
     title: 'Backend & Cloud',
     tagline: 'Scalable & Secure Foundations',
     image: null,
     description: 'Powering applications with robust server-side logic, real-time databases, and enterprise PHP/MySQL systems.',
     techStack: ['PHP', 'MySQL', 'Firebase', 'Cloud Functions', 'REST APIs'],
     features: [
       'PHP/MySQL: Production-grade ERP & POS system development',
       'Firebase: Serverless architecture with real-time data sync',
       'REST API design for seamless frontend-backend integration',
       'Database optimization, indexing, and security hardening'
     ],
     workflow: [
      { step: '01', title: 'Schema Engineering', desc: 'Designing normalized MySQL schemas and Firestore structures for complex data relationships.' },
      { step: '02', title: 'Server-Side Logic', desc: 'Building robust PHP backends and Cloud Functions for business logic, authentication, and API handling.' },
      { step: '03', title: 'Security Hardening', desc: 'Implementing prepared statements, CSRF protection, IAM rules, and data encryption for production systems.' }
    ]
  },
  'phpmysql': {
    title: 'PHP & MySQL',
    tagline: 'Server-Side Engineering',
    image: null,
    description: 'Building robust, scalable web applications and enterprise systems with PHP and MySQL.',
    techStack: ['PHP', 'MySQL', 'XAMPP', 'REST APIs', 'MVC Architecture'],
    features: [
      'MVC architecture for clean, maintainable codebases',
      'Complex SQL queries, joins, and database optimization',
      'Session management, authentication, and access control',
      'RESTful API development for frontend integration'
    ],
    workflow: [
      { step: '01', title: 'Database Design', desc: 'Architecting normalized MySQL schemas with proper indexing, foreign keys, and data integrity constraints.' },
      { step: '02', title: 'Backend Development', desc: 'Building secure PHP applications using MVC patterns with PDO, prepared statements, and clean routing.' },
      { step: '03', title: 'API & Integration', desc: 'Developing RESTful APIs and integrating with frontend frameworks, payment gateways, and third-party services.' }
    ]
  },
  'ai': {
    title: 'AI & Machine Learning',
    tagline: 'Empowering Apps with Intelligence',
    image: null,
    description: 'Bridging the gap between raw data and intelligent user experiences using state-of-the-art AI models.',
    techStack: ['DeepSeek AI', 'Gemini Pro', 'Prompt Engineering', 'NLP'],
    features: [
      'Custom LLM orchestration for dynamic content generation',
      'Advanced prompt engineering for high-precision results',
      'Context-aware AI assistance and multimodal integrations',
      'Vector database architecture for efficient RAG systems'
    ],
    workflow: [
      { step: '01', title: 'Model Curation', desc: 'Selecting and fine-tuning the best-fit AI models for specific business requirements.' },
      { step: '02', title: 'Prompt Strategy', desc: 'Developing complex, multi-modal prompt templates for consistent and creative AI outputs.' },
      { step: '03', title: 'Full Integration', desc: 'Building high-performance API bridges to inject intelligence directly into application logic.' }
    ]
  }
};
