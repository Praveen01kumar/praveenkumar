export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  url: string;
}

export interface NavItem {
  id: string;
  label: string;
  anchor: string;
}

export interface ExperienceCounter {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0-100
  icon: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  tech: string[];
  features: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  metrics?: string;
}

export interface AiShowcaseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge: string;
  tech: string;
  details: string[];
}

export interface CaseStudyItem {
  id: string;
  title: string;
  projectType: string;
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string;
  improvements: string[];
  outcome: string;
  metrics: string;
}

export interface TimelineItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  type?: string;
  skillsUsed?: string[];
  metricsText?: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  tags: string[];
  coverImage: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  contentSections?: { heading?: string; paragraphs: string[] }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  position: string;
  company: string;
  feedback: string;
  avatar: string;
}

export interface GithubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
}

export interface PresetQuestion {
  id: string;
  question: string;
  category: string;
}

export interface ServiceItem {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  developer: {
    name: string;
    firstName: string;
    lastName: string;
    fullName: string;
    title: string;
    yearsOfExperience: number;
    tagline: string;
    bio: string;
    accentGradients: string;
    resumeUrl: string;
    avatarUrl: string;
    location: string;
    calendlyPlaceholder: string;
  };
  navigation: NavItem[];
  socials: SocialLink[];
  counters: ExperienceCounter[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  aiShowcase: {
    title: string;
    description: string;
    items: AiShowcaseItem[];
  };
  caseStudies: CaseStudyItem[];
  experience: TimelineItem[];
  blog: BlogItem[];
  testimonials: TestimonialItem[];
  githubStats: {
    username: string;
    contributionsThisYear: number;
    repos: GithubRepo[];
  };
  presetQuestions: PresetQuestion[];
  services: ServiceItem[];
  ui: {
    layout: {
      themeToggleTitle: string;
      closeNavigationTitle: string;
      openNavigationTitle: string;
      moreActions: string;
      visualTheme: string;
      lightMode: string;
      darkMode: string;
      toTopTitle: string;
      toTopLabel: string;
      copyrightSuffix: string;
      angularCredit: string;
      chatTitle: string;
      chatPoweredBy: string;
      minimizeChatTitle: string;
      visitorLabel: string;
      assistantLabel: string;
      assistantThinking: string;
      chatPlaceholder: string;
      openChatTitle: string;
      initialChatMessage: string;
      chatFallbackMessage: string;
    };
    home: {
      availability: string;
      greetingPrefix: string;
      primaryCta: string;
      secondaryCta: string;
      resumeCta: string;
      connectLabel: string;
      profileConfigLabel: string;
      yearsShortLabel: string;
      codeConst: string;
      codeName: string;
      codeExp: string;
      codeRole: string;
      codeRoleValue: string;
      profileImageAlt: string;
      servicesBadge: string;
      servicesTitle: string;
      servicesAccent: string;
      servicesDescription: string;
      typingTitles: string[];
    };
    skills: {
      title: string;
      accent: string;
      suffix: string;
      description: string;
    };
    projects: {
      title: string;
      accent: string;
      description: string;
      allFilter: string;
      viewDetails: string;
      githubTitle: string;
      liveTitle: string;
      closeDialogTitle: string;
      metricPrefix: string;
      featuresHeading: string;
      techHeading: string;
      repositoryLabel: string;
      liveSiteLabel: string;
    };
    aiHub: {
      titlePrefix: string;
      accent: string;
      titleSuffix: string;
      description: string;
      specsHeading: string;
    };
    caseStudies: {
      title: string;
      accent: string;
      description: string;
      challengeHeading: string;
      solutionHeading: string;
      architectureHeading: string;
      stepPrefix: string;
      obstaclesHeading: string;
      gainsHeading: string;
      outcomeLabel: string;
    };
    timeline: {
      title: string;
      accent: string;
      description: string;
      filters: { id: string; label: string; icon: string }[];
      emptyTitle: string;
      emptyDescription: string;
    };
    blog: {
      title: string;
      accent: string;
      suffix: string;
      description: string;
      readArticle: string;
      githubTitle: string;
      githubAccent: string;
      githubDescription: string;
      contributionsLabel: string;
      commitsThisYear: string;
      commitActivityTitle: string;
      lessLabel: string;
      moreLabel: string;
      codeActivityMetrics: string;
      chartLabels: string[];
      starsLabel: string;
      forksLabel: string;
    };
    blogDetail: {
      backToList: string;
      shareText: string;
      shareDescription: string;
      copyLinkTitle: string;
      urlLinkLabel: string;
      sharePdfTitle: string;
      socialsLabel: string;
      readMoreTitle: string;
      caseStudiesLabel: string;
      relatedHeading: string;
      relatedAccent: string;
      relatedDescription: string;
      readMoreBtn: string;
      notFoundHeading: string;
      notFoundDescription: string;
      notFoundAction: string;
      fallbackSeoTitle: string;
    };
    contact: {
      testimonialsTitle: string;
      testimonialsAccent: string;
      testimonialsDescription: string;
      previousTestimonialTitle: string;
      nextTestimonialTitle: string;
      title: string;
      accent: string;
      description: string;
      contactParameters: string;
      locationLabel: string;
      emailLabel: string;
      scheduleLabel: string;
      calendlyDisplay: string;
      gridIndex: string;
      coordinates: string;
      activeHubLabel: string;
      activeHubDescription: string;
      statusText: string;
      utcText: string;
      formTitle: string;
      successTitle: string;
      successDescription: string;
      sendAnother: string;
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      emailPlaceholder: string;
      emailError: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      subjectError: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageError: string;
      sendingLabel: string;
      submitLabel: string;
    };
  };
  seoAndMeta: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const PORTFOLIO_DATA: PortfolioData = {
  developer: {
    name: "Praveen",
    firstName: "Praveen",
    lastName: "Kumar",
    fullName: "Praveen Kumar",
    title: "Angular Developer | Full Stack Developer",
    yearsOfExperience: 4,
    tagline: "Building scalable Angular applications and full-stack solutions.",
    bio: "I am a skilled Full Stack Engineer with 4 years of solid commercial experience. I build highly responsive, accessible web applications and orchestrate production-ready AI services. Specializing in Angular clean architecture, resilient Node/Express backends, and sophisticated agent integrations, I create high-performance user experiences that turn complex problems into clear, scalable code.",
    accentGradients: "from-emerald-400 to-indigo-500",
    resumeUrl: "#resume",
    avatarUrl: "assets/banner.jpg",
    location: "Mohali, Punjab, India",
    calendlyPlaceholder: "https://calendly.com/praveen-kumar"
  },
  navigation: [
    { id: "home", label: "Home", anchor: "" },
    { id: "skills", label: "Skills", anchor: "skills" },
    { id: "projects", label: "Projects", anchor: "projects" },
    { id: "timeline", label: "Timeline", anchor: "timeline" },
    { id: "blog", label: "Blog", anchor: "blog" },
    { id: "contact", label: "Connect", anchor: "contact" }
  ],
  socials: [
    { id: "github", name: "GitHub", icon: "code", url: "https://github.com/Praveen01kumar" },
    { id: "linkedin", name: "LinkedIn", icon: "link", url: "https://linkedin.com/in/praveen101kumar" },
    { id: "email", name: "Email", icon: "email", url: "mailto:praveenbgp6@gmail.com" },
    { id: "instagram", name: "Instagram", icon: "photo_camera", url: "https://www.instagram.com/praveen4714kumar" },
    { id: "facebook", name: "Facebook", icon: "facebook", url: "https://www.facebook.com/profile.php?id=100016012621679" },
  ],
  counters: [
    { id: "exp", value: 4, suffix: "+", label: "Years Experience", description: "Professional software development" },
    { id: "projects", value: 32, suffix: "", label: "Projects Completed", description: "SaaS dashboards, AI tools, CMS platforms" },
    { id: "techs", value: 15, suffix: "+", label: "Core Technologies", description: "Robust full-stack frameworks & databases" },
    { id: "ai", value: 12, suffix: "", label: "AI Integrations", description: "LLMs, RAG apps, agents, fine-tunes" }
  ],
  skills: [
    {
      "id": "frontend",
      "title": "Frontend Engineering",
      "description": "Building scalable, responsive, and enterprise-grade web applications.",
      "items": [
        {
          "name": "Angular",
          "level": 95,
          "icon": "web",
          "description": "Standalone Architecture, Signals, SSR, Routing, Forms, Performance Optimization, and Enterprise Application Development."
        },
        {
          "name": "TypeScript",
          "level": 94,
          "icon": "shield",
          "description": "Advanced Types, Generics, Decorators, Utility Types, and Large-Scale Application Development."
        },
        {
          "name": "JavaScript (ESNext)",
          "level": 92,
          "icon": "bolt",
          "description": "Modern JavaScript Features, Async Programming, Event Loop, and Performance Optimization."
        },
        {
          "name": "RxJS",
          "level": 92,
          "icon": "sync",
          "description": "Reactive Programming, State Management, Streams, and Complex Data Flows."
        },
        {
          "name": "NgRx",
          "level": 88,
          "icon": "account_tree",
          "description": "Store Management, Effects, Selectors, Entity Management, and Enterprise State Architecture."
        },
        {
          "name": "HTML5",
          "level": 95,
          "icon": "html",
          "description": "Semantic Markup, Accessibility, SEO, and Modern Web Standards."
        },
        {
          "name": "CSS3 / SCSS",
          "level": 92,
          "icon": "style",
          "description": "Responsive Design, Animations, Design Systems, and Maintainable Styling."
        }
      ]
    },
    {
      "id": "ui_ecosystem",
      "title": "UI Libraries & Design Systems",
      "description": "Enterprise UI frameworks and component ecosystems.",
      "items": [
        {
          "name": "Angular Material",
          "level": 92,
          "icon": "dashboard",
          "description": "Material Design, Accessibility, Theming, and Enterprise Components."
        },
        {
          "name": "PrimeNG",
          "level": 90,
          "icon": "widgets",
          "description": "Enterprise Components, Data Tables, Forms, Dialogs, and Dashboards."
        },
        {
          "name": "Bootstrap",
          "level": 90,
          "icon": "view_quilt",
          "description": "Responsive Layouts, Utility Classes, and Rapid Development."
        },
        {
          "name": "Tailwind CSS",
          "level": 92,
          "icon": "palette",
          "description": "Utility-First Development, Design Tokens, and Responsive UI."
        },
        {
          "name": "Syncfusion EJ2",
          "level": 88,
          "icon": "grid_view",
          "description": "Enterprise Grids, Schedulers, Charts, Document Viewers, and Data Components."
        }
      ]
    },
    {
      "id": "data_visualization",
      "title": "Data Visualization & Analytics",
      "description": "Building data-intensive dashboards and reporting systems.",
      "items": [
        {
          "name": "AG Grid",
          "level": 92,
          "icon": "table_rows",
          "description": "Enterprise Data Grids, Virtualization, Server-Side Models, and Custom Renderers."
        },
        {
          "name": "Highcharts",
          "level": 90,
          "icon": "show_chart",
          "description": "Interactive Dashboards, Reporting, Analytics, and Drill-Down Charts."
        },
        {
          "name": "Chart.js",
          "level": 88,
          "icon": "bar_chart",
          "description": "Custom Visualizations, Responsive Charts, and Analytics Dashboards."
        },
        {
          "name": "JSON",
          "level": 95,
          "icon": "data_object",
          "description": "Data Structures, API Contracts, and Configuration Management."
        }
      ]
    },
    {
      "id": "web_standards",
      "title": "Web Standards & Performance",
      "description": "Building accessible, SEO-friendly, and high-performance web applications.",
      "items": [
        {
          "name": "Accessibility (WCAG)",
          "level": 90,
          "icon": "accessibility",
          "description": "WCAG compliance, ARIA attributes, screen reader support, semantic HTML, and inclusive user experiences."
        },
        {
          "name": "Keyboard Navigation",
          "level": 92,
          "icon": "keyboard",
          "description": "Tab navigation, focus management, focus trapping, keyboard shortcuts, and accessible component interactions."
        },
        {
          "name": "Technical SEO",
          "level": 88,
          "icon": "travel_explore",
          "description": "Meta tags, structured data, canonical URLs, sitemap generation, SSR, and Core Web Vitals optimization."
        },
        {
          "name": "Angular Routing",
          "level": 94,
          "icon": "route",
          "description": "Lazy loading, route guards, resolvers, deep linking, nested routing, and navigation architecture."
        },
        {
          "name": "Web Performance",
          "level": 90,
          "icon": "speed",
          "description": "Bundle optimization, lazy loading, code splitting, rendering optimization, and Core Web Vitals improvements."
        }
      ]
    },
    {
      "id": "backend",
      "title": "Backend & API Development",
      "description": "Building scalable APIs, integrations, and backend services.",
      "items": [
        {
          "name": "Node.js",
          "level": 88,
          "icon": "dns",
          "description": "REST APIs, Event-Driven Systems, and Backend Development."
        },
        {
          "name": "Express.js",
          "level": 88,
          "icon": "router",
          "description": "Middleware Architecture, Authentication, and API Development."
        },
        {
          "name": "NestJS",
          "level": 82,
          "icon": "hub",
          "description": "Modular Architecture, Dependency Injection, and Enterprise Services."
        },
        {
          "name": "REST APIs",
          "level": 92,
          "icon": "settings_ethernet",
          "description": "API Design, Authentication, Versioning, and Integrations."
        },
        {
          "name": "GraphQL & Apollo",
          "level": 90,
          "icon": "api",
          "description": "Apollo Client, Schema Design, Queries, Mutations, and Optimized Data Fetching."
        },
        {
          "name": ".NET API Integration",
          "level": 88,
          "icon": "integration_instructions",
          "description": "Consuming Enterprise .NET REST and GraphQL APIs within Angular Applications."
        },
        {
          "name": "WebSocket / SignalR",
          "level": 86,
          "icon": "hub",
          "description": "Real-Time Communication, Notifications, Live Dashboards, and Event Streaming."
        }
      ]
    },
    {
      "id": "database_cloud",
      "title": "Database & Cloud Technologies",
      "description": "Managing data persistence and cloud infrastructure.",
      "items": [
        {
          "name": "MongoDB",
          "level": 85,
          "icon": "storage",
          "description": "Document Databases, Aggregation Pipelines, and Indexing."
        },
        {
          "name": "SQL",
          "level": 88,
          "icon": "database",
          "description": "Complex Queries, Optimization, and Relational Database Design."
        },
        {
          "name": "MySQL",
          "level": 85,
          "icon": "table_rows",
          "description": "Schema Design, Stored Procedures, and Query Optimization."
        },
        {
          "name": "Sequelize",
          "level": 84,
          "icon": "schema",
          "description": "ORM, Associations, Migrations, and Data Modeling."
        },
        {
          "name": "AWS",
          "level": 80,
          "icon": "cloud",
          "description": "EC2, S3, IAM, CloudFront, and Deployment Workflows."
        },
        {
          "name": "Azure",
          "level": 78,
          "icon": "cloud_queue",
          "description": "App Services, Storage, Functions, and Cloud Hosting."
        }
      ]
    },
    {
      "id": "ai_devops",
      "title": "AI Integration & DevOps",
      "description": "AI-powered solutions, automation, and development workflows.",
      "items": [
        {
          "name": "OpenAI APIs",
          "level": 92,
          "icon": "psychology",
          "description": "Assistants, Structured Outputs, Function Calling, Vision, and Streaming."
        },
        {
          "name": "Google Gemini",
          "level": 90,
          "icon": "auto_awesome",
          "description": "Multimodal AI, Tool Calling, Structured Responses, and AI Workflows."
        },
        {
          "name": "AI Workflow Automation",
          "level": 88,
          "icon": "flowchart",
          "description": "Agent Workflows, Business Process Automation, and AI Integrations."
        },
        {
          "name": "Git",
          "level": 92,
          "icon": "alt_route",
          "description": "Version Control, Branching Strategies, and Collaboration."
        },
        {
          "name": "GitHub",
          "level": 90,
          "icon": "source",
          "description": "Repositories, Pull Requests, CI/CD, and Code Reviews."
        },
        {
          "name": "GitLab / Bitbucket",
          "level": 85,
          "icon": "integration_instructions",
          "description": "Repository Management, Pipelines, and Team Collaboration."
        }
      ]
    }
  ],
  projects: [
    {
      id: "osmos-crm",
      title: "Osmos CRM",
      description: "Enterprise Customer Relationship Management platform designed to streamline lead management, customer engagement, sales tracking, workflow automation, and business reporting through a centralized dashboard.",
      category: "Enterprise Platforms",
      image: "assets/projects/osmos.png",
      tech: ["Angular", "TypeScript", "PrimeNG", "AG Grid", "Node.js", "Express.js", "MySQL", "Chart.js"],
      features: ["Lead and customer lifecycle management", "Role-based access control and permissions", "Advanced reporting and analytics dashboards", "Workflow automation and task management", "Dynamic data grids with filtering and export functionality", "Customer communication and activity tracking"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Enterprise-scale CRM platform serving multiple business operations"
    },
    {
      id: "parts-and-planes",
      title: "Parts and Planes",
      description: "Aviation inventory and procurement management platform focused on aircraft parts tracking, inventory control, supplier management, purchasing workflows, and operational reporting.",
      category: "Enterprise Platforms",
      image: "assets/projects/partsandplanes.png",
      tech: ["Angular", "TypeScript", "AG Grid", "Bootstrap", "Node.js", "Express.js", "MySQL"],
      features: ["Aircraft parts inventory management", "Purchase order and procurement workflows", "Vendor and supplier management", "Advanced search and filtering capabilities", "Inventory tracking and stock monitoring", "Operational and compliance reporting"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Large-scale aviation inventory management solution"
    },
    {
      id: "swipeby",
      title: "Swipeby",
      description: "Digital commerce and ordering platform enabling customers to discover businesses, place orders, manage payments, and improve overall customer engagement through a modern web experience.",
      category: "Business & E-Commerce",
      image: "assets/projects/swipeby.png",
      tech: ["Angular", "TypeScript", "PrimeNG", "Node.js", "Express.js", "MongoDB"],
      features: ["Online ordering and checkout workflows", "Business and customer management", "Responsive user experience", "Order tracking and status management", "Integrated payment workflows", "Customer engagement tools"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Modern digital ordering and commerce platform"
    },
    {
      id: "isils",
      title: "ISILS",
      description: "DNA and laboratory information management system designed to handle sample processing, laboratory workflows, result management, tracking, and operational reporting.",
      category: "Healthcare & Life Sciences",
      image: "assets/projects/isils.png",
      tech: ["Angular", "TypeScript", "Node.js", "Express.js", "MongoDB", "Highcharts"],
      features: ["DNA sample lifecycle tracking", "Laboratory workflow management", "Test result processing and reporting", "Operational analytics dashboards", "Data visualization and monitoring", "Secure record management"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Laboratory workflow automation and tracking system"
    },
    {
      id: "crm-platform",
      title: "CRM Platform",
      description: "Business management application providing customer management, sales operations, reporting, workflow monitoring, and performance analytics for organizational growth.",
      category: "Enterprise Platforms",
      image: "assets/projects/crmplatform.png",
      tech: ["Angular", "TypeScript", "PrimeNG", "MySQL", "Node.js", "Chart.js"],
      features: ["Customer and lead management", "Sales tracking and performance monitoring", "Interactive dashboards", "Role-based user management", "Business reporting and analytics", "Workflow automation"],
      githubUrl: "",
      liveUrl: "",
      featured: false,
      metrics: "Improved customer and sales management processes"
    },
    {
      id: "learnbyte",
      title: "LearnByte",
      description: "Online learning platform providing educational content, course management, learner progress tracking, assessments, and knowledge-sharing capabilities.",
      category: "EdTech & Assessment",
      image: "assets/projects/learnbyte.png",
      tech: ["Angular", "TypeScript", "Bootstrap", "Node.js", "MongoDB"],
      features: ["Course and content management", "Student progress tracking", "Interactive learning experience", "Assessment and evaluation modules", "Responsive educational platform", "User and enrollment management"],
      githubUrl: "https://learnbyte.web.app",
      liveUrl: "https://learnbyte..web.app",
      featured: false,
      metrics: "Digital learning and educational management platform"
    },
    {
      id: "exbook",
      title: "ExBook",
      description: "Book exchange and management platform designed to connect users, manage book inventories, facilitate exchanges, and improve resource accessibility.",
      category: "Business & E-Commerce",
      image: "assets/projects/exbook.png",
      tech: ["Angular", "TypeScript", "Bootstrap", "Node.js", "MongoDB"],
      features: ["Book listing and management", "Book exchange workflows", "User profile management", "Search and filtering capabilities", "Inventory tracking", "Responsive user experience"],
      githubUrl: "",
      liveUrl: "",
      featured: false,
      metrics: "Book sharing and exchange management solution"
    },
    {
      id: "govjobshub",
      title: "GovJobsHub",
      description: "Government job portal providing job notifications, recruitment updates, eligibility details, application guidance, and examination information.",
      category: "Business & E-Commerce",
      image: "assets/projects/govjobshub.png",
      tech: ["Angular", "TypeScript", "Bootstrap", "Node.js", "MongoDB"],
      features: ["Government job listings", "Recruitment notification management", "Search and category filtering", "Application guidance resources", "Exam and result updates", "Mobile responsive design"],
      githubUrl: "",
      liveUrl: "",
      featured: false,
      metrics: "Centralized government job information platform"
    },
    {
      id: "portfolio",
      title: "Personal Portfolio",
      description: "Modern developer portfolio showcasing professional experience, projects, skills, achievements, and technical expertise through an interactive user experience.",
      category: "Portfolio & Personal Sites",
      image: "assets/projects/personalportfolio.png",
      tech: ["Angular", "TypeScript", "Tailwind CSS", "PrimeNG"],
      features: ["Interactive project showcase", "Professional timeline visualization", "Skills and technology presentation", "Responsive modern UI design", "Dynamic portfolio sections", "Performance-optimized architecture"],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Comprehensive professional portfolio platform"
    },
    {
      id: "littlebuds",
      title: "Little Buds Garden Play School",
      description: "A fully responsive preschool website developed for Little Buds Garden Play School. The platform showcases admissions, academics, faculty, events, notices, gallery, contact information, and inquiry management with SEO optimization and server-side rendering.",
      category: "School Website",
      image: "assets/projects/littlebuds.png",
      tech: [
        "Angular",
        "TypeScript",
        "SCSS",
        "Angular SSR",
        "EmailJS",
        "Hostinger"
      ],
      features: [
        "SEO-optimized architecture",
        "Server-side rendering (SSR)",
        "Online admission inquiry system",
        "Contact and communication forms",
        "Events and notices management",
        "Faculty and gallery sections",
        "Mobile-first responsive design",
        "Accessibility-focused implementation"
      ],
      githubUrl: "",
      liveUrl: "https://lbgpssupaul.web.app",
      featured: true,
      metrics: "Production-ready school management and admissions website"
    },
    {
      id: "stxaviers",
      title: "St. Xavier's Public School",
      description: "A comprehensive school website developed for St. Xavier's Public School, Supaul. The platform provides admissions information, academic programs, faculty profiles, events, blogs, fee structures, results, gallery management, and inquiry handling through a modern responsive interface.",
      category: "School Website",
      image: "assets/projects/stxaviers.png",
      tech: [
        "Angular",
        "TypeScript",
        "SCSS",
        "Angular SSR",
        "EmailJS",
        "Express",
        "Hostinger"
      ],
      features: [
        "SEO-optimized server-side rendering",
        "Online admission inquiry system",
        "Academic and curriculum showcase",
        "Faculty and leadership profiles",
        "School events and blog management",
        "Fee structure and result sections",
        "Integrated Google Maps location",
        "Mobile-first responsive design",
        "EmailJS contact integration",
        "Performance-focused prerendering"
      ],
      githubUrl: "",
      liveUrl: "https://stxavierspublicschools.in",
      featured: true,
      metrics: "Production-ready educational institution website with admissions and information management"
    },
    {
      id: "devsight",
      title: "DevSight",
      description: "A modern developer toolbox built with Angular 21, providing privacy-focused, offline-first utilities for developers. The platform includes JSON tools, Angular generators, TypeScript utilities, RxJS visualizers, security tools, regex testing, SEO generators, CSS playgrounds, and productivity-focused developer resources.",
      category: "Developer Tools",
      image: "assets/projects/devsight.png",
      tech: [
        "Angular 21",
        "TypeScript",
        "Angular Material",
        "Angular SSR",
        "Express",
        "RxJS",
        "Tailwind CSS",
        "Google GenAI",
        "Motion"
      ],
      features: [
        "JSON formatter, validator, and minifier",
        "Angular component and service generators",
        "JWT decoder and security utilities",
        "Password and UUID generators",
        "Regex testing and debugging studio",
        "RxJS stream visualization tools",
        "TypeScript interface and model generators",
        "SEO meta tag and schema generators",
        "CSS and Tailwind visual playgrounds",
        "Unix timestamp and date-time converters",
        "100% client-side privacy-focused processing",
        "Server-side rendering with Angular SSR",
        "Mobile-first responsive design",
        "Static content pages with SEO optimization"
      ],
      githubUrl: "",
      liveUrl: "https://devsight.dev",
      featured: true,
      metrics: "Enterprise-grade Angular 21 developer toolbox featuring 10+ utility categories and privacy-first offline processing"
    },
    {
      id: "examio",
      title: "Examio",
      description: "An intelligent assessment platform that helps developers, students, and job seekers evaluate their skills through interactive coding challenges, aptitude tests, and competitive exam simulations. Built with Angular and optimized for performance, analytics, and user engagement.",
      category: "EdTech & Skill Assessment",
      image: "assets/projects/examio.png",
      tech: [
        "Angular 18",
        "TypeScript",
        "RxJS",
        "Tailwind CSS",
        "SCSS",
        "Highlight.js",
        "JSON-LD SEO",
        "Google Authentication"
      ],
      features: [
        "Interactive coding assessments",
        "Programming language-specific quizzes",
        "Technical interview preparation",
        "Aptitude and reasoning examinations",
        "Competitive exam mock tests",
        "Real-time countdown timers",
        "Automatic submission and answer locking",
        "Custom quiz generation workflows",
        "Difficulty-based question filtering",
        "Detailed scorecards and reports",
        "Performance tracking dashboard",
        "Solution explanations and review mode",
        "SEO-ready architecture",
        "Social sharing metadata support",
        "Responsive cross-device experience"
      ],
      githubUrl: "",
      liveUrl: "https://examio-app.com",
      featured: true,
      metrics: "Smart assessment platform delivering coding, aptitude, and competitive exam testing with advanced analytics and configurable exam simulations"
    },
    {
      id: "epic",
      title: "EPIC",
      description: "An enterprise-grade pharmaceutical regulatory and quality management platform used to oversee medicine release testing, product compliance, stability analysis, and approval workflows across multiple countries. In this project, I worked as a key developer responsible for implementing critical frontend functionalities, building complex Angular 19 modules, and integrating GraphQL-based data services to support global regulatory operations. The system centralizes complex regulatory processes, laboratory testing data, and quality assurance operations into a unified analytics-driven ecosystem.",
      category: "Healthcare & Life Sciences",
      image: "assets/projects/epic.png",
      tech: [
        "Angular 19",
        "GraphQL",
        ".NET Core API",
        "TypeScript",
        "RxJS",
        "ECharts",
        "AG Grid",
        "D3.js",
        "EJS Templating",
        "Interactive Maps",
        "Workflow Diagrams",
        "SQL Server"
      ],
      features: [
        "End-to-end pharmaceutical release testing management",
        "Multi-country regulatory compliance workflows",
        "Country-specific rules, validation, and approval processes",
        "Medicine stability and laboratory testing analysis",
        "Batch release lifecycle tracking and monitoring",
        "Advanced regulatory reporting dashboards",
        "Interactive charts, graphs, and KPI visualizations",
        "Enterprise-grade data grids with filtering and export",
        "Geographical compliance visualization using maps",
        "Process flow and workflow diagram visualization",
        "Documented regulatory submission tracking",
        "Audit-ready compliance history and traceability",
        "Real-time operational insights and analytics",
        "Dynamic UI rendering using EJS templates for reports",
        "Scalable GraphQL-based data aggregation layer"
      ],
      githubUrl: "",
      liveUrl: "",
      featured: true,
      metrics: "Enterprise pharmaceutical platform supporting global medicine release testing, regulatory compliance, batch quality analysis, and multi-country approval workflows with advanced analytics and visualization systems"
    },
    {
      id: "healthorbit",
      title: "HealthOrbit AI",
      description: "A modern AI-driven healthcare platform designed to streamline health data insights, patient-centric workflows, and intelligent healthcare automation. In this project, I worked as an Angular developer, contributing to the development of key frontend modules, reusable UI components, and performance-optimized application features to enhance user experience and platform responsiveness.",
      category: "AI Healthcare Platform",
      image: "assets/projects/healthorbit.png",
      tech: [
        "Angular",
        "TypeScript",
        "RxJS",
        "SCSS",
        "REST APIs",
        "HTML5",
        "CSS3",
        "AI Integration"
      ],
      features: [
        "AI-powered healthcare insights dashboard",
        "Patient data visualization and management",
        "Interactive and responsive UI components",
        "Role-based access and user workflows",
        "Real-time data updates and API integration",
        "Modular and reusable Angular architecture",
        "Performance-optimized frontend rendering",
        "Healthcare analytics and reporting views",
        "Secure and scalable application structure"
      ],
      githubUrl: "",
      liveUrl: "https://healthorbit.ai/",
      featured: true,
      metrics: "AI-powered healthcare platform enabling intelligent data insights, workflow automation, and modern patient-centric digital experiences"
    }
  ],
  aiShowcase: {
    title: "AI & Cognitive Integration Showcase",
    description: "A detailed catalog of custom-engineered AI automation flows, prompt patterns, and neural assets built using Gemini & industry best-practices.",
    items: [
      {
        id: "cog-1",
        title: "Intelligent Retrieval-Augmented Generation (RAG)",
        description: "Custom vector search index and context summarization stack connecting structured SQL databases directly with foundation reasoning models.",
        icon: "fact_check",
        badge: "Production Ready",
        tech: "Node.js / Express / Semantic Search",
        details: [
          "Chunking text using specific sliding window ratios to keep key facts",
          "Injecting custom prompt context filters on-the-fly to limit model hallucinations",
          "Automated fallback routes when database index scores fall below threshold"
        ]
      },
      {
        id: "cog-2",
        title: "Deterministic Structured Schema Forcing",
        description: "Designing structured configuration templates utilizing explicit schema definitions to enforce standard system outputs.",
        icon: "integration_instructions",
        badge: "99.8% Reliability",
        tech: "Gemini Schema API / TypeScript",
        details: [
          "Restricting model outputs to precise JSON interfaces without post-processing regexes",
          "Strict validation loops raising instant retry guidelines on broken payloads",
          "Pre-compiled typings aligning directly with client database contracts"
        ]
      },
      {
        id: "cog-3",
        title: "Autonomous Agent Tool Orchestrator",
        description: "An operations middleware mapping active API endpoints as functional tools for autonomous call cycles.",
        icon: "settings_suggest",
        badge: "Advanced",
        tech: "Node.js / Express / Tool Calling",
        details: [
          "Declaring safe backend routes as tool parameters maps",
          "Strict multi-turn state controller handling parallel function call requests",
          "Custom validation gates requiring authorized approval of transactional requests"
        ]
      }
    ]
  },
  caseStudies: [
    {
      id: "case-1",
      title: "Optimizing Multi-Tiers Cost and Latency",
      projectType: "Enterprise AI Infrastructure",
      problem: "A client software spent $14k monthly on foundation API calls with response delays averaging 4.2 seconds, stalling vital user activities.",
      solution: "Engineered a strict dual-path reasoning network on the Node backend. Introduced a local cached semantic database and configured contextual routing rules to resolve common questions immediately without hitting the foundation LLM.",
      architecture: [
        "Client browser interface -> Express server API controller gateway",
        "Semantic search local cache validator checking historical entries match profiles",
        "High-performance contextual router sending to gemini-3.1-flash-lite for general needs and gemini-3.5-flash for complex instructions",
        "Response cache indexing payloads instantly into database index catalogs"
      ],
      challenges: "Balancing strict accuracy thresholds to prevent historical caching responses from feeding stale suggestions to client users.",
      improvements: [
        "Reduced Monthly API Bills: 78% reduction ($14,000 to $3,080)",
        "Accelerated Core Response Speeds: From 4.2s average to 450ms matching cached segments",
        "Optimized Success Ratings: Satisfied query feedback rose to 94.6%"
      ],
      outcome: "Designed a lightweight, highly resilient Express microservice that optimized foundation API calls to only necessary tasks, significantly optimizing operational costs.",
      metrics: "78% Cost Drop & Speed Jumped 9x"
    },
    {
      id: "case-2",
      title: "Migrating Legacy Systems to Reactive Standalone Angular",
      projectType: "SaaS Dashboard Redesign",
      problem: "A high-traffic admin site loaded under heavy data arrays, causing browser memory usage to exceed 2.4 GB and resulting in severe page lag.",
      solution: "Refactored the core application into Angular zoneless standalone nodes. Swapped out obsolete NgModules for reactive Signals, implemented virtual grid structures, and optimized server-side rendering strategies.",
      architecture: [
        "Angular template standalone layouts binding directly to reactive Signals",
        "Optimized server side rendering engine serving cached layout assets",
        "Virtual scrolling collection lists keeping screen DOM counts constant at under 120 elements"
      ],
      challenges: "Safely decoupled complex multi-level root module chains without breaking historic client routes and assets paths.",
      improvements: [
        "Secured Browser Memory Efficiency: Slashed memory usage from 2.4 GB down to 210 MB",
        "Improved Page Render Speed: Initial load reduced from 12.8 seconds to 1.9 seconds",
        "Improved Accessibility: Resolved template structures to fully achieve strict WCAG 2.1 AA scores"
      ],
      outcome: "Built a lightning-fast, accessible workspace interface that delivers responsive visual updates even when rendering massive datasets.",
      metrics: "91% Memory Slashed | WCAG AA Certified"
    }
  ],
  experience: [
    {
      id: "edu-1",
      role: "10th (Matriculation)",
      company: "Bihar School Examination Board (BSEB)",
      location: "Bihar, India",
      period: "2015 - 2016",
      achievements: [
        "Completed secondary education with a strong foundation in Mathematics, Science, Languages, and Social Studies.",
        "Developed analytical and problem-solving skills through academic coursework.",
        "Achieved an overall score of 75.40%."
      ],
      type: "education",
      skillsUsed: ["Mathematics", "Science", "Social Studies", "Languages"],
      metricsText: "Percentage: 75.40%"
    },
    {
      id: "edu-2",
      role: "12th (Intermediate - Science)",
      company: "Bihar School Examination Board (BSEB)",
      location: "Bihar, India",
      period: "2016 - 2018",
      achievements: [
        "Pursued Science stream with a focus on Mathematics, Physics, and Chemistry.",
        "Strengthened logical reasoning and quantitative aptitude skills.",
        "Successfully completed Intermediate education with 66.20% marks."
      ],
      type: "education",
      skillsUsed: ["Mathematics", "Physics", "Chemistry", "Problem Solving"],
      metricsText: "Percentage: 66.20%"
    },
    {
      id: "edu-3",
      role: "B.Tech (Computer Science & Engineering)",
      company: "Gulzar Group of Institutes, IK Gujral PTU",
      location: "Khanna, Punjab, India",
      period: "2018 - 2022",
      achievements: [
        "Completed undergraduate studies in Computer Science and Engineering.",
        "Specialized in programming, algorithms, software development, and database management.",
        "Built a strong foundation for a professional career in software engineering.",
        "Graduated with an overall academic score of 75.53% (Grade A)."
      ],
      type: "education",
      skillsUsed: [
        "Programming",
        "Data Structures",
        "Algorithms",
        "Database Management",
        "Software Engineering"
      ],
      metricsText: "Percentage: 75.53% (A)"
    },
    {
      id: "job-1",
      role: "Software Development Intern",
      company: "Anviam Solutions Pvt. Ltd.",
      location: "Mohali, Phase 8B, India",
      period: "Feb 2022 - Aug 2022",
      achievements: [
        "Worked as an intern for 6 months, gaining hands-on experience with HTML, CSS, and JavaScript.",
        "Developed proficiency in Angular, TypeScript, and Angular Material.",
        "Built responsive user interfaces using Angular Material components.",
        "Collaborated with team members to integrate frontend applications with backend APIs."
      ],
      type: "work",
      skillsUsed: [
        "HTML",
        "CSS",
        "JavaScript",
        "Angular",
        "TypeScript",
        "Angular Material"
      ],
      metricsText: "6 Months Internship"
    },
    {
      id: "job-2",
      role: "Software Developer",
      company: "Anviam Solutions Pvt. Ltd.",
      location: "Mohali, Phase 8B, India",
      period: "Aug 2022 - Aug 2024",
      achievements: [
        "Developed and maintained frontend applications using Angular, Angular CLI, and Angular Material.",
        "Implemented responsive user interfaces with Bootstrap and Tailwind CSS.",
        "Integrated interactive dashboards and reports using Chart.js, mChart, and Highcharts.",
        "Collaborated with backend teams to integrate Angular applications with Node.js and Express.js APIs.",
        "Designed and implemented scalable RESTful APIs using Node.js and Express.js.",
        "Managed databases including MySQL and MongoDB.",
        "Implemented authentication and authorization using JWT and OAuth.",
        "Utilized Git, GitHub, GitLab, and Bitbucket for version control and collaboration."
      ],
      type: "work",
      skillsUsed: [
        "Angular",
        "Angular Material",
        "TypeScript",
        "Bootstrap",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MySQL",
        "MongoDB",
        "JWT",
        "OAuth",
        "Git"
      ],
      metricsText: "2+ Years Professional Experience"
    },
    {
      id: "edu-4",
      role: "MBA (Business Analytics)",
      company: "Lovely Professional University",
      location: "Punjab, India",
      period: "2024 - 2026",
      achievements: [
        "Currently pursuing MBA with specialization in Business Analytics.",
        "Developing expertise in business intelligence, analytics, and data-driven decision making.",
        "Combining technical and managerial skills to solve complex business challenges."
      ],
      type: "education",
      skillsUsed: [
        "Business Analytics",
        "Data Analysis",
        "Business Intelligence",
        "Strategic Management"
      ],
      metricsText: "Pursuing"
    },
    {
      id: "job-3",
      role: "Angular Developer",
      company: "Jalson Business Solutions LLP",
      location: "SAS Nagar, A-28(C), Phase 7, India",
      period: "Sep 2024 - Present",
      achievements: [
        "Developing and maintaining enterprise-level web applications using Angular Standalone Components and TypeScript.",
        "Integrated GraphQL APIs and .NET backend services to build scalable and high-performance applications.",
        "Implemented advanced data visualization solutions using charts, graphs, dashboards, and diagram components.",
        "Worked extensively with Syncfusion EJ2 components including Grid, Chart, Diagram, and Data Management controls.",
        "Integrated AI-powered features and services into business applications to enhance automation and user experience.",
        "Led the development and maintenance of core product functionalities, ensuring scalability, performance, and reliability.",
        "Collaborated with cross-functional teams to design and deliver feature-rich enterprise solutions.",
        "Designed and developed the company project 'Credible Planning' from the ground up, contributing to architecture, UI development, and feature implementation."
      ],
      type: "work",
      skillsUsed: [
        "Angular",
        "TypeScript",
        "Angular Standalone Components",
        "GraphQL",
        ".NET API Integration",
        "Syncfusion EJ2",
        "Charts & Data Visualization",
        "Diagram Components",
        "AI Integration",
        "REST APIs",
        "JavaScript",
        "HTML",
        "CSS"
      ],
      metricsText: "Enterprise Product Development"
    }
  ],
  blog: [
    {
      id: "blog-1",
      title: "Structuring Scaleable Enterprise Folders with Angular Solutions",
      excerpt: "An in-depth guide on designing modular workspaces utilizing standalone directory layouts, reactive states, and localized routing paths.",
      category: "Angular",
      readTime: "6 min read",
      date: "May 18, 2026",
      tags: ["Angular", "Architecture", "TypeScript"],
      coverImage: "assets/article/article.png",
      seoTitle: "Structuring Scalable Enterprise Folders with Angular 21 | Web Architecture",
      seoDescription: "Examine advanced architecture concepts for corporate Angular applications: structure standalones, map nested routes, organize custom scopes, and design signals.",
      seoKeywords: ["Angular 21", "Enterprise Folders", "Zoneless Architecture", "Signals Development", "TypeScript Scalability"],
      contentSections: [
        {
          heading: "The Shift to Lightweight Standalone Frameworks",
          paragraphs: [
            "With the release of Angular's modular-free system, the traditional approach of structuring applications through rigid NgModule declarations has been fully replaced. Modern enterprise scale projects require a directory format that is immediately scannable, minimizes developer overhead, and supports seamless lazy-loading at the routing level.",
            "Instead of declaring global sharing modules, each high-tier visual view exists in its own workspace folder. We categorize core functionalities into features (routing blocks), components (reusable UI items like buttons and input selectors), services (data layers running the business logic), and models (declarative typescript interfaces)."
          ]
        },
        {
          heading: "Zoneless Strategy & State Routing Setup",
          paragraphs: [
            "Removing the heavy overhead of Zone.js is highly critical to boosting performance and reaching near-instant browser response times. When zoneless capability is deployed, change detection triggers on local signals update rather than broad browser micro-events. This guarantees that only active parts of the DOM re-evaluate.",
            "By associating route modules directly with standalone modules through dynamic import statements (using `loadComponent`), browser code bundles are split into fine-grained assets. Each dynamic page is loaded strictly upon demand, reducing initial bundle transfer payloads by up to 55%."
          ]
        },
        {
          heading: "Architectural Guidelines & Recommendations",
          paragraphs: [
            "When dealing with multi-team work environments, strict lint layers should enforce separation rules. Reusable visual components must remain fully dumb or presentation-only, receiving inputs as signals and firing events via output emulators. Store your state in dedicated, micro-scoped root services and consume via reactive signal getters.",
            "Using this clean methodology, you scale workspaces into hundreds of independent feature routes safely, avoiding cyclical dependency locks and keeping styling boundaries encapsulated through utility classes."
          ]
        }
      ]
    },
    {
      id: "blog-2",
      title: "Maximizing GraphQL Transmission Efficiencies with Segmented Query Limits",
      excerpt: "Practical tactics for designing efficient schema resolvers, preventing cyclical relationship fetching traps, and optimizing server database operations.",
      category: "GraphQL",
      readTime: "8 min read",
      date: "April 29, 2026",
      tags: ["GraphQL", "Database", "Node.js"],
      coverImage: "assets/article/article.png",
      seoTitle: "Maximizing GraphQL Transmission Efficiencies | API Tuning & Schema Optimization",
      seoDescription: "Learn how to optimize GraphQL transfer payloads, secure deep resolver nested relationships, solve N+1 database querying issues, and configure schema lookahead metrics.",
      seoKeywords: ["GraphQL Optimization", "N+1 Problem Solve", "Schema Resolvers", "Node.js API Tuning", "Enterprise Microservices"],
      contentSections: [
        {
          heading: "The Hidden Pitfalls of Unlimited Fetch Graph Systems",
          paragraphs: [
            "GraphQL provides client clients with outstanding capabilities to outline exact data formats, but this versatility places an immense burden back onto the application database layer. Without structured safety controls, deep nested queries can easily trigger hundreds of unplanned roundtrip database executions, resulting in severe CPU spikes.",
            "The N+1 select querying bug is the primary offender in backend bottlenecks. When resolvers recurse lists of records blindly, single requests translate to massive SQL loads. Overcoming this requires applying standardized analytical steps and adopting sophisticated batching mechanisms."
          ]
        },
        {
          heading: "Deploying DataLoader Batching Engines",
          paragraphs: [
            "A reliable solution to query nesting overhead is the deployment of batch loading concepts (such as DataLoader middleware). By collecting individual database requests within a single tick of the event loop, DataLoader aggregates primary identifiers into a single dynamic bulk query.",
            "This reduces database interaction load down to single digit inquiries, safeguarding microservice runtimes and preventing connection exhaustions. Furthermore, configuring query cost analyzers enables administrators to block complex nesting actions before they target database clusters."
          ]
        },
        {
          heading: "Data Pruning and Field-Level Analytics",
          paragraphs: [
            "By parsing query information parameters (AST records), servers can adaptively determine exactly which data columns are requested by the client. If an article search ignores high-weight text blocks, the server avoids fetching those storage records entirely.",
            "Structuring microservice APIs around schema-driven constraints, strict execution limits, and custom rate-limit thresholds ensures extreme stability and achieves predictable transmission rates across massive operations."
          ]
        }
      ]
    },
    {
      id: "blog-3",
      title: "The Ultimate Framework for High-Reliability Model Integrations",
      excerpt: "How to bind server routes with strict JSON templates to guarantee structured API outputs and eliminate formatting failures.",
      category: "AI",
      readTime: "10 min read",
      date: "March 12, 2026",
      tags: ["AI Tools", "TypeScript", "Express.js"],
      coverImage: "assets/article/article.png",
      seoTitle: "High-Reliability Generative Model Integrations | AI Developer Playbook",
      seoDescription: "Discover how to structure backend Express pathways with strict JSON schema declarations using the Google GenAI SDK to secure predictable responses.",
      seoKeywords: ["Gemini API", "Google GenAI SDK", "Structured JSON Schema", "AI Integrations", "TypeScript Backend"],
      contentSections: [
        {
          heading: "The Challenge of Model Output Unpredictability",
          paragraphs: [
            "Bringing generative models into corporate transactional channels is often tricky due to natural language variance. When an application route expects an array of structured JSON data for parsing, a simple conversational text wrapper will lead to server errors and page crashes.",
            "A robust enterprise system must configure clear structural boundaries. We must mandate that generative pipelines return strict JSON schemas directly from the engine, avoiding loose parsing heuristics or fragile regex-based formatting attempts."
          ]
        },
        {
          heading: "Enforcing Strict Responses via @google/genai Schemas",
          paragraphs: [
            "Leveraging Google's modern `@google/genai` TypeScript SDK, engineers can supply explicit JSON definitions within model configurations. This forces the underlying motor to construct its answer matching the design blueprint precisely.",
            "By declaring exact keys, typing definitions, and required structures, your backend handler gets fully predictable, error-free payloads. This setup completely eliminates json-parsing check crashes and enables immediate binding to Angular signals on the interface layer."
          ]
        },
        {
          heading: "Graceful Fallbacks and Semantic Filtering",
          paragraphs: [
            "In additional to strict interfaces, backend services must encapsulate generative workflows with clear safety strategies. In cases of API downtime or latency limits, cache pipelines should supply localized semantic fallback data smoothly.",
            "Configuring localized model validators alongside robust validation middlewares guarantees absolute client uptime and represents the gold standard for full-stack generative web architectures."
          ]
        }
      ]
    }
  ],
  testimonials: [
    {
      id: "test-1",
      name: "Sarah Jenkins",
      position: "VP of Product",
      company: "ApexAnalytics",
      feedback: "Praveen did an outstanding job redesigning our telemetries interface. His Angular Signal configuration turned our laggy interface into an ultra-responsive workspace. Exceptional visual design combined with elite technical expertise.",
      avatar: "assets/banner.jpg"
    },
    {
      id: "test-2",
      name: "Marcus Aurelius",
      position: "CTO",
      company: "Synthetica AI",
      feedback: "An AI integration master. Praveen structured a seamless Express API utilizing Google's schema-forcing models that resolved all our response format bugs. The 'Ask AI About Me' feature on this site is a perfect showcase of his skills.",
      avatar: "assets/banner.jpg"
    }
  ],
  githubStats: {
    username: "praveenbgp6",
    contributionsThisYear: 1478,
    repos: [
      {
        name: "angular-signals-dashboard",
        description: "A premium boilerplate for dashboard layouts using zoneless architecture, tailwind transitions and signals pipeline.",
        stars: 1,
        forks: 32,
        language: "TypeScript",
        updatedAt: "2 days ago"
      },
      {
        name: "express-gemini-agent",
        description: "Sophisticated agent server using the @google/genai SDK, structured outputs and automatic function-calling integrations.",
        stars: 1,
        forks: 54,
        language: "TypeScript",
        updatedAt: "1 week ago"
      },
      {
        name: "d3-flow-chart",
        description: "Custom lightweight flow charts engine optimized for reactive UI widgets.",
        stars: 1,
        forks: 12,
        language: "JavaScript",
        updatedAt: "3 weeks ago"
      }
    ]
  },
  presetQuestions: [
    { id: "q1", question: "Can you summarize Praveen's experience and background?", category: "Summary" },
    { id: "q2", question: "What projects has he built using Angular and AI integrations?", category: "Work" },
    { id: "q3", question: "What is his experience in cloud deployment or databases?", category: "Tech" },
    { id: "q4", question: "Can he build custom SaaS apps or enterprise consoles?", category: "SaaS" },
    { id: "q5", question: "What sets him apart as an AI Integration Specialist?", category: "AI Specialist" }
  ],
  services: [
    {
      id: 1,
      icon: "web",
      title: "Angular Development",
      description: "Crafting dynamic, scalable and responsive Angular applications with clean architecture and exceptional user experience."
    },
    {
      id: 2,
      icon: "brush",
      title: "UI/UX Designing",
      description: "Designing modern and intuitive interfaces using Angular Material, PrimeNG, Bootstrap and Tailwind CSS."
    },
    {
      id: 3,
      icon: "palette",
      title: "Custom Styling",
      description: "Building unique visual identities through advanced CSS, SCSS, animations and custom design systems."
    },
    {
      id: 4,
      icon: "bar_chart",
      title: "Data Visualization",
      description: "Creating insightful dashboards using Chart.js, Highcharts and other visualization libraries."
    },
    {
      id: 5,
      icon: "dns",
      title: "Node.js & Express",
      description: "Developing secure and high-performance backend services with Node.js and Express.js."
    },
    {
      id: 6,
      icon: "storage",
      title: "Database Management",
      description: "Designing and managing MySQL, MongoDB, Sequelize and TypeORM based data solutions."
    },
    {
      id: 7,
      icon: "api",
      title: "API Development",
      description: "Building scalable REST APIs and backend integrations for seamless communication between systems."
    },
    {
      id: 8,
      icon: "devices",
      title: "Web Applications",
      description: "Developing tailor-made business applications with Angular, Node.js and cloud-ready architecture."
    },
    {
      id: 9,
      icon: "person",
      title: "Portfolio Websites",
      description: "Creating modern portfolio websites that highlight personal brands, projects and achievements."
    },
    {
      id: 10,
      icon: "shopping_cart",
      title: "E-Commerce Solutions",
      description: "Building scalable online stores with secure payments, product management and optimized performance."
    },
    {
      id: 11,
      icon: "school",
      title: "E-Learning Solutions",
      description: "Developing interactive learning platforms with course management and student engagement features."
    },
    {
      id: 12,
      icon: "hub",
      title: "Real-Time Applications",
      description: "Implementing WebSockets and Socket.IO powered systems for live updates and collaboration."
    }
  ],
  ui: {
    layout: {
      themeToggleTitle: "Toggle Visual Theme",
      closeNavigationTitle: "Close Navigation Menu",
      openNavigationTitle: "Open Navigation Menu",
      moreActions: "More Actions",
      visualTheme: "Visual Theme",
      lightMode: "Light Mode",
      darkMode: "Dark Mode",
      toTopTitle: "Scroll back up to standard welcome message",
      toTopLabel: "To Top",
      copyrightSuffix: "All operations recorded.",
      angularCredit: "Designed with Zoneless Angular 21 Standalone.",
      chatTitle: "Praveen's Digital Twin",
      chatPoweredBy: "Powered by Gemini 3.5 Flash",
      minimizeChatTitle: "Minimize chat panel",
      visitorLabel: "Visitor",
      assistantLabel: "Assistant AI",
      assistantThinking: "Assistant AI is thinking...",
      chatPlaceholder: "Ask AI about developer skills, cases...",
      openChatTitle: "Open AI Digital Agent assistant widget",
      initialChatMessage: "Hello! I am Praveen's AI Assistant. Ask me anything about his technical stack, key projects, cloud experience, or availability!",
      chatFallbackMessage: "I are experiencing slight difficulties establishing connection with my cognitive core. Please try again, or connect directly through email above!"
    },
    home: {
      availability: "Available for Hire",
      greetingPrefix: "Hi, I am",
      primaryCta: "View Projects",
      secondaryCta: "Hire Me",
      resumeCta: "Resume",
      connectLabel: "Connect:",
      profileConfigLabel: "profile.config",
      yearsShortLabel: "yrs",
      codeConst: "const",
      codeName: "name",
      codeExp: "exp",
      codeRole: "role",
      codeRoleValue: "Angular Developer",
      profileImageAlt: "Praveen Kumar Profile",
      servicesBadge: "Features",
      servicesTitle: "What I",
      servicesAccent: "Do?",
      servicesDescription: "Delivering scalable web solutions, intuitive interfaces, and modern full-stack architectures powered by Angular, Node.js, AI, and cloud technologies.",
      typingTitles: ["Angular Developer", "Node.js Engineer", "AI App Builder", "Full Stack Engineer"]
    },
    skills: {
      title: "Technical",
      accent: "Capabilities",
      suffix: "& Frameworks",
      description: "Praveen's modular, secure full stack engineering toolkit refined across production cloud scales and automated intelligence setups."
    },
    projects: {
      title: "Featured",
      accent: "Case Projects",
      description: "A selection of modern web creations and analytics workspaces designed with strict load limits, accessible structures, and fully responsive grid flows.",
      allFilter: "All",
      viewDetails: "View Details",
      githubTitle: "View on GitHub",
      liveTitle: "Visit Live Demopage",
      closeDialogTitle: "Close dialog panel",
      metricPrefix: "Speed and performance stats:",
      featuresHeading: "Key Engineering Components:",
      techHeading: "Engineered With:",
      repositoryLabel: "Repository",
      liveSiteLabel: "Live Site URL"
    },
    aiHub: {
      titlePrefix: "AI &",
      accent: "Cognitive Integrations",
      titleSuffix: "Hub",
      description: "A showcase of clean model schema design architectures and secure multi-turn tool calling middleware setups engineered for maximum reliability.",
      specsHeading: "Security & Performance Specs:"
    },
    caseStudies: {
      title: "System",
      accent: "Architecture Cases",
      description: "Deep-dives displaying challenge landscapes, custom RAG integrations, and core standalone optimizations.",
      challengeHeading: "Challenge Narrative:",
      solutionHeading: "Solution Config:",
      architectureHeading: "Visual Flow Architecture:",
      stepPrefix: "T",
      obstaclesHeading: "Unresolved Obstacles Checked:",
      gainsHeading: "Core Performance Gains Checked:",
      outcomeLabel: "Outcome:"
    },
    timeline: {
      title: "Professional",
      accent: "Timeline",
      description: "Praveen's commercial accomplishments optimizing workflows and spearheading full stack modules across rapid milestones.",
      filters: [
        { id: "all", label: "All Milestones", icon: "all_inclusive" },
        { id: "work", label: "Work Experience", icon: "business_center" },
        { id: "education", label: "Education & Honors", icon: "school" }
      ],
      emptyTitle: "No milestone records match this filter parameter.",
      emptyDescription: "Try choosing another filter category tab to view other tracks of Praveen's curriculum."
    },
    blog: {
      title: "Technical",
      accent: "Insights",
      suffix: "& Stacks",
      description: "Blogs written by Praveen reviewing design schemas, scaling structures, and autonomous integrations.",
      readArticle: "Read Full Article",
      githubTitle: "GitHub Commits",
      githubAccent: "Activity Analytics",
      githubDescription: "A rendering of actual codebase changes and public open-source boilers updated to active profiles.",
      contributionsLabel: "contributions",
      commitsThisYear: "commits this year",
      commitActivityTitle: "Commits activity log.",
      lessLabel: "Less",
      moreLabel: "More",
      codeActivityMetrics: "Code Activity Metrics (Angular vs Node):",
      chartLabels: ["Angular", "Node", "GraphQL", "SQL/Mongo"],
      starsLabel: "stars",
      forksLabel: "forks"
    },
    blogDetail: {
      backToList: "Back to blogs",
      shareText: "Share Article",
      shareDescription: "Help spread the word about this research. Feel free to copy and share the local address with other engineering teams.",
      copyLinkTitle: "Copy Link",
      urlLinkLabel: "URL Link",
      sharePdfTitle: "Share PDF",
      socialsLabel: "Socials",
      readMoreTitle: "Read More",
      caseStudiesLabel: "Case Studies",
      relatedHeading: "Related",
      relatedAccent: "Insights",
      relatedDescription: "Read other architectural and database engineering notes written by Praveen.",
      readMoreBtn: "Read Full Post",
      notFoundHeading: "Article Not Found",
      notFoundDescription: "The requested technical insight could not be retrieved from the server database.",
      notFoundAction: "Explore Portfolio Blogs",
      fallbackSeoTitle: "Technical Insight Not Found | Praveen BGP"
    },
    contact: {
      testimonialsTitle: "Trusted by",
      testimonialsAccent: "Collaborators",
      testimonialsDescription: "Client feedback appreciating Praveen's agile deployment capabilities, clean structure standards, and responsive system updates.",
      previousTestimonialTitle: "Previous Testimonial",
      nextTestimonialTitle: "Next Testimonial",
      title: "Initiate",
      accent: "Connection",
      description: "Coordinate call schedules via Calendly, trigger direct emails, or consult the automatic AI Assistant representing Praveen's resume.",
      contactParameters: "Contact Parameters",
      locationLabel: "Location:",
      emailLabel: "E-Mail Address:",
      scheduleLabel: "Schedule Sync Meeting:",
      calendlyDisplay: "calendly.com/praveen-kumar",
      gridIndex: "grid_index: IND.BLR",
      coordinates: "12.9716° N, 77.5946° E",
      activeHubLabel: "Active Hub Location",
      activeHubDescription: "Praveen operates hybrid/remote from Mohali, Punjab, India.",
      statusText: "status: CONNECTIVITY_STABLE",
      utcText: "UTC: +5:30",
      formTitle: "Coordinate Inquiries",
      successTitle: "Transmission Recorded!",
      successDescription: "Thank you for connecting with Praveen. His AI Assistant has cataloged your inquiry, and he will reply shortly!",
      sendAnother: "Send Another Message",
      nameLabel: "Full Name:",
      namePlaceholder: "e.g. John Doe",
      nameError: "Please enter a valid name (min 2 chars)",
      emailPlaceholder: "e.g. jdoe@apex.com",
      emailError: "Please enter a valid email address",
      subjectLabel: "Subject / Topic:",
      subjectPlaceholder: "e.g. Project Consultation Inquiry",
      subjectError: "Please enter a valid subject topic (min 5 chars)",
      messageLabel: "Inquiry details / message payload:",
      messagePlaceholder: "Describe your project, roadmap, constraints, or schedule availability...",
      messageError: "Please compile detailed instructions (min 15 chars)",
      sendingLabel: "Establishing Socket...",
      submitLabel: "Transmit Message"
    }
  },
  seoAndMeta: {
    title: "Praveen Kumar | Portfolio - Full Stack Software Developer & AI Specialist",
    description: "Personal portfolio website of Praveen Kumar, featuring modern responsive Angular sections, skills counters, AI projects showcase, test reviews, and native chat tools.",
    keywords: ["Angular", "TypeScript", "Node.js", "Express", "GraphQL", "MongoDB", "SQL", "Tailwind CSS", "SCSS", "AWS", "Azure", "AI Bot", "Gemini API"]
  }
};
