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
     description: 'Powering applications with robust server-side logic and real-time databases.',
     techStack: ['Firebase', 'Cloud Functions', 'Firestore', 'Auth'],
     features: [
       'Serverless architecture for auto-scaling reliability',
       'Real-time data synchronization across all clients',
       'Robust security rules for user data protection',
       'Automated backend tasking via Cloud Functions'
     ],
     workflow: [
      { step: '01', title: 'Schema Engineering', desc: 'Architecting highly efficient, non-relational Firestore structures for complex data relationships.' },
      { step: '02', title: 'Serverless Logic', desc: 'Developing high-performance Cloud Functions for automated server-side operations and API handling.' },
      { step: '03', title: 'Security Hardening', desc: 'Implementing enterprise-grade IAM rules and data encryption protocols for maximum project integrity.' }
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
