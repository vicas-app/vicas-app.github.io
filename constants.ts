import { Product, TeamMember, BlogPost, Programme, CaseStudy } from './types';

export const INITIAL_SITE_DATA = {
  global: {
    logoUrl: '',
  },
  home: {
    heroTitle: 'Bespoke Software Solutions for Africa\'s Digital Future',
    heroSubtitle: 'We architect, build, and scale robust software for fintech, healthtech, logistics, and e-governance, driving innovation across the continent.',
    testimonialQuote: '"V.I.C.A.S transformed our operations with a custom logistics platform, reducing our delivery times by 40%. Their expertise is unmatched."',
    testimonialAuthor: 'Femi Adebayo',
    testimonialRole: 'CEO, KwikHaul Logistics'
  },
  products: [
    {
      id: 1,
      icon: 'QueueIcon',
      name: 'PCM - People Crowd Manager',
      category: 'E-Governance',
      tagline: 'Streamline public services and manage citizen interactions with an intelligent, scalable queue management system.',
      description: 'PCM is a comprehensive suite designed for government agencies and large enterprises to efficiently manage queues, appointments, and customer flow. It reduces wait times, improves service quality, and provides valuable data analytics for operational optimization.',
      features: [
        { name: 'Virtual Queuing', description: 'Allow citizens to queue remotely via mobile app or SMS, reducing physical crowding.' },
        { name: 'Appointment Scheduling', description: 'Enable pre-scheduled appointments for various services, optimizing staff allocation.' },
        { name: 'Real-time Analytics', description: 'Monitor queue lengths, service times, and staff performance with a comprehensive dashboard.' },
        { name: 'Multi-channel Notifications', description: 'Keep citizens informed with automated SMS, email, and in-app notifications.' }
      ],
      priceTiers: [],
      url: '/products#pcm---people-crowd-manager',
    },
    {
        id: 2,
        icon: 'FinanceIcon',
        name: 'FinTrak',
        category: 'Fintech',
        tagline: 'A secure and scalable core banking solution for modern financial institutions.',
        description: 'FinTrak offers a modular architecture to manage everything from customer accounts to transactions and compliance, helping banks and microfinance institutions to innovate faster.',
        features: [
          { name: 'Core Banking Modules', description: 'Manage accounts, ledgers, and customer information seamlessly.' },
          { name: 'Digital Wallet Integration', description: 'Provide customers with modern mobile payment solutions.' },
          { name: 'Automated Reporting', description: 'Generate regulatory and performance reports automatically.' },
        ],
        priceTiers: [],
        url: '/products#fintrak',
      }
  ] as Product[],
  about: {
    vision: "To revolutionize Africa’s digital economy through disruptive software engineering, AI-driven tools, and scalable tech infrastructures that solve real-world challenges.",
    mission: "To empower businesses with future-proof software solutions that drive efficiency, profitability, and competitive advantage.",
    story1: "Founded in 2018, V.I.C.A.S Nigeria Limited is a cutting-edge software development and technology consulting firm. We specialize in delivering bespoke software solutions, digital transformation strategies, and advanced IT consulting to enterprises, startups, and government institutions.",
    story2: "Under the leadership of MD/CEO Mr. L. C. Onah, we are redefining Africa’s tech landscape by merging global innovation with local expertise. Our philosophy is that technology should simplify complexity. Our cross-functional teams combine software engineering, UX/UI design, and data science to deliver seamless digital experiences.",
  },
  team: [
    {
      name: 'Mr. L. C. Onah',
      role: 'MD/CEO',
      bio: 'Visionary leader with 20+ years in tech, driving innovation and strategic growth. Expert in enterprise architecture and digital transformation.',
      imageUrl: 'https://picsum.photos/seed/ceo/400/400',
    },
    {
      name: 'Aisha Bello',
      role: 'Chief Technology Officer',
      bio: 'Expert in cloud-native applications and DevOps. Leads our engineering teams to build scalable and resilient systems.',
      imageUrl: 'https://picsum.photos/seed/cto/400/400',
    },
    {
      name: 'Chinedu Okoro',
      role: 'Head of Product',
      bio: 'Bridges the gap between user needs and technical solutions, ensuring our products deliver exceptional value and user experience.',
      imageUrl: 'https://picsum.photos/seed/product/400/400',
    },
    {
      name: 'Fatima Yusuf',
      role: 'Lead UX/UI Designer',
      bio: 'Crafts intuitive and beautiful interfaces that make complex software a joy to use. Passionate about human-centered design.',
      imageUrl: 'https://picsum.photos/seed/design/400/400',
    },
  ] as TeamMember[],
  blog: [
    {
      id: 1,
      title: 'The Future of Fintech in Nigeria: Trends to Watch',
      excerpt: 'Exploring how AI, blockchain, and mobile-first strategies are reshaping the financial landscape in Africa\'s largest economy.',
      author: 'Aisha Bello',
      date: '2024-07-15',
      imageUrl: 'https://picsum.photos/seed/fintech/800/600',
      category: 'Fintech',
      url: '#',
    },
    {
      id: 2,
      title: 'Scaling Healthtech Solutions for Rural Areas',
      excerpt: 'A look into the challenges and opportunities of deploying technology to improve healthcare access outside major urban centers.',
      author: 'Chinedu Okoro',
      date: '2024-07-10',
      imageUrl: 'https://picsum.photos/seed/healthtech/800/600',
      category: 'Healthtech',
      url: '#',
    },
    {
        id: 3,
        title: 'Optimizing Last-Mile Delivery with AI',
        excerpt: 'How our logistics platforms leverage machine learning to create efficient routes and predict delivery times with stunning accuracy.',
        author: 'V.I.C.A.S Staff',
        date: '2024-07-05',
        imageUrl: 'https://picsum.photos/seed/logistics/800/600',
        category: 'Logistics',
        url: '#',
    },
  ] as BlogPost[],
  programmes: [
    {
        id: 1,
        title: 'Advanced DevOps with Kubernetes',
        category: 'Technology',
        instructor: 'Aisha Bello',
        instructorImage: 'https://picsum.photos/seed/cto/100/100',
        duration: '8 Weeks',
        level: 'Advanced',
        description: 'Master container orchestration, CI/CD pipelines, and infrastructure as code with hands-on projects.',
        coverImage: 'https://picsum.photos/seed/devops/800/600',
        url: '#',
    },
    {
        id: 2,
        title: 'UX/UI Design for Complex Systems',
        category: 'Design',
        instructor: 'Fatima Yusuf',
        instructorImage: 'https://picsum.photos/seed/design/100/100',
        duration: '6 Weeks',
        level: 'Intermediate',
        description: 'Learn to design intuitive interfaces for enterprise-level software and data-heavy applications.',
        coverImage: 'https://picsum.photos/seed/uxui/800/600',
        url: '#',
    },
  ] as Programme[],
  caseStudies: [
    {
      client: 'KwikHaul Logistics',
      industry: 'Logistics & Supply Chain',
      results: [
        { value: '40%', metric: 'Reduction in Delivery Time' },
        { value: '25%', metric: 'Increase in Fleet Efficiency' },
        { value: '98%', metric: 'Customer Satisfaction Rate' },
      ],
      challenge: 'KwikHaul faced inefficiencies in route planning and real-time tracking, leading to delayed deliveries and high operational costs.',
      solution: 'We developed a custom logistics management platform with an AI-powered route optimization engine, real-time driver tracking, and an automated customer notification system. The solution integrated seamlessly with their existing ERP.',
    },
    {
      client: 'Lagos State Health Board',
      industry: 'E-Governance / Healthtech',
      results: [
        { value: '70%', metric: 'Reduction in Patient Wait Times' },
        { value: '300%', metric: 'Increase in Daily Appointments' },
        { value: '85%', metric: 'Adoption Rate by Clinics' },
      ],
      challenge: 'Public clinics were overwhelmed with long queues and a paper-based appointment system that was prone to errors and inefficiencies.',
      solution: 'Using our PCM product, we implemented a state-wide virtual queuing and appointment scheduling system. Patients could book appointments and queue remotely via a simple USSD interface or mobile app, drastically improving access and efficiency.',
    },
  ] as CaseStudy[],
  contact: {
    email: 'hello@vicas.ng',
    phone: '+234 (80) 1234 5678',
    addressLine1: '1540 V.I.C.A.S Tower',
    addressLine2: 'Victoria Island, Lagos, Nigeria',
    pressEmail: 'press@vicas.ng'
  }
};