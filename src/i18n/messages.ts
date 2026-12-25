import type { Locale } from './config';
import { SITE_NAME } from '../config/site';
import { engagement } from '../data/engagement';
import { getProfile, profile, profileStack } from '../data/profile';
import { reactSmartCopy, reactInpChunker } from '../data/openSource';

const en = {
  'seo.homeTitle': `${profile.name} | Frontend Engineer, React & Next.js`,
  'seo.smartCopyDescription': `${profile.name}'s react-smart-copy: an open-source React copy to clipboard and paste library with typed errors and screen-reader announcements.`,
  'seo.inpChunkerDescription': `${profile.name}'s react-inp-chunker: an open-source React and TypeScript library that splits heavy work into short slices to protect INP.`,
  'seo.designSystemDescription':
    'An anonymized frontend case study about improving a design system with reusable React components, clearer tokens, accessibility, and UI governance.',
  'seo.qualitySystemDescription':
    'A frontend quality system combining typed content, accessibility checks, crawlable routes, responsive layout validation, and static build confidence.',
  'seo.performanceDescription':
    'An anonymized frontend case study about improving perceived speed, rendering stability, asset delivery, and Core Web Vitals for a complex product UI.',
  'seo.minimalUiDescription':
    'See how hierarchy, spacing, typography, focused content, and restrained interaction make professional websites easier to understand and use.',
  'seo.homeDescription': `${profile.name} is a Senior Frontend Engineer in India, building React, Next.js and TypeScript interfaces, SaaS dashboards and accessible design systems.`,
  'seo.workDescription': `Explore ${profile.name}'s case studies on React dashboards, design systems, accessibility, web performance, localization and browser testing.`,
  'seo.blogDescription': `Read ${profile.name}'s articles on React, frontend architecture, accessibility, performance, code review and maintainable design systems.`,
  'seo.servicesDescription':
    'Hire Suprabhat Kumar, a senior React and TypeScript developer, for Core Web Vitals and INP audits, accessibility audits, dashboards and design systems.',
  'seo.faqDescription':
    'Answers on Suprabhat Kumar’s frontend services, project pricing, remote and international work, typical timelines, and how to start a collaboration.',
  'identity.summary': `${profile.name} is a ${profile.title}. His main stack is ${new Intl.ListFormat('en').format(profileStack)}.`,
  'identity.name': 'Name',
  'identity.aka': 'Also known as',
  'identity.handle': 'Username',
  'identity.stack': 'Main stack',
  'identity.libraries': 'Open-source libraries',
  'identity.caseStudy': '{name} case study',
  'faq.identity.q': `Who is ${profile.name}?`,
  'faq.identity.a': `${profile.name} is a ${profile.title} and the author of ${reactSmartCopy.name} and ${reactInpChunker.name}.`,
  skip: 'Skip to main content',
  'nav.primary': 'Primary navigation',
  'nav.mobile': 'Navigation menu',
  'language.current': 'Change language, current language: {language}',
  'language.options': 'Language options',
  'prefs.open': 'Display settings: theme and animations',
  'prefs.label': 'Display settings',
  'prefs.theme': 'Theme',
  'prefs.theme.system': 'System',
  'prefs.theme.light': 'Light',
  'prefs.theme.dark': 'Dark',
  'prefs.motion': 'Animations',
  'prefs.motion.system': 'System',
  'prefs.motion.on': 'On',
  'prefs.motion.off': 'Off',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',
  'nav.home': 'Home',
  'seo.sectionImageAlt': '{title} - Suprabhat Kumar',
  'recommendation.source': 'View source',
  'recommendation.colleague': 'Colleague',
  'recommendation.manager': 'Manager',
  'recommendation.friend': 'Friend',
  'recommendation.family': 'Family',
  'contact.thanksTitle': 'Thank you for your message',
  'contact.thanksBody': 'Your message has been sent.',
  'action.bookCall': 'Book a 15-minute call',
  'home.heading':
    'Senior React engineer for SaaS dashboards, performance and accessibility',
  'home.headingSub':
    'Frontend architecture with React, Next.js and TypeScript.',
  'nav.homeAria': 'home',
  'nav.about': 'About',
  'nav.skills': 'Skills',
  'nav.experience': 'Experience',
  'nav.work': 'Work',
  'nav.blog': 'Writing',
  'nav.lab': 'Lab',
  'home.readBlog': 'Read the blog',
  'nav.contact': 'Contact',
  'nav.tools': 'Tools',
  'nav.recommendations': 'Recommendations',
  'nav.services': 'Services',
  'nav.faq': 'FAQ',
  'nav.accessibility': 'Accessibility',
  'nav.privacy': 'Privacy',
  'nav.hire-nextjs-developer': 'Hire a Next.js developer',
  'nav.breadcrumb': 'Breadcrumb',
  'page.related': 'Keep exploring',
  'home.about': 'About me',
  'home.expertise': 'Expertise',
  'home.expertiseTitle': 'Core expertise',
  'home.experience': 'Experience',
  'home.toolbox': 'Stack',
  'home.recommendations': 'Recommendations',
  'home.availability': 'Collaboration',
  'copy.action': 'Copy',
  'copy.copied': 'Copied',
  'copy.failed': 'Retry',
  'copy.announceCopied': 'Copied to clipboard',
  'copy.announceFailed': 'Copy failed. Select the text and copy it manually.',
  'copy.installLabel': 'install command',
  'home.availabilityLead': 'Remote collaboration on products',
  'home.availabilityMeta':
    'Async-first · Transparent progress · Shared milestones',
  'home.blogLead':
    'Practical guides on performance, accessibility, and modern UI delivery.',
  'home.allArticles': 'All articles',
  'home.readArticle': 'Read article',
  'home.portraitCaption': '6+ years · React · Next.js · TypeScript · FastAPI',
  'home.heroCaseTags': 'Project focus areas',
  'home.heroProofAria': 'Professional proof',
  'home.heroWorkEyebrow': 'Selected work',
  'home.heroWorkBody':
    'Confidential case studies show architecture, constraints, decisions, and outcomes without client-sensitive detail.',
  'home.heroStackEyebrow': 'Core stack',
  'home.heroStackTitle': 'React + TypeScript systems',
  'home.heroStackBody':
    'Frontend architecture, state management, APIs, accessibility, design systems, and Core Web Vitals tuned for production.',
  'home.heroStackCta': 'Explore expertise',
  'home.recruiterSnapshotAria': 'Recruiter snapshot',
  'home.recruiterRoleLabel': 'Role fit',
  'home.recruiterRoleValue': 'Senior Front-End Engineer',
  'home.recruiterProofLabel': 'Proof',
  'home.recruiterProofValue': '6 case studies · 6+ years',
  'home.recruiterBestForLabel': 'Best for',
  'home.recruiterBestForValue':
    'SaaS dashboards, React architecture, performance',
  'home.statAria': 'Career highlights',
  'home.statYears': 'Years experience',
  'home.statCompanies': 'Companies worked at',
  'home.statCapabilities': 'Full-stack capabilities',
  'home.statRemote': 'Remote collaboration',
  'home.aboutStatement':
    'Suprabhat Kumar, also known as Shubh, is a Senior Front-End Engineer with 6+ years building SaaS portals, enterprise dashboards, design systems, and accessible websites. Based in Noida, India, with delivery experience across teams in Denmark, China, Germany, Australia, and New Zealand.',
  'home.experienceCta': 'Explore experience',
  'home.expertiseLead':
    'Senior frontend support where architecture, data, accessibility, and performance meet.',
  'home.skillsLead':
    'The technical stack I use to deliver scalable, performant, accessible UI systems.',
  'home.skillsCta': 'Discuss a technical challenge',
  'skills.frontendCore': 'Frontend Core',
  'skills.stateData': 'State & Data',
  'skills.uiLibraries': 'UI Libraries',
  'skills.backendApis': 'Back-End & APIs',
  'home.stackLead':
    'The stack I use to ship fast, accessible, scalable products.',
  'home.stackAria': 'Technology stack',
  'home.workCta': 'View all work',
  'home.recommendationsLead':
    'What cross-functional partners say about working together.',
  'home.recommendationsCta': 'View verified recommendations',
  'home.faqLead':
    'Quick answers about services, pricing, and how we can collaborate.',
  'home.ctaTag': 'Ready to collaborate',
  'home.ctaTitle': 'Bring the frontend problem. Get a defined path forward.',
  'home.ctaLead':
    'Share the product context, timeline, and constraints. I will review the fit and propose the next step.',
  'home.contactLead':
    'Questions about a dashboard, architecture review, design system, audit, or website? Send the context below.',
  'home.contactOptions': 'Contact options',
  'page.contact.projectLead':
    'Questions about frontend architecture, a React build, or a technical audit? Send the project context by email or through the form.',
  'page.contact.responseTime': engagement.responseTime,
  'page.contact.discoveryCall': engagement.discoveryCall,
  'page.contact.proposal': `Proposals: ${engagement.proposalTurnaround}`,
  'page.contact.overlap': `${engagement.realtimeOverlap} from ${engagement.meetingWindow}`,
  'page.contact.recruiters': 'Corporate recruiters',
  'page.contact.recruiterBody': engagement.recruiterRoute,
  'page.contact.linkedin': 'Contact on LinkedIn',
  'page.contact.termsTitle': 'How engagements work',
  'page.contact.directTitle': 'Direct contact',
  'home.contactForm': 'Project enquiry form',
  'home.email': 'Email',
  'home.preferEmail': 'Prefer email?',
  'home.history': 'Work history, newest first',
  'home.promoted': 'Promoted',
  'trait.performance.title': 'Performance-first',
  'trait.performance.body':
    'I use performance budgets, Core Web Vitals, and measured browser evidence throughout delivery.',
  'trait.accessibility.title': 'Accessibility by default',
  'trait.accessibility.body':
    'Semantic HTML, keyboard navigation, visible focus, and manual assistive-technology review guide implementation.',
  'trait.architecture.title': 'Scalable architecture',
  'trait.architecture.body':
    'Reusable component libraries, design tokens, and predictable state management that teams can own long-term.',
  'trait.fullstack.title': 'Full-stack capable',
  'trait.fullstack.body':
    'FastAPI and PostgreSQL support full-stack delivery when a frontend feature needs a focused API or data layer.',
  'expertise.frontend.title': 'Frontend Engineering',
  'expertise.frontend.body':
    'Build SaaS portals and data-heavy dashboards with clear state ownership, resilient data states, accessible interactions, and measured rendering performance.',
  'expertise.backend.title': 'Back-End & API Integration',
  'expertise.backend.body':
    'Integrate REST and GraphQL data flows, or build focused FastAPI and PostgreSQL features when the product needs end-to-end delivery.',
  'expertise.design.title': 'Design Systems & Performance',
  'expertise.design.body':
    'Create component libraries, design tokens, Storybook documentation, accessibility defaults, and adoption patterns teams can extend.',
  'action.contact': 'Get in touch',
  'action.start': 'Contact Suprabhat',
  'action.top': 'Back to top',
  'action.resume': 'Download résumé',
  'action.resumeShort': 'Résumé',
  'page.about.eyebrow': 'About',
  'page.about.title': 'Designing for clarity, speed, and access',
  'page.about.philosophy': 'Design philosophy',
  'page.about.glance': 'At a glance',
  'page.about.basedIn': 'Based in',
  'page.skills.eyebrow': 'Skills',
  'page.skills.title': 'Frontend engineering expertise',
  'page.experience.eyebrow': 'Experience',
  'page.experience.title': 'Six years of interface delivery',
  'page.tools.eyebrow': 'Tools',
  'page.tools.title': 'A focused working stack',
  'home.toolsHeading': 'Tools & technologies',
  'page.tools.intro':
    'These are the tools I reach for most often in production frontend work. The list is short on purpose: I choose a tool after understanding the user task, the data flow, the failure states and the maintenance cost, not because it is new.',
  'page.tools.group.languages.title': 'Languages and frameworks',
  'page.tools.group.languages.description':
    'The base of every interface I ship: semantic markup, typed components, and server and client rendering.',
  'page.tools.group.data.title': 'State, data and validation',
  'page.tools.group.data.description':
    'Predictable state, cached server data and typed API boundaries for data-heavy dashboards.',
  'page.tools.group.styling.title': 'Styling and design systems',
  'page.tools.group.styling.description':
    'From design handoff to documented, reusable components.',
  'page.tools.group.backend.title': 'Backend and databases',
  'page.tools.group.backend.description':
    'Used for full-stack features alongside the frontend.',
  'page.tools.group.design.title': 'Design and documentation',
  'page.tools.group.design.description':
    'Design handoff and component documentation.',
  'page.tools.group.design.practice':
    'Design files and component stories support consistent reviews of reusable interfaces.',
  'page.tools.group.workflow.title': 'Delivery and workflow',
  'page.tools.group.workflow.description':
    'Version control, CI/CD, cloud delivery and AI-assisted drafting and review.',
  'page.tools.group.languages.practice':
    'In practice: data-intensive React and TypeScript interfaces at Topsoe, including a self-service portal built with Next.js 16 and React 19. Earlier roles used HTML, CSS, JavaScript and React for responsive, cross-browser interfaces.',
  'page.tools.group.data.practice':
    'In practice: Redux Toolkit for data-intensive interfaces, and TanStack Query with openapi-fetch for typed server data in the Next.js self-service portal.',
  'page.tools.group.styling.practice':
    'In practice: turning wireframes into responsive React and TypeScript interfaces, and building reusable UI components and component libraries.',
  'page.tools.group.backend.practice':
    'In practice: full-stack product features with Python, FastAPI, PostgreSQL and Azure services, plus REST and backend API integrations across several roles.',
  'page.tools.group.workflow.practice':
    'In practice: delivery in distributed Agile teams across India, Denmark and China, with Azure DevOps CI/CD on the self-service portal.',
  'page.tools.closing': 'See how these come together in the case studies.',
  'page.work.eyebrow': 'Work',
  'page.work.title': 'Selected internal product work',
  'page.recommendations.eyebrow': 'Recommendations',
  'page.recommendations.title': 'What collaborators say',
  'page.services.eyebrow': 'Services',
  'page.services.title': 'Frontend engineering services',
  'home.parkPhotoAlt':
    'Suprabhat Kumar smiling in a navy puffer jacket on a grassy park hill, with bare winter trees and a city skyline behind him.',
  'home.parkPhotoCaption': 'Away from the keyboard',
  'globe.label':
    'Globe showing remote collaboration from India with teams in North America, Europe, the Middle East and Asia-Pacific',
  'globe.home': 'India',
  'worldMap.label':
    'World map showing collaboration from India with teams in Denmark, China, Germany, Australia and New Zealand',
  'worldMap.denmark': 'Denmark',
  'worldMap.china': 'China',
  'worldMap.germany': 'Germany',
  'worldMap.australia': 'Australia',
  'worldMap.newZealand': 'New Zealand',
  'page.services.lead':
    'Focused engagements to improve a React product, data-heavy interface, design system, or public website.',
  'page.nextjs.eyebrow': 'Next.js development',
  'page.nextjs.title': 'Hire a Next.js developer for your React product',
  'page.nextjs.lead':
    'I build and review Next.js and React applications in TypeScript. My current Next.js work is a Next.js 16 and React 19 self-service portal at Topsoe, delivered with distributed teams across India, Denmark and China.',
  'page.nextjs.fact.nowLabel': 'Now',
  'page.nextjs.fact.now': 'Next.js 16 and React 19 at Topsoe',
  'page.nextjs.fact.dataLabel': 'Server data',
  'page.nextjs.fact.data': 'TanStack Query and openapi-fetch',
  'page.nextjs.fact.deliveryLabel': 'Delivery',
  'page.nextjs.fact.delivery': 'Azure DevOps CI/CD',
  'page.nextjs.fact.ossLabel': 'Open source',
  'page.nextjs.fact.oss': 'Two React packages, both ready for the App Router',
  'page.nextjs.factsLabel': 'At a glance',
  'page.nextjs.stackLabel': 'Technologies',
  'page.nextjs.capsTitle': 'What I take care of in a Next.js app',
  'page.nextjs.capsLead':
    'Five parts of a Next.js codebase I work on, each with the page that shows it.',
  'page.nextjs.cap.boundaries.title': 'Server and client boundaries',
  'page.nextjs.cap.boundaries.body':
    'My packages mark their React entry with "use client" and never read the browser during render, so the server output and the first client render match.',
  'page.nextjs.cap.boundaries.link': 'react-smart-copy case study',
  'page.nextjs.cap.data.title': 'Typed server data',
  'page.nextjs.cap.data.body':
    'On the Topsoe portal, TanStack Query and openapi-fetch keep server data typed from the API contract to the screen.',
  'page.nextjs.cap.data.link': 'Topsoe role',
  'page.nextjs.cap.responsiveness.title': 'Responsiveness and Core Web Vitals',
  'page.nextjs.cap.responsiveness.body':
    'react-inp-chunker splits heavy work into short slices so clicks and typing stay fast. Its hooks carry "use client" and can be imported from Server Components.',
  'page.nextjs.cap.responsiveness.link': 'react-inp-chunker case study',
  'page.nextjs.cap.accessibility.title': 'Accessibility',
  'page.nextjs.cap.accessibility.body':
    'Interfaces checked against WCAG 2.2 AA, with manual review and axe-based testing.',
  'page.nextjs.cap.accessibility.link': 'Accessibility in React',
  'page.nextjs.cap.delivery.title': 'Delivery in a distributed team',
  'page.nextjs.cap.delivery.body':
    'Azure DevOps CI/CD on the self-service portal, in Agile teams across India, Denmark and China.',
  'page.nextjs.cap.delivery.link': 'Topsoe role',
  'page.nextjs.proofTitle': 'Where this comes from',
  'page.nextjs.proofLead':
    'The work behind the page, from the current role to open source.',
  'page.nextjs.topsoe.title': 'Self-service portal at Topsoe',
  'page.nextjs.topsoe.body':
    'A Next.js 16 and React 19 portal, with TanStack Query and openapi-fetch for typed server data and Azure DevOps CI/CD for delivery.',
  'page.nextjs.topsoe.link': 'Topsoe role',
  'page.nextjs.smartCopy.title': 'react-smart-copy in the App Router',
  'page.nextjs.smartCopy.body':
    'My open-source clipboard package ships its React entry with "use client" and never reads window during render, so the server and first client render match in Next.js.',
  'page.nextjs.smartCopy.link': 'react-smart-copy case study',
  'page.nextjs.smartCopy.codeCaption':
    'From the build config of react-smart-copy: each React entry file starts with "use client".',
  'page.nextjs.mobilecoderz.title': 'React and Next.js at MobileCoderz',
  'page.nextjs.mobilecoderz.body':
    'As a senior frontend developer, I delivered React and Next.js interfaces, led frontend architecture reviews and mentored junior developers.',
  'page.nextjs.mobilecoderz.link': 'MobileCoderz roles',
  'page.nextjs.faqTitle': 'Next.js questions',
  'page.nextjs.faq.versions.q':
    'Which Next.js and React versions do you work with now?',
  'page.nextjs.faq.versions.a':
    'Next.js 16 and React 19, on the self-service portal at Topsoe.',
  'page.nextjs.faq.appRouter.q':
    'Do your open-source packages work in the App Router?',
  'page.nextjs.faq.appRouter.a':
    'Yes. react-smart-copy marks its React entry with "use client" and does not read window during render. The hooks of react-inp-chunker also carry "use client" and can be imported from Server Components.',
  'page.nextjs.faq.data.q': 'How do you fetch server data in Next.js?',
  'page.nextjs.faq.data.a':
    'On the Topsoe portal, with TanStack Query and openapi-fetch, so the data stays typed from the API contract to the component.',
  'page.nextjs.faq.teams.q': 'Where are you based, and who do you work with?',
  'page.nextjs.faq.teams.a':
    'In Noida, India. My current team is spread across India, Denmark and China.',
  'page.nextjs.servicesNoteTitle': 'Building with Next.js?',
  'page.nextjs.servicesNoteBody':
    'See the Next.js work I have shipped and the parts of a Next.js codebase I take care of.',
  'page.nextjs.servicesNoteLink': 'Next.js development',
  'service.fit': 'Best for',
  'service.deliverables': 'Deliverables',
  'service.exclusions': 'Not included',
  'service.duration': 'Duration',
  'page.faq.eyebrow': 'FAQ',
  'page.faq.title': 'Working together',
  'home.faqHeading': 'Frequently asked questions',
  'page.contact.eyebrow': 'Contact',
  'page.contact.title': 'Discuss a defined frontend project',
  'page.accessibility.eyebrow': 'Accessibility',
  'page.accessibility.title': 'Accessibility statement',
  'page.accessibility.commitment':
    'I want everyone to be able to read this site and contact me, whatever device, browser or assistive technology they use. The target is WCAG 2.2 level AA.',
  'page.accessibility.inPlaceTitle': 'What is in place',
  'page.accessibility.inPlace.landmarks':
    'Semantic landmarks and one heading level 1 per page.',
  'page.accessibility.inPlace.focus':
    'A skip link and a visible keyboard focus indicator.',
  'page.accessibility.inPlace.targets':
    'Labeled form controls and interactive targets that meet the WCAG 2.2 minimum target size of 24 × 24 pixels.',
  'page.accessibility.inPlace.motion':
    'Respect for the reduced-motion preference.',
  'page.accessibility.inPlace.contrast':
    'Color contrast checked in both the dark and light themes.',
  'page.accessibility.inPlace.rtl':
    'Arabic pages laid out right to left, with code kept left to right.',
  'page.accessibility.inPlace.nojs':
    'Content that stays readable without JavaScript.',
  'page.accessibility.inPlace.images':
    'Text alternatives for meaningful images.',
  'page.accessibility.inPlace.errors':
    'Form errors gathered in a summary that receives focus, with a link to each field that needs attention.',
  'page.accessibility.inPlace.lang':
    'Each page declares its language and text direction.',
  'page.accessibility.inPlace.forcedColors':
    'Gradient headings that fall back to plain system text colors in Windows high-contrast (forced colors) mode.',
  'page.accessibility.scopeTitle': 'Scope',
  'page.accessibility.scope':
    'This statement covers suprabhat-dev.com in English, Spanish and Arabic, including the articles, case studies and contact form.',
  'page.accessibility.testedTitle': 'How it is tested',
  'page.accessibility.tested':
    'Automated axe checks against WCAG 2.2 AA run in the end-to-end test suite on every change before it is deployed, in both desktop and mobile browser profiles, including light-theme and right-to-left pages. Lighthouse accessibility audits are also run on key pages.',
  'page.accessibility.limitationsTitle': 'Known limitations',
  'page.accessibility.limitations.covers':
    'Article cover images contain English text on the Spanish and Arabic pages; their text alternatives are translated.',
  'page.accessibility.limitations.quotes':
    'Recommendations are quoted in their original English.',
  'page.accessibility.feedbackTitle': 'Feedback',
  'page.accessibility.reviewed': 'Last reviewed:',
  'page.accessibility.contact':
    'Content remains readable and navigable without JavaScript. If you encounter a barrier, email ',
  'page.privacy.eyebrow': 'Privacy',
  'page.privacy.title': 'Contact form privacy',
  'page.privacy.body':
    'This site counts page views with Cloudflare Web Analytics, which sets no cookies and does not track you across sites. While you type, visible form fields are saved only in this browser so a refresh does not erase your draft. After you submit, the fields are sent through Web3Forms by email and the browser draft is deleted.',
  'page.privacy.contact':
    'Do not include sensitive personal information. You can instead email ',
  'page.blog.eyebrow': 'Writing',
  'page.blog.latest': 'Latest',
  'page.blog.title': 'Frontend engineering articles',
  'home.blogTitle': 'Featured articles',
  'page.blog.lead':
    'Practical guides on accessible interfaces, performance, maintainable architecture, and professional UI delivery.',
  'blog.taxonomy.eyebrow': 'Topic',
  'blog.taxonomy.title': 'Articles tagged {tag}',
  'blog.taxonomy.description':
    'Frontend engineering articles about {tag}, including practical guidance, implementation tradeoffs, accessibility, performance, and maintainable UI delivery.',
  'blog.taxonomy.allTopics': 'All article topics',
  'blog.backToAll': 'All articles',
  'blog.relatedEyebrow': 'Read next',
  'blog.relatedTitle': 'Related frontend articles',
  'blog.updated': 'Updated:',
  'blog.coverAlt': 'Article cover: {title}',
  'seo.articleImageAlt': '{title} — article cover',
  'seo.caseStudyImageAlt': '{title} — case study card',
  'blog.readingTime': '{duration} read',
  'blog.share.title': 'Share this article',
  'blog.share.x': 'Share on X',
  'blog.share.linkedin': 'Share on LinkedIn',
  'blog.share.linkLabel': 'article link',
  'blog.rss': 'Subscribe via RSS',
  'blog.cta.eyebrow': 'Work with me',
  'blog.cta.title': 'Need this applied to your product?',
  'blog.cta.body': `I help SaaS teams ship fast, accessible React and TypeScript frontends. Start with a ${engagement.discoveryCall.toLowerCase()}; a written proposal follows within ${engagement.proposalTurnaround}.`,
  'blog.cta.primary': 'Request a free discovery call',
  'blog.cta.service': 'Related service: {service}',
  'page.notFound.title': 'That page is not here',
  'page.notFound.body':
    'The address may have changed, or the page may no longer exist.',
  'page.notFound.eyebrow': 'Error 404',
  'page.notFound.kicker': 'Route not found',
  'page.notFound.lead':
    'This URL did not resolve, but the site is still available. Use these quick paths to return to work, writing, services, or contact.',
  'page.notFound.primaryCta': 'Back to home',
  'page.notFound.secondaryCta': 'View case studies',
  'page.notFound.tertiaryCta': 'Contact',
  'page.notFound.actionsAria': 'Recovery actions',
  'page.notFound.panelTitle': 'Useful routes',
  'page.notFound.panelLead':
    'Every link here is static, crawlable, localized, and accessible without JavaScript.',
  'page.notFound.homeLabel': 'Home',
  'page.notFound.homeBody':
    'Profile summary, stack, experience, and contact paths.',
  'page.notFound.workLabel': 'Case studies',
  'page.notFound.workBody':
    'Decisions, constraints, and outcomes from frontend projects.',
  'page.notFound.blogLabel': 'Articles',
  'page.notFound.blogBody':
    'Guides on performance, accessibility, and frontend architecture.',
  'page.notFound.contactLabel': 'Contact',
  'page.notFound.contactBody': 'Send project context or use direct email.',
  'page.notFound.seoTitle': 'Indexing status',
  'page.notFound.seoBody':
    'This page is noindexed, excluded from the sitemap, and keeps internal links available for people and crawlers to recover useful content.',
  'footer.lead':
    'Senior Front-End Engineer building fast, accessible product interfaces.',
  'footer.navigate': 'Navigate',
  'footer.siteLinks': 'Site links',
  'footer.more': 'More',
  'footer.moreLinks': 'More links',
  'footer.legal': 'Legal',
  'footer.legalLinks': 'Legal links',
  'footer.rss': 'RSS feed',
  'footer.profiles': 'Profiles elsewhere',
  'footer.preferredSource': 'Add as a preferred source on Google',
  'carousel.previous': 'Previous',
  'carousel.next': 'Next',
  'form.name': 'Name',
  'form.email': 'Email',
  'form.details': 'Project details',
  'form.company': 'Company or team',
  'form.optional': 'Optional',
  'form.projectType': 'Project type',
  'form.placeholderName': 'e.g. Alex Morgan',
  'form.placeholderEmail': 'you@company.com',
  'form.placeholderCompany': 'e.g. Acme Analytics',
  'form.chooseProjectType': 'Choose a project type',
  'form.chooseTimeline': 'Choose a timeline',
  'form.successTitle': 'Message sent',
  'form.failureTitle': 'Message not sent',
  'form.dismiss': 'Dismiss notification',
  'form.toastRegion': 'Notifications',
  'form.projectProduct': 'Defined React frontend project',
  'form.projectDesignSystem': 'Design system',
  'form.projectPerformance': 'Performance or accessibility',
  'form.projectConsulting': 'Async architecture advisory',
  'form.projectOther': 'Other',
  'form.notSure': 'Not sure yet',
  'form.timeline': 'Desired timeline',
  'form.timelineMonth': 'Within one month',
  'form.timelineQuarter': 'One to three months',
  'form.timelineLater': 'More than three months',
  'form.timelineExploring': 'Exploring options',
  'form.messagePlaceholder':
    'Goals, current constraints, and what a successful outcome looks like.',
  'form.send': 'Send enquiry',
  'form.unavailable': 'The contact form is unavailable in this environment.',
  'form.emailSuprabhat': 'Email Suprabhat',
  'form.errorName': 'Enter your name.',
  'form.errorEmail': 'Enter a valid email address.',
  'form.errorProjectType': 'Select a project type.',
  'form.aboutYou': 'About you',
  'form.projectFit': 'Project fit',
  'form.projectBrief': 'Project brief',
  'form.draftSaved': 'Draft saved on this device',
  'form.draftRestored': 'Draft restored from this device',
  'form.projectWebsite': 'Website design and development',
  'form.qualificationNote':
    'Include your goals, technical requirements, and timeline.',
  'form.recruiterRoute':
    'Corporate recruiter? Skip this project form and contact me through',
  'form.errorTimeline': 'Select a timeline.',
  'form.errorMessage': 'Tell me about the project.',
  'form.errorSummary': 'Please review the highlighted fields.',
  'form.unconfigured':
    'The contact form is not configured yet. Please email directly.',
  'form.sending': 'Sending...',
  'form.success': 'Message sent. Thank you for sharing the project details.',
  'form.failure': 'Something went wrong. Please email directly.',
  'form.networkError': 'Network error. Please email directly.',
  'work.focusAreas': 'Focus areas',
  'caseStudy.read': 'Read case study',
  'caseStudy.projectProof': 'Project proof',
  'caseStudy.breadcrumb': 'Case study breadcrumb',
  'caseStudy.snapshot': 'Project snapshot',
  'caseStudy.toc': 'On this page',
  'caseStudy.confidentiality': 'Confidentiality note',
  'caseStudy.outcomes': 'Outcomes',
  'caseStudy.nextSteps': 'Next steps',
  'caseStudy.relatedServices': 'Related services',
  'caseStudy.backToWork': 'Back to work',
  'caseStudy.contactCta': 'Discuss a similar project',
  'tool.category.language': 'LANGUAGE',
  'tool.category.frontend': 'FRONTEND',
  'tool.category.state': 'STATE',
  'tool.category.runtime': 'RUNTIME',
  'tool.category.design': 'DESIGN',
  'tool.category.styling': 'STYLING',
  'tool.category.devops': 'DEVOPS',
  'tool.category.ai': 'AI',
  'tool.category.testing': 'TESTING',
  'tool.category.cloud': 'CLOUD',
  'tool.category.backend': 'BACKEND',
  'tool.category.database': 'DATABASE',
  'tool.category.tool': 'TOOL',
  'schema.serviceName': `${SITE_NAME} - Frontend Engineering Services`,
  'schema.serviceDescription':
    'Frontend performance audits, React and TypeScript architecture reviews, SaaS dashboard development, design systems, accessibility audits, and website delivery.',
  'schema.worldwide': 'Worldwide',
} as const satisfies Record<string, string>;

export type MessageKey = keyof typeof en;
/** English for these lives in faqs.ts and experience.ts, so callers pass it in. */
export type DataMessageKey = `faq.${string}` | `experience.${string}`;
type Translations = Record<MessageKey, string> & {
  [key: DataMessageKey]: string;
};

const es: Translations = {
  skip: 'Saltar al contenido principal',
  'nav.primary': 'Navegación principal',
  'nav.mobile': 'Menú de navegación',
  'language.current': 'Cambiar idioma, idioma actual: {language}',
  'language.options': 'Opciones de idioma',
  'prefs.open': 'Ajustes de visualización: tema y animaciones',
  'prefs.label': 'Ajustes de visualización',
  'prefs.theme': 'Tema',
  'prefs.theme.system': 'Sistema',
  'prefs.theme.light': 'Claro',
  'prefs.theme.dark': 'Oscuro',
  'prefs.motion': 'Animaciones',
  'prefs.motion.system': 'Sistema',
  'prefs.motion.on': 'Sí',
  'prefs.motion.off': 'No',
  'nav.openMenu': 'Abrir menú de navegación',
  'nav.closeMenu': 'Cerrar menú de navegación',
  'nav.home': 'Inicio',
  'seo.sectionImageAlt': '{title} - Suprabhat Kumar',
  'identity.summary': `${profile.name} es ${getProfile('es').title}. Su stack principal incluye ${new Intl.ListFormat('es').format(profileStack)}.`,
  'seo.homeTitle': `${profile.name} | Ingeniero frontend, React y Next.js`,
  'seo.smartCopyDescription': `react-smart-copy de ${profile.name}: biblioteca TypeScript para copiar al portapapeles y pegar en React, con errores tipados y anuncios accesibles.`,
  'seo.inpChunkerDescription': `react-inp-chunker de ${profile.name}: biblioteca React y TypeScript que divide tareas pesadas en franjas y cede el hilo principal para cuidar el INP.`,
  'seo.designSystemDescription':
    'Caso de estudio anonimizado sobre la mejora de un sistema de diseño: componentes React reutilizables, tokens claros, accesibilidad y gobernanza de la UI.',
  'seo.qualitySystemDescription':
    'Caso de ingeniería frontend: sistema de calidad con contenido tipado, pruebas de accesibilidad, rutas rastreables, validación responsive y build estático.',
  'seo.performanceDescription':
    'Caso de estudio anonimizado sobre velocidad percibida, estabilidad del renderizado, carga de recursos y Core Web Vitals en una interfaz de producto.',
  'seo.minimalUiDescription':
    'Por qué un diseño minimalista convierte mejor: jerarquía, espaciado, tipografía, contenido enfocado e interacción contenida en sitios profesionales.',
  'seo.homeDescription': `${profile.name} es ingeniero frontend sénior en India. Crea interfaces con React, Next.js y TypeScript, paneles SaaS y sistemas de diseño accesibles.`,
  'seo.workDescription': `Casos de estudio de ${profile.name} sobre paneles SaaS, sistemas de diseño, rendimiento React, accesibilidad y pruebas de navegador.`,
  'seo.blogDescription': `Artículos de ${profile.name} sobre React, arquitectura frontend, accesibilidad, rendimiento, revisión de código y sistemas de diseño.`,
  'seo.servicesDescription': `Contrata a ${profile.name}, desarrollador React y TypeScript sénior: auditorías de Core Web Vitals e INP, accesibilidad, paneles SaaS y sistemas de diseño.`,
  'seo.faqDescription':
    'Respuestas sobre servicios, precios, colaboración remota, plazos de proyectos frontend y revisiones de arquitectura y accesibilidad.',
  'identity.name': 'Nombre',
  'identity.aka': 'También conocido como',
  'identity.handle': 'Nombre de usuario',
  'identity.stack': 'Stack principal',
  'identity.libraries': 'Bibliotecas de código abierto',
  'identity.caseStudy': 'Caso de estudio de {name}',
  'faq.identity.q': `¿Quién es ${profile.name}?`,
  'faq.identity.a': `${profile.name} es ${getProfile('es').title} y autor de ${reactSmartCopy.name} y ${reactInpChunker.name}.`,
  'recommendation.source': 'Ver fuente',
  'recommendation.colleague': 'Colega',
  'recommendation.manager': 'Responsable',
  'recommendation.friend': 'Amistad',
  'recommendation.family': 'Familiar',
  'contact.thanksTitle': 'Gracias por tu mensaje',
  'contact.thanksBody': 'Tu mensaje se ha enviado.',
  'action.bookCall': 'Reservar una llamada de 15 minutos',
  'home.heading':
    'Ingeniero React sénior especializado en paneles SaaS, rendimiento y accesibilidad',
  'home.headingSub': 'Arquitectura frontend con React, Next.js y TypeScript.',
  'nav.homeAria': 'Inicio',
  'nav.about': 'Sobre mí',
  'nav.skills': 'Habilidades',
  'nav.experience': 'Experiencia',
  'nav.work': 'Proyectos',
  'nav.blog': 'Artículos',
  'nav.lab': 'Lab',
  'home.readBlog': 'Artículos',
  'nav.contact': 'Contacto',
  'nav.tools': 'Herramientas',
  'nav.recommendations': 'Recomendaciones',
  'nav.services': 'Servicios',
  'nav.faq': 'Preguntas frecuentes',
  'nav.accessibility': 'Accesibilidad',
  'nav.privacy': 'Privacidad',
  'nav.hire-nextjs-developer': 'Contratar desarrollador Next.js',
  'nav.breadcrumb': 'Ruta de navegación',
  'page.related': 'Sigue explorando',
  'home.about': 'Sobre mí',
  'home.expertise': 'Especialización',
  'home.expertiseTitle': 'Especialización',
  'home.experience': 'Experiencia',
  'home.toolbox': 'Herramientas',
  'home.recommendations': 'Recomendaciones',
  'home.availability': 'Colaboración',
  'copy.action': 'Copiar',
  'copy.copied': 'Copiado',
  'copy.failed': 'Reintentar',
  'copy.announceCopied': 'Copiado al portapapeles',
  'copy.announceFailed':
    'No se pudo copiar. Selecciona el texto y cópialo manualmente.',
  'copy.installLabel': 'comando de instalación',
  'home.availabilityLead': 'Colaboración remota en productos',
  'home.availabilityMeta':
    'Asíncrono primero · Progreso transparente · Hitos compartidos',
  'home.blogLead':
    'Guías prácticas sobre rendimiento, accesibilidad y entrega moderna de interfaces.',
  'home.allArticles': 'Todos los artículos',
  'home.readArticle': 'Leer artículo',
  'home.portraitCaption':
    'Más de 6 años · React · Next.js · TypeScript · FastAPI',
  'home.heroCaseTags': 'Áreas de enfoque del proyecto',
  'home.heroProofAria': 'Pruebas profesionales',
  'home.heroWorkEyebrow': 'Trabajo seleccionado',
  'home.heroWorkBody':
    'Los casos de estudio confidenciales muestran arquitectura, restricciones, decisiones y resultados sin exponer detalles sensibles de clientes.',
  'home.heroStackEyebrow': 'Stack principal',
  'home.heroStackTitle': 'Sistemas React + TypeScript',
  'home.heroStackBody':
    'Arquitectura frontend, gestión de estado, APIs, accesibilidad, sistemas de diseño y Core Web Vitals listos para producción.',
  'home.heroStackCta': 'Explorar especialización',
  'home.recruiterSnapshotAria': 'Resumen para recruiters',
  'home.recruiterRoleLabel': 'Encaje de rol',
  'home.recruiterRoleValue': 'Ingeniero Frontend Sénior',
  'home.recruiterProofLabel': 'Prueba',
  'home.recruiterProofValue': '6 casos de estudio · más de 6 años',
  'home.recruiterBestForLabel': 'Ideal para',
  'home.recruiterBestForValue': 'UI SaaS, dashboards y rendimiento web',
  'home.statAria': 'Datos destacados de carrera',
  'home.statYears': 'Años de experiencia',
  'home.statCompanies': 'Empresas donde trabajé',
  'home.statCapabilities': 'Capacidades full stack',
  'home.statRemote': 'Colaboración remota',
  'home.aboutStatement':
    'Ingeniero de software frontend con más de 6 años creando plataformas SaaS de alto rendimiento, paneles empresariales y sistemas de UI intensivos en datos. Especializado en React, TypeScript y Redux Toolkit, con capacidad full stack mediante FastAPI y PostgreSQL. Con base en Noida, India, y experiencia de colaboración con equipos en Dinamarca, China, Alemania, Australia y Nueva Zelanda.',
  'home.experienceCta': 'Explorar experiencia',
  'home.expertiseLead':
    'Capacidad full stack, especializado en interfaces de alto rendimiento con API rápidas y seguras mediante tipos.',
  'home.skillsLead':
    'El stack técnico que utilizo para ofrecer sistemas de UI escalables, rápidos y accesibles.',
  'home.skillsCta': 'Hablemos de un reto técnico',
  'skills.frontendCore': 'Núcleo frontend',
  'skills.stateData': 'Estado y datos',
  'skills.uiLibraries': 'Bibliotecas de UI',
  'skills.backendApis': 'Backend y APIs',
  'home.stackLead':
    'El stack que uso para crear productos rápidos, accesibles y escalables.',
  'home.stackAria': 'Stack tecnológico',
  'home.workCta': 'Ver todo el trabajo interno',
  'home.recommendationsLead':
    'Lo que dicen los colaboradores de distintas disciplinas sobre trabajar juntos.',
  'home.recommendationsCta': 'Ver recomendaciones verificadas',
  'home.faqLead':
    'Respuestas rápidas sobre servicios, precios y cómo podemos colaborar.',
  'home.ctaTag': '¿Listo para colaborar?',
  'home.ctaTitle': 'Construyamos algo rápido y accesible',
  'home.ctaLead':
    'Comparte un resumen y responderé con un plan claro, calendario y próximos pasos.',
  'home.contactLead':
    '¿Te interesa colaborar? Construyamos algo pulido juntos.',
  'home.contactOptions': 'Opciones de contacto',
  'page.contact.projectLead':
    '¿Tienes preguntas sobre arquitectura frontend, un desarrollo React o una auditoría técnica? Envía el contexto del proyecto por correo o mediante el formulario.',
  'page.contact.responseTime':
    'Respuesta en 12–24 horas, de lunes a viernes por la tarde',
  'page.contact.discoveryCall': 'Llamada inicial gratuita de 15–20 minutos',
  'page.contact.proposal':
    'Propuesta: 2–3 días laborables después de la llamada',
  'page.contact.overlap':
    '2–4 horas de solapamiento acordado desde las 19:00 IST',
  'page.contact.recruiters': 'Recruiters corporativos',
  'page.contact.recruiterBody':
    'Los recruiters corporativos que quieran hablar de puestos a tiempo completo deben contactar directamente por correo o LinkedIn, sin usar el formulario de proyectos.',
  'page.contact.linkedin': 'Contactar por LinkedIn',
  'page.contact.termsTitle': 'Cómo funcionan los proyectos',
  'page.contact.directTitle': 'Contacto directo',
  'home.contactForm': 'Formulario de contacto',
  'home.email': 'Correo electrónico',
  'home.preferEmail': '¿Prefieres correo?',
  'home.history': 'Historial laboral, más reciente primero',
  'home.promoted': 'Ascendido',
  'trait.performance.title': 'Rendimiento primero',
  'trait.performance.body':
    'Uso presupuestos de rendimiento, Core Web Vitals y evidencia medida en el navegador durante la entrega.',
  'trait.accessibility.title': 'Accesibilidad por defecto',
  'trait.accessibility.body':
    'HTML semántico, navegación por teclado, foco visible y revisión manual con tecnologías de asistencia guían la implementación.',
  'trait.architecture.title': 'Arquitectura escalable',
  'trait.architecture.body':
    'Bibliotecas de componentes reutilizables, tokens de diseño y gestión de estado predecible que los equipos pueden mantener a largo plazo.',
  'trait.fullstack.title': 'Capacidad full stack',
  'trait.fullstack.body':
    'Backends FastAPI + PostgreSQL para plataformas con muchos datos y paneles en tiempo real, con responsabilidad de extremo a extremo.',
  'expertise.frontend.title': 'Ingeniería frontend',
  'expertise.frontend.body':
    'Interfaces SaaS escalables, paneles empresariales y experiencias de alto rendimiento: arquitectura React, sistemas de componentes, optimización de renderizado y accesibilidad desde el primer día.',
  'expertise.backend.title': 'Backend e integración de API',
  'expertise.backend.body':
    'API REST ligeras y rápidas con FastAPI y PostgreSQL para asumir de extremo a extremo plataformas con datos intensivos, paneles en tiempo real y arquitecturas API seguras.',
  'expertise.design.title': 'Sistemas de diseño y rendimiento',
  'expertise.design.body':
    'Arquitecturas de componentes y tokens de diseño escalables, respaldados por medición de rendimiento y revisión de accesibilidad.',
  'experience.topsoe.title': 'Ingeniero de software III',
  'experience.topsoe.b1':
    'Creo interfaces modernas y elegantes con React y TypeScript.',
  'experience.topsoe.b2':
    'Entrego estados de UI predecibles con Redux Toolkit.',
  'experience.topsoe.b3':
    'Colaboro con equipos multidisciplinares en un modelo híbrido.',
  'experience.cognizant.title': 'Asociado – Proyectos (Desarrollador Frontend)',
  'experience.cognizant.b1':
    'Desarrollé nuevas funcionalidades para el panel interno de analítica de BMW Group con React.js, TypeScript, AG Grid y Ant Design.',
  'experience.cognizant.b2':
    'Construí vistas AG Grid con alta densidad de datos para grandes conjuntos empresariales e integré API GraphQL y REST sobre MongoDB, gestionando estados asíncronos, de carga y de error.',
  'experience.cognizant.b3':
    'Aseguré compatibilidad entre navegadores y dispositivos; participé en sprints Agile y revisiones de código entre pares.',
  'experience.trueblue.title': 'Desarrollador web de implementación',
  'experience.trueblue.b1':
    'Implementé actualizaciones de UI adaptables para experiencias web.',
  'experience.trueblue.b2':
    'Integré componentes y aseguré un comportamiento de UI coherente.',
  'experience.mobilecoderz.senior': 'Desarrollador frontend sénior',
  'experience.mobilecoderz.developer': 'Desarrollador frontend',
  'experience.mobilecoderz.senior.b1':
    'Creé experiencias frontend modernas con React y Next.js.',
  'experience.mobilecoderz.senior.b2':
    'Colaboré en la entrega de UI y la integración de componentes.',
  'experience.mobilecoderz.developer.b1':
    'Desarrollé interfaces adaptables y componentes de UI reutilizables.',
  'experience.mobilecoderz.developer.b2':
    'Trabajé con React, TypeScript y CSS moderno.',
  'experience.swaragh.title': 'Desarrollador de UI',
  'experience.swaragh.b1':
    'Desarrollé sitios web y aplicaciones web adaptables y compatibles con distintos navegadores con HTML5, CSS3, JavaScript, jQuery, Bootstrap y Sass.',
  'experience.swaragh.b2':
    'Participé en las fases de diseño, desarrollo y pruebas.',
  'action.contact': 'Contactar',
  'action.start': 'Contactar con Suprabhat',
  'action.top': 'Volver arriba',
  'action.resume': 'Descargar currículum',
  'action.resumeShort': 'Descargar currículum',
  'page.about.eyebrow': 'Sobre mí',
  'page.about.title': 'Diseñar con claridad, velocidad y acceso',
  'page.about.philosophy': 'Filosofía de diseño',
  'page.about.glance': 'De un vistazo',
  'page.about.basedIn': 'Ubicación',
  'page.skills.eyebrow': 'Habilidades',
  'page.skills.title': 'Especialización en ingeniería frontend',
  'page.experience.eyebrow': 'Experiencia',
  'page.experience.title': 'Seis años entregando interfaces',
  'page.tools.eyebrow': 'Herramientas',
  'page.tools.title': 'Un stack de trabajo enfocado',
  'home.toolsHeading': 'Un stack de trabajo enfocado',
  'page.tools.intro':
    'Estas son las herramientas que más utilizo en el trabajo frontend en producción. La lista es corta a propósito: elijo una herramienta después de entender la tarea del usuario, el flujo de datos, los estados de error y el coste de mantenimiento, no porque sea nueva.',
  'page.tools.group.languages.title': 'Lenguajes y frameworks',
  'page.tools.group.languages.description':
    'La base de cada interfaz que desarrollo: marcado semántico, componentes tipados y renderizado en el servidor y en el cliente.',
  'page.tools.group.data.title': 'Estado, datos y validación',
  'page.tools.group.data.description':
    'Estado predecible, datos del servidor en caché y contratos de API tipados para paneles con muchos datos.',
  'page.tools.group.styling.title': 'Estilos y sistemas de diseño',
  'page.tools.group.styling.description':
    'Del traspaso del diseño al código: componentes documentados y reutilizables.',
  'page.tools.group.backend.title': 'Backend y bases de datos',
  'page.tools.group.backend.description':
    'Para desarrollar funcionalidades full-stack además del frontend.',
  'page.tools.group.design.title': 'Diseño y documentación',
  'page.tools.group.design.description':
    'Entrega de diseños y documentación de componentes.',
  'page.tools.group.design.practice':
    'Los archivos de diseño y las historias de componentes facilitan revisiones coherentes de interfaces reutilizables.',
  'page.tools.group.workflow.title': 'Entrega y flujo de trabajo',
  'page.tools.group.workflow.description':
    'Control de versiones, CI/CD, entrega en la nube y redacción y revisión asistidas por IA.',
  'page.tools.group.languages.practice':
    'En la práctica: interfaces React y TypeScript con gran volumen de datos en Topsoe, incluido un portal de autoservicio creado con Next.js 16 y React 19. En puestos anteriores usé HTML, CSS, JavaScript y React para interfaces adaptables y compatibles con distintos navegadores.',
  'page.tools.group.data.practice':
    'En la práctica: Redux Toolkit para interfaces con gran volumen de datos, y TanStack Query con openapi-fetch para datos del servidor tipados en el portal de autoservicio con Next.js.',
  'page.tools.group.styling.practice':
    'En la práctica: convertir wireframes en interfaces React y TypeScript adaptables, y crear componentes de UI y bibliotecas de componentes reutilizables.',
  'page.tools.group.backend.practice':
    'En la práctica: funcionalidades full-stack con Python, FastAPI, PostgreSQL y servicios de Azure, además de integraciones con API REST y de backend en varios puestos.',
  'page.tools.group.workflow.practice':
    'En la práctica: trabajo en equipos ágiles distribuidos entre India, Dinamarca y China, con CI/CD en Azure DevOps para el portal de autoservicio.',
  'page.tools.closing': 'Descubre cómo se combinan en los casos de estudio.',
  'page.work.eyebrow': 'Proyectos',
  'page.work.title': 'Proyectos internos de producto seleccionados',
  'page.recommendations.eyebrow': 'Recomendaciones',
  'page.recommendations.title': 'Lo que dicen los colaboradores',
  'page.services.eyebrow': 'Servicios',
  'page.services.title': 'Servicios de ingeniería frontend',
  'home.parkPhotoAlt':
    'Suprabhat Kumar sonríe con una chaqueta acolchada azul marino en la colina de un parque, con árboles de invierno sin hojas y el perfil de una ciudad al fondo.',
  'home.parkPhotoCaption': 'Lejos del teclado',
  'globe.label':
    'Globo que muestra la colaboración remota desde India con equipos de Norteamérica, Europa, Oriente Medio y Asia-Pacífico',
  'globe.home': 'India',
  'worldMap.label':
    'Mapa del mundo que muestra la colaboración desde India con equipos en Dinamarca, China, Alemania, Australia y Nueva Zelanda',
  'worldMap.denmark': 'Dinamarca',
  'worldMap.china': 'China',
  'worldMap.germany': 'Alemania',
  'worldMap.australia': 'Australia',
  'worldMap.newZealand': 'Nueva Zelanda',
  'page.services.lead':
    'Colaboraciones concretas para mejorar un producto React, una interfaz con muchos datos, un sistema de diseño o un sitio web público.',
  'page.nextjs.eyebrow': 'Desarrollo con Next.js',
  'page.nextjs.title':
    'Contrata a un desarrollador Next.js para tu producto React',
  'page.nextjs.lead':
    'Desarrollo y reviso aplicaciones Next.js y React con TypeScript. Mi trabajo actual con Next.js es un portal de autoservicio con Next.js 16 y React 19 en Topsoe, entregado con equipos distribuidos entre India, Dinamarca y China.',
  'page.nextjs.fact.nowLabel': 'Ahora',
  'page.nextjs.fact.now': 'Next.js 16 y React 19 en Topsoe',
  'page.nextjs.fact.dataLabel': 'Datos del servidor',
  'page.nextjs.fact.data': 'TanStack Query y openapi-fetch',
  'page.nextjs.fact.deliveryLabel': 'Entrega',
  'page.nextjs.fact.delivery': 'CI/CD en Azure DevOps',
  'page.nextjs.fact.ossLabel': 'Código abierto',
  'page.nextjs.fact.oss':
    'Dos paquetes de React, ambos listos para el App Router',
  'page.nextjs.factsLabel': 'De un vistazo',
  'page.nextjs.stackLabel': 'Tecnologías',
  'page.nextjs.capsTitle': 'De qué me ocupo en una aplicación Next.js',
  'page.nextjs.capsLead':
    'Cinco partes de un proyecto Next.js en las que trabajo, cada una con la página que lo muestra.',
  'page.nextjs.cap.boundaries.title': 'Límites entre servidor y cliente',
  'page.nextjs.cap.boundaries.body':
    'Mis paquetes marcan su entrada de React con "use client" y nunca leen el navegador durante el render, así que la salida del servidor y el primer render del cliente coinciden.',
  'page.nextjs.cap.boundaries.link': 'Caso de estudio de react-smart-copy',
  'page.nextjs.cap.data.title': 'Datos del servidor tipados',
  'page.nextjs.cap.data.body':
    'En el portal de Topsoe, TanStack Query y openapi-fetch mantienen los datos del servidor tipados desde el contrato de la API hasta la pantalla.',
  'page.nextjs.cap.data.link': 'Puesto en Topsoe',
  'page.nextjs.cap.responsiveness.title': 'Respuesta rápida y Core Web Vitals',
  'page.nextjs.cap.responsiveness.body':
    'react-inp-chunker divide el trabajo pesado en porciones cortas para que los clics y la escritura sigan siendo rápidos. Sus hooks llevan "use client" y se pueden importar desde Server Components.',
  'page.nextjs.cap.responsiveness.link': 'Caso de estudio de react-inp-chunker',
  'page.nextjs.cap.accessibility.title': 'Accesibilidad',
  'page.nextjs.cap.accessibility.body':
    'Interfaces revisadas según WCAG 2.2 AA, con revisión manual y pruebas basadas en axe.',
  'page.nextjs.cap.accessibility.link': 'Accesibilidad en React',
  'page.nextjs.cap.delivery.title': 'Entrega en un equipo distribuido',
  'page.nextjs.cap.delivery.body':
    'CI/CD en Azure DevOps en el portal de autoservicio, con equipos ágiles entre India, Dinamarca y China.',
  'page.nextjs.cap.delivery.link': 'Puesto en Topsoe',
  'page.nextjs.proofTitle': 'De dónde sale todo esto',
  'page.nextjs.proofLead':
    'El trabajo que respalda esta página, del puesto actual al código abierto.',
  'page.nextjs.topsoe.title': 'Portal de autoservicio en Topsoe',
  'page.nextjs.topsoe.body':
    'Un portal con Next.js 16 y React 19, con TanStack Query y openapi-fetch para datos del servidor tipados y CI/CD en Azure DevOps para la entrega.',
  'page.nextjs.topsoe.link': 'Puesto en Topsoe',
  'page.nextjs.smartCopy.title': 'react-smart-copy en el App Router',
  'page.nextjs.smartCopy.body':
    'Mi paquete de portapapeles de código abierto incluye "use client" en su entrada de React y nunca accede a window durante el render, así que el servidor y el primer render del cliente coinciden en Next.js.',
  'page.nextjs.smartCopy.link': 'Caso de estudio de react-smart-copy',
  'page.nextjs.smartCopy.codeCaption':
    'De la configuración de compilación de react-smart-copy: cada archivo de entrada de React empieza con "use client".',
  'page.nextjs.mobilecoderz.title': 'React y Next.js en MobileCoderz',
  'page.nextjs.mobilecoderz.body':
    'Como desarrollador frontend sénior, entregué interfaces con React y Next.js, dirigí revisiones de arquitectura frontend y fui mentor de desarrolladores júnior.',
  'page.nextjs.mobilecoderz.link': 'Puestos en MobileCoderz',
  'page.nextjs.faqTitle': 'Preguntas sobre Next.js',
  'page.nextjs.faq.versions.q':
    '¿Con qué versiones de Next.js y React trabajas ahora?',
  'page.nextjs.faq.versions.a':
    'Next.js 16 y React 19, en el portal de autoservicio de Topsoe.',
  'page.nextjs.faq.appRouter.q':
    '¿Tus paquetes de código abierto funcionan en el App Router?',
  'page.nextjs.faq.appRouter.a':
    'Sí. react-smart-copy marca su entrada de React con "use client" y no lee window durante el render. Los hooks de react-inp-chunker también llevan "use client" y se pueden importar desde Server Components.',
  'page.nextjs.faq.data.q': '¿Cómo obtienes los datos del servidor en Next.js?',
  'page.nextjs.faq.data.a':
    'En el portal de Topsoe, con TanStack Query y openapi-fetch, para que los datos sigan tipados desde el contrato de la API hasta el componente.',
  'page.nextjs.faq.teams.q': '¿Dónde estás y con quién trabajas?',
  'page.nextjs.faq.teams.a':
    'En Noida, India. Mi equipo actual está repartido entre India, Dinamarca y China.',
  'page.nextjs.servicesNoteTitle': '¿Trabajas con Next.js?',
  'page.nextjs.servicesNoteBody':
    'Mira el trabajo con Next.js que he entregado y las partes de un proyecto Next.js de las que me ocupo.',
  'page.nextjs.servicesNoteLink': 'Desarrollo con Next.js',
  'service.fit': 'Ideal para',
  'service.deliverables': 'Entregables',
  'service.exclusions': 'No incluye',
  'service.duration': 'Duración',
  'page.faq.eyebrow': 'Preguntas frecuentes',
  'page.faq.title': 'Trabajar juntos',
  'home.faqHeading': 'Trabajar juntos',
  'page.contact.eyebrow': 'Contacto',
  'page.contact.title': 'Hablemos del trabajo',
  'page.accessibility.eyebrow': 'Accesibilidad',
  'page.accessibility.title': 'Declaración de accesibilidad',
  'page.accessibility.commitment':
    'Quiero que cualquier persona pueda leer este sitio y ponerse en contacto conmigo, sea cual sea el dispositivo, el navegador o la tecnología de apoyo que utilice. El objetivo es el nivel AA de las WCAG 2.2.',
  'page.accessibility.inPlaceTitle': 'Qué está implementado',
  'page.accessibility.inPlace.landmarks':
    'Regiones semánticas (landmarks) y un único encabezado de nivel 1 por página.',
  'page.accessibility.inPlace.focus':
    'Un enlace para saltar al contenido y un indicador de foco de teclado visible.',
  'page.accessibility.inPlace.targets':
    'Controles de formulario etiquetados y elementos interactivos que cumplen el tamaño mínimo de objetivo de las WCAG 2.2, de 24 × 24 píxeles.',
  'page.accessibility.inPlace.motion':
    'Respeto a la preferencia de movimiento reducido.',
  'page.accessibility.inPlace.contrast':
    'Contraste de color comprobado en los temas oscuro y claro.',
  'page.accessibility.inPlace.rtl':
    'Páginas en árabe con diseño de derecha a izquierda, manteniendo el código de izquierda a derecha.',
  'page.accessibility.inPlace.nojs':
    'Contenido que sigue siendo legible sin JavaScript.',
  'page.accessibility.inPlace.images':
    'Alternativas textuales para las imágenes con significado.',
  'page.accessibility.inPlace.errors':
    'Errores de formulario reunidos en un resumen que recibe el foco, con un enlace a cada campo que necesita atención.',
  'page.accessibility.inPlace.lang':
    'Cada página declara su idioma y su dirección de texto.',
  'page.accessibility.inPlace.forcedColors':
    'Encabezados con degradado que pasan a usar los colores de texto del sistema en el modo de alto contraste de Windows (colores forzados).',
  'page.accessibility.scopeTitle': 'Alcance',
  'page.accessibility.scope':
    'Esta declaración abarca suprabhat-dev.com en inglés, español y árabe, incluidos los artículos, los casos de estudio y el formulario de contacto.',
  'page.accessibility.testedTitle': 'Cómo se prueba',
  'page.accessibility.tested':
    'En cada cambio, antes de publicarlo, la suite de pruebas end-to-end ejecuta comprobaciones automáticas con axe según las WCAG 2.2 AA en perfiles de navegador de escritorio y móvil, incluidas páginas con el tema claro y páginas de derecha a izquierda. Además, se realizan auditorías de accesibilidad con Lighthouse en las páginas principales.',
  'page.accessibility.limitationsTitle': 'Limitaciones conocidas',
  'page.accessibility.limitations.covers':
    'Las imágenes de portada de los artículos contienen texto en inglés en las páginas en español y en árabe; sus alternativas textuales están traducidas.',
  'page.accessibility.limitations.quotes':
    'Las recomendaciones se citan en su idioma original, el inglés.',
  'page.accessibility.feedbackTitle': 'Comentarios',
  'page.accessibility.reviewed': 'Última revisión:',
  'page.accessibility.contact':
    'El contenido sigue siendo legible y navegable sin JavaScript. Si encuentras una barrera, escribe a ',
  'page.privacy.eyebrow': 'Privacidad',
  'page.privacy.title': 'Privacidad del formulario de contacto',
  'page.privacy.body':
    'Este sitio cuenta las visitas con Cloudflare Web Analytics, que no usa cookies ni te rastrea entre sitios. Mientras escribes, los campos visibles se guardan solo en este navegador para que una actualización no borre el borrador. Al enviar, los campos se mandan por correo mediante Web3Forms y se elimina el borrador local.',
  'page.privacy.contact':
    'No incluyas información personal sensible. También puedes escribir a ',
  'page.blog.eyebrow': 'Artículos',
  'page.blog.latest': 'Más reciente',
  'page.blog.title': 'Artículos de ingeniería frontend',
  'home.blogTitle': 'Artículos de ingeniería frontend',
  'page.blog.lead':
    'Guías prácticas sobre interfaces accesibles, rendimiento, arquitectura mantenible y entrega profesional de UI.',
  'blog.taxonomy.eyebrow': 'Tema',
  'blog.taxonomy.title': 'Artículos sobre {tag}',
  'blog.taxonomy.description':
    'Artículos de ingeniería frontend sobre {tag}, con guías prácticas, decisiones de implementación, accesibilidad, rendimiento y entrega de UI mantenible.',
  'blog.taxonomy.allTopics': 'Todos los temas',
  'blog.backToAll': 'Todos los artículos',
  'blog.relatedEyebrow': 'Leer después',
  'blog.relatedTitle': 'Artículos frontend relacionados',
  'blog.updated': 'Actualizado:',
  'blog.coverAlt': 'Portada del artículo: {title}',
  'seo.articleImageAlt': '{title} — portada del artículo',
  'seo.caseStudyImageAlt': '{title} — tarjeta del caso de estudio',
  'blog.readingTime': '{duration} de lectura',
  'blog.share.title': 'Comparte este artículo',
  'blog.share.x': 'Compartir en X',
  'blog.share.linkedin': 'Compartir en LinkedIn',
  'blog.share.linkLabel': 'enlace del artículo',
  'blog.rss': 'Suscríbete por RSS',
  'blog.cta.eyebrow': 'Trabaja conmigo',
  'blog.cta.title': '¿Necesitas aplicar esto en tu producto?',
  'blog.cta.body':
    'Ayudo a equipos SaaS a lanzar frontends rápidos y accesibles con React y TypeScript. Empieza con una llamada de descubrimiento gratuita de 15–20 minutos; recibirás una propuesta por escrito en 2–3 días laborables.',
  'blog.cta.primary': 'Solicita una llamada gratuita',
  'blog.cta.service': 'Servicio relacionado: {service}',
  'page.notFound.title': 'Esa página no está aquí',
  'page.notFound.body':
    'La dirección puede haber cambiado o la página puede haber dejado de existir.',
  'page.notFound.eyebrow': 'Error 404',
  'page.notFound.kicker': 'Ruta no encontrada',
  'page.notFound.lead':
    'No encontramos esta URL, pero el sitio sigue disponible. Usa estos accesos rápidos para volver a trabajo, artículos, servicios o contacto.',
  'page.notFound.primaryCta': 'Volver al inicio',
  'page.notFound.secondaryCta': 'Ver casos de estudio',
  'page.notFound.tertiaryCta': 'Contactar',
  'page.notFound.actionsAria': 'Acciones de recuperación',
  'page.notFound.panelTitle': 'Rutas útiles',
  'page.notFound.panelLead':
    'Todas estas páginas son estáticas, rastreables, localizadas y accesibles sin JavaScript.',
  'page.notFound.homeLabel': 'Inicio',
  'page.notFound.homeBody':
    'Resumen de perfil, stack, experiencia y formas de contacto.',
  'page.notFound.workLabel': 'Casos de estudio',
  'page.notFound.workBody':
    'Decisiones, restricciones y resultados de proyectos frontend.',
  'page.notFound.blogLabel': 'Artículos',
  'page.notFound.blogBody':
    'Guías sobre rendimiento, accesibilidad y arquitectura frontend.',
  'page.notFound.contactLabel': 'Contacto',
  'page.notFound.contactBody':
    'Envía el contexto del proyecto o escribe por correo directo.',
  'page.notFound.seoTitle': 'Estado de indexación',
  'page.notFound.seoBody':
    'Esta página usa noindex, se excluye del sitemap y mantiene enlaces internos para ayudar a personas y crawlers a encontrar contenido útil.',
  'footer.lead':
    'Ingeniero frontend sénior que crea interfaces de producto rápidas y accesibles.',
  'footer.navigate': 'Navegar',
  'footer.siteLinks': 'Enlaces del sitio',
  'footer.more': 'Más',
  'footer.moreLinks': 'Más enlaces',
  'footer.legal': 'Legal',
  'footer.legalLinks': 'Enlaces legales',
  'footer.rss': 'Feed RSS',
  'footer.profiles': 'Perfiles en otras plataformas',
  'footer.preferredSource': 'Añadir como fuente preferida en Google',
  'carousel.previous': 'Anterior',
  'carousel.next': 'Siguiente',
  'form.name': 'Nombre',
  'form.email': 'Correo electrónico',
  'form.details': 'Detalles del proyecto',
  'form.company': 'Empresa o equipo',
  'form.optional': 'Opcional',
  'form.projectType': 'Tipo de proyecto',
  'form.placeholderName': 'p. ej., Laura García',
  'form.placeholderEmail': 'tu@empresa.com',
  'form.placeholderCompany': 'p. ej., Acme Analytics',
  'form.chooseProjectType': 'Elige un tipo de proyecto',
  'form.chooseTimeline': 'Elige un plazo',
  'form.successTitle': 'Mensaje enviado',
  'form.failureTitle': 'Mensaje no enviado',
  'form.dismiss': 'Cerrar notificación',
  'form.toastRegion': 'Notificaciones',
  'form.projectProduct': 'Proyecto frontend React definido',
  'form.projectDesignSystem': 'Sistema de diseño',
  'form.projectPerformance': 'Rendimiento o accesibilidad',
  'form.projectConsulting': 'Asesoría de arquitectura asíncrona',
  'form.projectOther': 'Otro',
  'form.notSure': 'Aún no lo sé',
  'form.timeline': 'Plazo deseado',
  'form.timelineMonth': 'Dentro de un mes',
  'form.timelineQuarter': 'De uno a tres meses',
  'form.timelineLater': 'Más de tres meses',
  'form.timelineExploring': 'Explorando opciones',
  'form.messagePlaceholder': 'Describe tu proyecto o pregunta…',
  'form.send': 'Enviar consulta',
  'form.unavailable':
    'El formulario de contacto no está disponible en este entorno.',
  'form.emailSuprabhat': 'Enviar un correo a Suprabhat',
  'form.errorName': 'Introduce tu nombre.',
  'form.errorEmail': 'Introduce una dirección de correo electrónico válida.',
  'form.errorProjectType': 'Selecciona un tipo de proyecto.',
  'form.aboutYou': 'Sobre ti',
  'form.projectFit': 'Encaje del proyecto',
  'form.projectBrief': 'Resumen del proyecto',
  'form.draftSaved': 'Borrador guardado en este dispositivo',
  'form.draftRestored': 'Borrador restaurado desde este dispositivo',
  'form.projectWebsite': 'Diseño y desarrollo de sitios web',
  'form.qualificationNote':
    'Incluye objetivos, requisitos técnicos y calendario.',
  'form.recruiterRoute':
    '¿Eres recruiter corporativo? Omite este formulario y contáctame por',
  'form.errorTimeline': 'Selecciona un plazo.',
  'form.errorMessage': 'Cuéntame sobre el proyecto.',
  'form.errorSummary': 'Revisa los campos resaltados.',
  'form.unconfigured':
    'El formulario de contacto todavía no está configurado. Envía un correo directamente.',
  'form.sending': 'Enviando...',
  'form.success':
    'Mensaje enviado. Gracias por compartir los detalles del proyecto.',
  'form.failure': 'Algo salió mal. Envía un correo directamente.',
  'form.networkError': 'Error de red. Envía un correo directamente.',
  'faq.services.q': '¿Qué servicios ofreces?',
  'faq.services.a':
    'Creo sitios web y aplicaciones frontend rápidas y accesibles, incluidos ingeniería de UI, sistemas de diseño, optimización de rendimiento y desarrollo con React/Next.js.',
  'faq.remote.q': '¿Aceptas trabajo internacional o remoto?',
  'faq.remote.a':
    'Sí. Colaboro remotamente con equipos de todo el mundo mediante actualizaciones asíncronas, hitos compartidos y seguimiento transparente del progreso.',
  'faq.timeline.q': '¿Cuál es el plazo habitual?',
  'faq.timeline.a':
    'Los plazos dependen de la complejidad, pero la mayoría de las páginas de destino tardan entre una y dos semanas, y los sitios o aplicaciones multipágina entre tres y seis semanas.',
  'faq.start.q': '¿Cómo iniciamos una colaboración?',
  'faq.start.a':
    'Envía un resumen mediante el formulario de contacto y responderé con próximos pasos, opciones de calendario y una propuesta detallada.',
  'work.focusAreas': 'Áreas de enfoque',
  'caseStudy.read': 'Leer caso de estudio',
  'caseStudy.projectProof': 'Prueba del proyecto',
  'caseStudy.breadcrumb': 'Ruta del caso de estudio',
  'caseStudy.snapshot': 'Resumen del proyecto',
  'caseStudy.toc': 'En esta página',
  'caseStudy.confidentiality': 'Nota de confidencialidad',
  'caseStudy.outcomes': 'Resultados',
  'caseStudy.nextSteps': 'Próximos pasos',
  'caseStudy.relatedServices': 'Servicios relacionados',
  'caseStudy.backToWork': 'Volver a proyectos',
  'caseStudy.contactCta': 'Hablar de un proyecto similar',
  'tool.category.language': 'LENGUAJE',
  'tool.category.frontend': 'FRONTEND',
  'tool.category.state': 'ESTADO',
  'tool.category.runtime': 'EJECUCIÓN',
  'tool.category.design': 'DISEÑO',
  'tool.category.styling': 'ESTILOS',
  'tool.category.devops': 'DEVOPS',
  'tool.category.ai': 'IA',
  'tool.category.testing': 'PRUEBAS',
  'tool.category.cloud': 'CLOUD',
  'tool.category.backend': 'BACKEND',
  'tool.category.database': 'BASE DE DATOS',
  'tool.category.tool': 'HERRAMIENTA',
  'schema.serviceName': 'Suprabhat Kumar - Servicios de ingeniería frontend',
  'schema.serviceDescription':
    'Desarrollo frontend SaaS, ingeniería de UI para paneles, optimización de rendimiento, sistemas de diseño, implementación React/Next.js, integración backend FastAPI y UI centrada en accesibilidad.',
  'schema.worldwide': 'Todo el mundo',
};

const ar: Translations = {
  skip: 'انتقل إلى المحتوى الرئيسي',
  'nav.primary': 'التنقل الرئيسي',
  'nav.mobile': 'قائمة التنقل',
  'language.current': 'تغيير اللغة، اللغة الحالية: {language}',
  'language.options': 'خيارات اللغة',
  'prefs.open': 'إعدادات العرض: المظهر والحركة',
  'prefs.label': 'إعدادات العرض',
  'prefs.theme': 'المظهر',
  'prefs.theme.system': 'حسب النظام',
  'prefs.theme.light': 'فاتح',
  'prefs.theme.dark': 'داكن',
  'prefs.motion': 'الحركة',
  'prefs.motion.system': 'حسب النظام',
  'prefs.motion.on': 'تشغيل',
  'prefs.motion.off': 'إيقاف',
  'nav.openMenu': 'فتح قائمة التنقل',
  'nav.closeMenu': 'إغلاق قائمة التنقل',
  'nav.home': 'الرئيسية',
  'seo.sectionImageAlt': '{title} - سوبرابهات كومار',
  'identity.summary': `${profile.name} هو ${getProfile('ar').title}. تشمل تقنياته الأساسية ${new Intl.ListFormat('ar').format(profileStack)}.`,
  'seo.homeTitle': 'سوبرابهات كومار | مهندس واجهات أمامية، React وNext.js',
  'seo.smartCopyDescription':
    'مكتبة react-smart-copy من تطوير سوبرابهات كومار تستخدم TypeScript لإدارة النسخ إلى الحافظة واللصق في React، مع أخطاء محددة الأنواع وإعلانات لقارئات الشاشة.',
  'seo.inpChunkerDescription':
    'مكتبة react-inp-chunker من تطوير سوبرابهات كومار تستخدم React وTypeScript لتقسيم العمل الثقيل إلى شرائح قصيرة وإعادة التحكم للخيط الرئيسي لحماية INP.',
  'seo.designSystemDescription':
    'دراسة حالة مُجهَّلة الهوية حول تحسين نظام تصميم بمكونات React قابلة لإعادة الاستخدام، ورموز تصميم أوضح، وإمكانية الوصول، وحوكمة الواجهة.',
  'seo.qualitySystemDescription':
    'دراسة حالة هندسية لنظام جودة يجمع بين محتوى محدد الأنواع، وفحوص إمكانية الوصول، ومسارات قابلة للفهرسة، واختبار التجاوب، وبناء ثابت موثوق.',
  'seo.performanceDescription':
    'دراسة حالة مُجهَّلة الهوية حول تحسين السرعة المحسوسة، وثبات العرض، وتحميل الموارد، وCore Web Vitals لواجهة منتج معقدة ومتعددة المسارات.',
  'seo.minimalUiDescription':
    'كيف تُسهم الهرمية والمسافات والطباعة والمحتوى المركّز والتفاعل المتحفَّظ في مساعدة المواقع الاحترافية على التواصل بوضوح وتحويل الزوّار بأقلّ احتكاك.',
  'seo.homeDescription':
    'سوبرابهات كومار مهندس واجهات أمامية أول في الهند، يبني واجهات React وNext.js وTypeScript ولوحات بيانات SaaS وأنظمة تصميم متاحة وسهلة الصيانة.',
  'seo.workDescription':
    'دراسات حالة لسوبرابهات كومار حول لوحات بيانات SaaS وأنظمة التصميم وأداء React وإمكانية الوصول والتوطين واختبارات المتصفح وتطوير واجهات قابلة للصيانة.',
  'seo.blogDescription':
    'مقالات سوبرابهات كومار عن React ومعمارية الواجهات الأمامية وإمكانية الوصول وأداء الويب ومراجعة الشيفرة وأنظمة التصميم القابلة للصيانة.',
  'seo.servicesDescription':
    'وظّف سوبرابهات كومار، مطوّر React وTypeScript أول، لتدقيق Core Web Vitals وINP، وتدقيق إمكانية الوصول، ولوحات بيانات SaaS، وأنظمة التصميم.',
  'seo.faqDescription':
    'إجابات عن الأسئلة الشائعة حول الخدمات والأسعار والتعاون عن بُعد والجداول الزمنية وكيفية بدء مشروع واجهات أمامية مع سوبرابهات كومار.',
  'identity.name': 'الاسم',
  'identity.aka': 'يُعرف أيضًا باسم',
  'identity.handle': 'اسم المستخدم',
  'identity.stack': 'التقنيات الأساسية',
  'identity.libraries': 'مكتبات مفتوحة المصدر',
  'identity.caseStudy': 'دراسة حالة {name}',
  'faq.identity.q': `من هو ${profile.name}؟`,
  'faq.identity.a': `${profile.name} هو ${getProfile('ar').title} ومؤلف مكتبتي ${reactSmartCopy.name} و${reactInpChunker.name}.`,
  'recommendation.source': 'عرض المصدر',
  'recommendation.colleague': 'زميل في العمل',
  'recommendation.manager': 'مدير',
  'recommendation.friend': 'صديق',
  'recommendation.family': 'أحد أفراد العائلة',
  'contact.thanksTitle': 'شكرًا على رسالتك',
  'contact.thanksBody': 'تم إرسال رسالتك.',
  'action.bookCall': 'احجز مكالمة لمدة 15 دقيقة',
  'home.heading': 'مهندس React أول متخصص في لوحات SaaS والأداء وإمكانية الوصول',
  'home.headingSub':
    'معمارية الواجهات الأمامية باستخدام React وNext.js وTypeScript.',
  'nav.homeAria': 'الرئيسية',
  'nav.about': 'نبذة عني',
  'nav.skills': 'المهارات',
  'nav.experience': 'الخبرة',
  'nav.work': 'الأعمال',
  'nav.blog': 'المقالات',
  'nav.lab': 'المختبر',
  'home.readBlog': 'المقالات',
  'nav.contact': 'تواصل',
  'nav.tools': 'الأدوات',
  'nav.recommendations': 'التوصيات',
  'nav.services': 'الخدمات',
  'nav.faq': 'الأسئلة الشائعة',
  'nav.accessibility': 'إمكانية الوصول',
  'nav.privacy': 'الخصوصية',
  'nav.hire-nextjs-developer': 'وظّف مطوّر Next.js',
  'nav.breadcrumb': 'مسار التنقل',
  'page.related': 'تابع الاستكشاف',
  'home.about': 'نبذة عني',
  'home.expertise': 'الخبرات',
  'home.expertiseTitle': 'التخصصات',
  'home.experience': 'الخبرة',
  'home.toolbox': 'الأدوات',
  'home.recommendations': 'التوصيات',
  'home.availability': 'التعاون',
  'copy.action': 'نسخ',
  'copy.copied': 'تم النسخ',
  'copy.failed': 'إعادة المحاولة',
  'copy.announceCopied': 'تم النسخ إلى الحافظة',
  'copy.announceFailed': 'تعذر النسخ. حدّد النص وانسخه يدويًا.',
  'copy.installLabel': 'أمر التثبيت',
  'home.availabilityLead': 'تعاون عن بُعد في تطوير المنتجات',
  'home.availabilityMeta': 'تواصل غير متزامن أولًا · تقدم شفاف · معالم مشتركة',
  'home.blogLead': 'أدلة عملية حول الأداء وإمكانية الوصول وتقديم واجهات حديثة.',
  'home.allArticles': 'كل المقالات',
  'home.readArticle': 'قراءة المقال',
  'home.portraitCaption':
    'أكثر من 6 سنوات · React · Next.js · TypeScript · FastAPI',
  'home.heroCaseTags': 'مجالات تركيز المشروع',
  'home.heroProofAria': 'إثبات مهني',
  'home.heroWorkEyebrow': 'عمل مختار',
  'home.heroWorkBody':
    'تعرض دراسات الحالة السرية المعمارية والقيود والقرارات والنتائج من دون كشف تفاصيل حساسة عن العملاء.',
  'home.heroStackEyebrow': 'المجموعة الأساسية',
  'home.heroStackTitle': 'أنظمة React + TypeScript',
  'home.heroStackBody':
    'معمارية واجهات أمامية وإدارة حالة وواجهات API وإمكانية وصول وأنظمة تصميم وCore Web Vitals جاهزة للإنتاج.',
  'home.heroStackCta': 'استكشف الخبرات',
  'home.recruiterSnapshotAria': 'ملخص لمسؤولي التوظيف',
  'home.recruiterRoleLabel': 'ملاءمة الدور',
  'home.recruiterRoleValue': 'مهندس واجهات أمامية أول',
  'home.recruiterProofLabel': 'الدليل',
  'home.recruiterProofValue': '6 دراسات حالة · أكثر من 6 سنوات',
  'home.recruiterBestForLabel': 'الأفضل لـ',
  'home.recruiterBestForValue': 'واجهات SaaS ولوحات البيانات وأداء الويب',
  'home.statAria': 'أبرز محطات المسيرة المهنية',
  'home.statYears': 'سنوات خبرة',
  'home.statCompanies': 'شركات عملت معها',
  'home.statCapabilities': 'قدرات full stack',
  'home.statRemote': 'تعاون عن بُعد',
  'home.aboutStatement':
    'مهندس برمجيات للواجهات الأمامية بخبرة تزيد على 6 سنوات في بناء منصات SaaS عالية الأداء ولوحات تحكم مؤسسية وأنظمة واجهات كثيفة البيانات. أتخصص في React وTypeScript وRedux Toolkit، مع خبرة شاملة عبر FastAPI وPostgreSQL. أقيم في نويدا بالهند، ولدي خبرة في التعاون مع فرق في الدنمارك والصين وألمانيا وأستراليا ونيوزيلندا.',
  'home.experienceCta': 'استكشف الخبرة',
  'home.expertiseLead':
    'خبرة شاملة مع تخصص في واجهات أمامية عالية الأداء مدعومة بواجهات API سريعة وآمنة الأنواع.',
  'home.skillsLead':
    'المجموعة التقنية التي أستخدمها لتقديم أنظمة واجهات قابلة للتوسع وسريعة ومتاحة.',
  'home.skillsCta': 'ناقش تحديًا تقنيًا',
  'skills.frontendCore': 'أساس الواجهة الأمامية',
  'skills.stateData': 'الحالة والبيانات',
  'skills.uiLibraries': 'مكتبات UI',
  'skills.backendApis': 'الخلفية وواجهات API',
  'home.stackLead':
    'المجموعة التقنية التي أستخدمها لشحن منتجات سريعة ومتاحة وقابلة للتوسع.',
  'home.stackAria': 'المجموعة التقنية',
  'home.workCta': 'عرض كل الأعمال الداخلية',
  'home.recommendationsLead':
    'ما يقوله شركاء العمل من مختلف التخصصات عن التعاون معًا.',
  'home.recommendationsCta': 'عرض التوصيات الموثقة',
  'home.faqLead': 'إجابات سريعة عن الخدمات والتسعير وطرق التعاون.',
  'home.ctaTag': 'هل أنت مستعد للتعاون؟',
  'home.ctaTitle': 'لنصنع شيئًا سريعًا ومتاحًا',
  'home.ctaLead': 'أرسل موجزًا وسأرد بخطة واضحة وجدول زمني وخطوات تالية.',
  'home.contactLead': 'هل ترغب في التعاون؟ لنبنِ معًا شيئًا متقنًا.',
  'home.contactOptions': 'خيارات التواصل',
  'page.contact.projectLead':
    'هل لديك سؤال حول معمارية الواجهات الأمامية أو بناء React أو تدقيق تقني؟ أرسل سياق المشروع بالبريد أو عبر النموذج.',
  'page.contact.responseTime':
    'الرد خلال 12–24 ساعة في أمسيات الاثنين إلى الجمعة',
  'page.contact.discoveryCall': 'مكالمة استكشاف مجانية لمدة 15–20 دقيقة',
  'page.contact.proposal': 'المقترح خلال 2–3 أيام عمل بعد المكالمة',
  'page.contact.overlap':
    'تداخل مباشر متفق عليه لمدة 2–4 ساعات بدءًا من 7 مساءً بتوقيت الهند',
  'page.contact.recruiters': 'مسؤولو التوظيف في الشركات',
  'page.contact.recruiterBody':
    'على مسؤولي التوظيف الراغبين في مناقشة وظائف بدوام كامل التواصل مباشرة عبر البريد أو LinkedIn بدل نموذج المشاريع.',
  'page.contact.linkedin': 'التواصل عبر LinkedIn',
  'page.contact.termsTitle': 'كيف تسير المشاريع',
  'page.contact.directTitle': 'تواصل مباشر',
  'home.contactForm': 'نموذج التواصل',
  'home.email': 'البريد الإلكتروني',
  'home.preferEmail': 'تفضل البريد الإلكتروني؟',
  'home.history': 'السجل المهني، الأحدث أولًا',
  'home.promoted': 'ترقية',
  'trait.performance.title': 'الأداء أولًا',
  'trait.performance.body':
    'أستخدم ميزانيات الأداء وCore Web Vitals وأدلة المتصفح المقاسة طوال عملية التسليم.',
  'trait.accessibility.title': 'إتاحة افتراضية',
  'trait.accessibility.body':
    'توجّه HTML الدلالية والتنقل بلوحة المفاتيح والتركيز المرئي والمراجعة اليدوية بالتقنيات المساعدة عملية التنفيذ.',
  'trait.architecture.title': 'معمارية قابلة للتوسع',
  'trait.architecture.body':
    'مكتبات مكونات قابلة لإعادة الاستخدام ورموز تصميم وإدارة حالة واضحة يمكن للفرق امتلاكها على المدى الطويل.',
  'trait.fullstack.title': 'خبرة شاملة',
  'trait.fullstack.body':
    'واجهات خلفية FastAPI + PostgreSQL لمنصات كثيفة البيانات ولوحات تحكم فورية، مع مسؤولية كاملة من البداية إلى النهاية.',
  'expertise.frontend.title': 'هندسة الواجهات الأمامية',
  'expertise.frontend.body':
    'بناء واجهات SaaS قابلة للتوسع ولوحات تحكم مؤسسية وواجهات عالية الأداء: معمارية React وأنظمة المكونات وتحسين العرض والإتاحة منذ اليوم الأول.',
  'expertise.backend.title': 'الواجهة الخلفية وتكامل API',
  'expertise.backend.body':
    'بناء واجهات REST خفيفة وعالية الأداء باستخدام FastAPI وPostgreSQL لملكية كاملة لمنصات كثيفة البيانات ولوحات فورية ومعماريات API آمنة.',
  'expertise.design.title': 'أنظمة التصميم والأداء',
  'expertise.design.body':
    'إنشاء معماريات مكونات ورموز تصميم قابلة للتوسع تدعمها قياسات الأداء ومراجعة الإتاحة.',
  'experience.topsoe.title': 'مهندس برمجيات III',
  'experience.topsoe.b1':
    'أبني واجهات حديثة وأنيقة باستخدام React وTypeScript.',
  'experience.topsoe.b2': 'أقدم حالة واجهة متوقعة باستخدام Redux Toolkit.',
  'experience.topsoe.b3': 'أتعاون مع فرق متعددة التخصصات ضمن بيئة عمل هجينة.',
  'experience.cognizant.title': 'مساعد – المشاريع (مطوّر واجهات أمامية)',
  'experience.cognizant.b1':
    'طورت ميزات جديدة للوحة التحليلات الداخلية الخاصة بـ BMW Group باستخدام React.js وTypeScript وAG Grid وAnt Design.',
  'experience.cognizant.b2':
    'أنشأت عروض AG Grid كثيفة البيانات لمجموعات بيانات مؤسسية كبيرة ودمجت واجهات GraphQL وREST مع MongoDB، مع معالجة الحالات غير المتزامنة والتحميل والأخطاء.',
  'experience.cognizant.b3':
    'ضمنت التوافق بين المتصفحات والأجهزة وشاركت في دورات Agile ومراجعات الشيفرة مع الزملاء.',
  'experience.trueblue.title': 'مطور ويب للتنفيذ',
  'experience.trueblue.b1': 'نفذت تحديثات واجهة متجاوبة لتجارب الويب.',
  'experience.trueblue.b2': 'دمجت المكونات وضمنت سلوكًا متسقًا للواجهة.',
  'experience.mobilecoderz.senior': 'مطور واجهات أمامية أول',
  'experience.mobilecoderz.developer': 'مطور واجهات أمامية',
  'experience.mobilecoderz.senior.b1':
    'أنشأت تجارب واجهات أمامية حديثة باستخدام React وNext.js.',
  'experience.mobilecoderz.senior.b2':
    'تعاونت في تقديم الواجهات وتكامل المكونات.',
  'experience.mobilecoderz.developer.b1':
    'طورت واجهات متجاوبة ومكونات واجهة قابلة لإعادة الاستخدام.',
  'experience.mobilecoderz.developer.b2':
    'عملت عبر React وTypeScript وCSS الحديث.',
  'experience.swaragh.title': 'مطور واجهات مستخدم',
  'experience.swaragh.b1':
    'أنشأت مواقع وتطبيقات ويب متجاوبة ومتوافقة مع المتصفحات باستخدام HTML5 وCSS3 وJavaScript وjQuery وBootstrap وSass.',
  'experience.swaragh.b2': 'ساهمت في مراحل التصميم والتطوير والاختبار.',
  'action.contact': 'تواصل',
  'action.start': 'تواصل مع سوبراهات',
  'action.top': 'العودة للأعلى',
  'action.resume': 'تنزيل السيرة الذاتية',
  'action.resumeShort': 'تنزيل السيرة الذاتية',
  'page.about.eyebrow': 'نبذة عني',
  'page.about.title': 'التصميم من أجل الوضوح والسرعة والإتاحة',
  'page.about.philosophy': 'فلسفة التصميم',
  'page.about.glance': 'لمحة سريعة',
  'page.about.basedIn': 'الموقع',
  'page.skills.eyebrow': 'المهارات',
  'page.skills.title': 'التخصص في هندسة الواجهات الأمامية',
  'page.experience.eyebrow': 'الخبرة',
  'page.experience.title': 'ست سنوات في بناء الواجهات',
  'page.tools.eyebrow': 'الأدوات',
  'page.tools.title': 'أدوات العمل الأساسية',
  'home.toolsHeading': 'أدوات العمل الأساسية',
  'page.tools.intro':
    'هذه هي الأدوات التي أستخدمها أكثر من غيرها في عمل الواجهات الأمامية في بيئات الإنتاج. القائمة قصيرة عن قصد: أختار الأداة بعد فهم مهمة المستخدم وتدفق البيانات وحالات الخطأ وتكلفة الصيانة، لا لأنها جديدة.',
  'page.tools.group.languages.title': 'اللغات وأُطر العمل',
  'page.tools.group.languages.description':
    'أساس كل واجهة أبنيها: ترميز دلالي، ومكونات محددة الأنواع، وعرض على جانب الخادم والعميل.',
  'page.tools.group.data.title': 'الحالة والبيانات والتحقق',
  'page.tools.group.data.description':
    'حالة يمكن التنبؤ بها، وبيانات خادم مخزنة مؤقتًا، وعقود API محددة الأنواع للوحات البيانات الكثيفة.',
  'page.tools.group.styling.title': 'التنسيق وأنظمة التصميم',
  'page.tools.group.styling.description':
    'من تسليم التصميم إلى مكونات موثقة قابلة لإعادة الاستخدام.',
  'page.tools.group.backend.title': 'الخلفية وقواعد البيانات',
  'page.tools.group.backend.description':
    'لبناء ميزات full-stack إلى جانب الواجهة الأمامية.',
  'page.tools.group.design.title': 'التصميم والتوثيق',
  'page.tools.group.design.description': 'تسليم التصاميم وتوثيق المكونات.',
  'page.tools.group.design.practice':
    'تساعد ملفات التصميم وقصص المكونات على مراجعة الواجهات القابلة لإعادة الاستخدام بصورة متسقة.',
  'page.tools.group.workflow.title': 'التسليم وسير العمل',
  'page.tools.group.workflow.description':
    'التحكم في الإصدارات، وCI/CD، والتسليم عبر السحابة، والصياغة والمراجعة بمساعدة الذكاء الاصطناعي.',
  'page.tools.group.languages.practice':
    'عمليًا: واجهات React وTypeScript كثيفة البيانات في Topsoe، منها بوابة خدمة ذاتية مبنية باستخدام Next.js 16 وReact 19. وفي أدوار سابقة استخدمت HTML وCSS وJavaScript وReact لبناء واجهات متجاوبة تعمل عبر المتصفحات.',
  'page.tools.group.data.practice':
    'عمليًا: Redux Toolkit للواجهات كثيفة البيانات، وTanStack Query مع openapi-fetch لبيانات الخادم محددة الأنواع في بوابة الخدمة الذاتية المبنية بـ Next.js.',
  'page.tools.group.styling.practice':
    'عمليًا: تحويل المخططات الأولية (wireframes) إلى واجهات React وTypeScript متجاوبة، وبناء مكونات واجهة ومكتبات مكونات قابلة لإعادة الاستخدام.',
  'page.tools.group.backend.practice':
    'عمليًا: ميزات full-stack باستخدام Python وFastAPI وPostgreSQL وخدمات Azure، إضافة إلى تكاملات REST وواجهات API الخلفية في عدة أدوار.',
  'page.tools.group.workflow.practice':
    'عمليًا: العمل ضمن فرق Agile موزعة بين الهند والدنمارك والصين، مع CI/CD عبر Azure DevOps لبوابة الخدمة الذاتية.',
  'page.tools.closing': 'اطّلع على كيفية توظيف هذه الأدوات في دراسات الحالة.',
  'page.work.eyebrow': 'الأعمال',
  'page.work.title': 'مختارات من أعمال المنتجات الداخلية',
  'page.recommendations.eyebrow': 'التوصيات',
  'page.recommendations.title': 'ما يقوله المتعاونون',
  'page.services.eyebrow': 'الخدمات',
  'page.services.title': 'خدمات هندسة الواجهات الأمامية',
  'home.parkPhotoAlt':
    'سوبرابهات كومار يبتسم مرتديًا سترة منفوخة كحلية على تلة عشبية في حديقة، وخلفه أشجار شتوية عارية وأفق مدينة.',
  'home.parkPhotoCaption': 'بعيدًا عن لوحة المفاتيح',
  'globe.label':
    'كرة أرضية تُظهر التعاون عن بُعد من الهند مع فرق في أمريكا الشمالية وأوروبا والشرق الأوسط وآسيا والمحيط الهادئ',
  'globe.home': 'الهند',
  'worldMap.label':
    'خريطة العالم تُظهر التعاون من الهند مع فرق في الدنمارك والصين وألمانيا وأستراليا ونيوزيلندا',
  'worldMap.denmark': 'الدنمارك',
  'worldMap.china': 'الصين',
  'worldMap.germany': 'ألمانيا',
  'worldMap.australia': 'أستراليا',
  'worldMap.newZealand': 'نيوزيلندا',
  'page.services.lead':
    'خدمات مركزة لتحسين منتج React أو واجهة كثيفة البيانات أو نظام تصميم أو موقع ويب عام.',
  'page.nextjs.eyebrow': 'تطوير Next.js',
  'page.nextjs.title': 'وظّف مطوّر Next.js لمنتجك المبني على React',
  'page.nextjs.lead':
    'أبني تطبيقات Next.js وReact بلغة TypeScript وأراجعها. عملي الحالي مع Next.js هو بوابة خدمة ذاتية مبنية باستخدام Next.js 16 وReact 19 في Topsoe، سلّمناها مع فرق موزعة بين الهند والدنمارك والصين.',
  'page.nextjs.fact.nowLabel': 'الآن',
  'page.nextjs.fact.now': 'Next.js 16 وReact 19 في Topsoe',
  'page.nextjs.fact.dataLabel': 'بيانات الخادم',
  'page.nextjs.fact.data': 'TanStack Query وopenapi-fetch',
  'page.nextjs.fact.deliveryLabel': 'التسليم',
  'page.nextjs.fact.delivery': 'Azure DevOps CI/CD',
  'page.nextjs.fact.ossLabel': 'مفتوح المصدر',
  'page.nextjs.fact.oss': 'حزمتان لـ React، وكلتاهما جاهزة لـ App Router',
  'page.nextjs.factsLabel': 'لمحة سريعة',
  'page.nextjs.stackLabel': 'التقنيات',
  'page.nextjs.capsTitle': 'ما أتولّاه في تطبيق Next.js',
  'page.nextjs.capsLead':
    'خمسة أجزاء من مشروع Next.js أعمل عليها، ولكل منها الصفحة التي تعرضه.',
  'page.nextjs.cap.boundaries.title': 'الحدود بين الخادم والعميل',
  'page.nextjs.cap.boundaries.body':
    'تضع حزمي "use client" في نقطة دخول React ولا تقرأ المتصفح أثناء العرض، فيتطابق ناتج الخادم مع أول عرض للعميل.',
  'page.nextjs.cap.boundaries.link': 'دراسة حالة react-smart-copy',
  'page.nextjs.cap.data.title': 'بيانات خادم محددة الأنواع',
  'page.nextjs.cap.data.body':
    'في بوابة Topsoe، يحافظ TanStack Query وopenapi-fetch على أنواع بيانات الخادم من عقد الواجهة البرمجية حتى الشاشة.',
  'page.nextjs.cap.data.link': 'الدور في Topsoe',
  'page.nextjs.cap.responsiveness.title': 'سرعة الاستجابة وCore Web Vitals',
  'page.nextjs.cap.responsiveness.body':
    'تقسّم react-inp-chunker العمل الثقيل إلى أجزاء قصيرة، فتبقى النقرات والكتابة سريعة. تحمل خطافاتها "use client" ويمكن استيرادها من Server Components.',
  'page.nextjs.cap.responsiveness.link': 'دراسة حالة react-inp-chunker',
  'page.nextjs.cap.accessibility.title': 'إمكانية الوصول',
  'page.nextjs.cap.accessibility.body':
    'واجهات تُراجع وفق WCAG 2.2 AA، بمراجعة يدوية واختبارات مبنية على axe.',
  'page.nextjs.cap.accessibility.link': 'إمكانية الوصول في React',
  'page.nextjs.cap.delivery.title': 'التسليم ضمن فريق موزع',
  'page.nextjs.cap.delivery.body':
    'Azure DevOps CI/CD في بوابة الخدمة الذاتية، ضمن فرق Agile بين الهند والدنمارك والصين.',
  'page.nextjs.cap.delivery.link': 'الدور في Topsoe',
  'page.nextjs.proofTitle': 'مصدر كل ذلك',
  'page.nextjs.proofLead':
    'العمل الذي تستند إليه الصفحة، من الدور الحالي إلى المشاريع مفتوحة المصدر.',
  'page.nextjs.topsoe.title': 'بوابة الخدمة الذاتية في Topsoe',
  'page.nextjs.topsoe.body':
    'بوابة مبنية باستخدام Next.js 16 وReact 19، مع TanStack Query وopenapi-fetch لبيانات الخادم محددة الأنواع، وAzure DevOps CI/CD للتسليم.',
  'page.nextjs.topsoe.link': 'الدور في Topsoe',
  'page.nextjs.smartCopy.title': 'react-smart-copy في App Router',
  'page.nextjs.smartCopy.body':
    'تأتي نقطة دخول React في حزمة الحافظة مفتوحة المصدر التي أطوّرها مع "use client" ولا تصل إلى window أثناء العرض، فيتطابق عرض الخادم وأول عرض للعميل في Next.js.',
  'page.nextjs.smartCopy.link': 'دراسة حالة react-smart-copy',
  'page.nextjs.smartCopy.codeCaption':
    'من إعدادات البناء في react-smart-copy: يبدأ كل ملف دخول لـ React بـ "use client".',
  'page.nextjs.mobilecoderz.title': 'React وNext.js في MobileCoderz',
  'page.nextjs.mobilecoderz.body':
    'بصفتي مطوّر واجهات أمامية أول، سلّمت واجهات React وNext.js، وقدت مراجعات معمارية الواجهات الأمامية، ووجّهت المطورين المبتدئين.',
  'page.nextjs.mobilecoderz.link': 'الأدوار في MobileCoderz',
  'page.nextjs.faqTitle': 'أسئلة عن Next.js',
  'page.nextjs.faq.versions.q': 'ما إصدارات Next.js وReact التي تعمل بها الآن؟',
  'page.nextjs.faq.versions.a':
    'Next.js 16 وReact 19، في بوابة الخدمة الذاتية في Topsoe.',
  'page.nextjs.faq.appRouter.q': 'هل تعمل حزمك مفتوحة المصدر في App Router؟',
  'page.nextjs.faq.appRouter.a':
    'نعم. تضع react-smart-copy "use client" في نقطة دخول React ولا تقرأ window أثناء العرض. وتحمل خطافات react-inp-chunker أيضًا "use client" ويمكن استيرادها من Server Components.',
  'page.nextjs.faq.data.q': 'كيف تجلب بيانات الخادم في Next.js؟',
  'page.nextjs.faq.data.a':
    'في بوابة Topsoe، باستخدام TanStack Query وopenapi-fetch، فتبقى البيانات محددة الأنواع من عقد الواجهة البرمجية حتى المكوّن.',
  'page.nextjs.faq.teams.q': 'أين تقيم، ومع من تعمل؟',
  'page.nextjs.faq.teams.a':
    'في نويدا بالهند. فريقي الحالي موزع بين الهند والدنمارك والصين.',
  'page.nextjs.servicesNoteTitle': 'هل تعمل باستخدام Next.js؟',
  'page.nextjs.servicesNoteBody':
    'اطّلع على أعمال Next.js التي سلّمتها وعلى أجزاء مشروع Next.js التي أتولّاها.',
  'page.nextjs.servicesNoteLink': 'تطوير Next.js',
  'service.fit': 'مناسب لـ',
  'service.deliverables': 'المخرجات',
  'service.exclusions': 'غير مشمول',
  'service.duration': 'المدة',
  'page.faq.eyebrow': 'الأسئلة الشائعة',
  'page.faq.title': 'العمل معًا',
  'home.faqHeading': 'العمل معًا',
  'page.contact.eyebrow': 'تواصل',
  'page.contact.title': 'دعنا نناقش العمل',
  'page.accessibility.eyebrow': 'إمكانية الوصول',
  'page.accessibility.title': 'بيان إمكانية الوصول',
  'page.accessibility.commitment':
    'أريد أن يتمكن الجميع من قراءة هذا الموقع والتواصل معي، أيًّا كان الجهاز أو المتصفح أو التقنية المساعِدة التي يستخدمونها. الهدف هو المستوى AA من معايير WCAG 2.2.',
  'page.accessibility.inPlaceTitle': 'ما هو مطبَّق',
  'page.accessibility.inPlace.landmarks':
    'معالم دلالية وعنوان واحد من المستوى الأول في كل صفحة.',
  'page.accessibility.inPlace.focus':
    'رابط للانتقال مباشرة إلى المحتوى الرئيسي، ومؤشر تركيز واضح عند التنقل بلوحة المفاتيح.',
  'page.accessibility.inPlace.targets':
    'عناصر تحكم معنونة في النماذج، وعناصر تفاعلية تستوفي الحد الأدنى لحجم الهدف في WCAG 2.2 وهو 24 × 24 بكسل.',
  'page.accessibility.inPlace.motion': 'احترام تفضيل تقليل الحركة.',
  'page.accessibility.inPlace.contrast':
    'تباين ألوان مُتحقَّق منه في الوضعين الداكن والفاتح.',
  'page.accessibility.inPlace.rtl':
    'صفحات عربية بتخطيط من اليمين إلى اليسار، مع إبقاء الشيفرة من اليسار إلى اليمين.',
  'page.accessibility.inPlace.nojs': 'محتوى يبقى مقروءًا دون JavaScript.',
  'page.accessibility.inPlace.images': 'بدائل نصية للصور ذات المعنى.',
  'page.accessibility.inPlace.errors':
    'تُجمَع أخطاء النموذج في ملخص ينتقل إليه التركيز، مع رابط إلى كل حقل يحتاج إلى تصحيح.',
  'page.accessibility.inPlace.lang': 'تُعلن كل صفحة لغتها واتجاه نصها.',
  'page.accessibility.inPlace.forcedColors':
    'عناوين متدرجة الألوان تعود إلى ألوان نص النظام في وضع التباين العالي في Windows (وضع الألوان المفروضة).',
  'page.accessibility.scopeTitle': 'النطاق',
  'page.accessibility.scope':
    'يشمل هذا البيان موقع suprabhat-dev.com باللغات الإنجليزية والإسبانية والعربية، بما في ذلك المقالات ودراسات الحالة ونموذج التواصل.',
  'page.accessibility.testedTitle': 'آلية الاختبار',
  'page.accessibility.tested':
    'تعمل فحوص axe الآلية وفق WCAG 2.2 AA ضمن مجموعة الاختبارات الشاملة (end-to-end) مع كل تغيير قبل نشره، على ملفات تعريف متصفح لسطح المكتب والجوال، وتشمل صفحات بالوضع الفاتح وصفحات من اليمين إلى اليسار. كما تُجرى تدقيقات إمكانية الوصول في Lighthouse على الصفحات الرئيسية.',
  'page.accessibility.limitationsTitle': 'قيود معروفة',
  'page.accessibility.limitations.covers':
    'تحتوي صور أغلفة المقالات على نص إنجليزي في الصفحات الإسبانية والعربية؛ أما بدائلها النصية فمترجمة.',
  'page.accessibility.limitations.quotes':
    'تُقتبَس التوصيات بلغتها الإنجليزية الأصلية.',
  'page.accessibility.feedbackTitle': 'الملاحظات',
  'page.accessibility.reviewed': 'آخر مراجعة:',
  'page.accessibility.contact':
    'يبقى المحتوى مقروءًا وقابلًا للتنقل دون JavaScript. إذا واجهت عائقًا، راسل ',
  'page.privacy.eyebrow': 'الخصوصية',
  'page.privacy.title': 'خصوصية نموذج الاتصال',
  'page.privacy.body':
    'يحصي هذا الموقع الزيارات باستخدام Cloudflare Web Analytics، الذي لا يستخدم ملفات تعريف الارتباط ولا يتتبعك عبر المواقع. أثناء الكتابة تُحفظ الحقول الظاهرة في هذا المتصفح فقط حتى لا تضيع المسودة عند التحديث. عند الإرسال تُرسل الحقول بالبريد عبر Web3Forms ثم تُحذف المسودة المحلية.',
  'page.privacy.contact': 'لا تُدرج معلومات شخصية حساسة. يمكنك أيضًا مراسلة ',
  'page.blog.eyebrow': 'المقالات',
  'page.blog.latest': 'الأحدث',
  'page.blog.title': 'مقالات هندسة الواجهات الأمامية',
  'home.blogTitle': 'مقالات هندسة الواجهات الأمامية',
  'page.blog.lead':
    'أدلة عملية حول الواجهات المتاحة والأداء والمعمارية القابلة للصيانة وتقديم واجهات احترافية.',
  'blog.taxonomy.eyebrow': 'موضوع',
  'blog.taxonomy.title': 'مقالات عن {tag}',
  'blog.taxonomy.description':
    'مقالات في هندسة الواجهات الأمامية عن {tag}، تغطي الإرشادات العملية وقرارات التنفيذ وإمكانية الوصول والأداء وتقديم واجهات قابلة للصيانة.',
  'blog.taxonomy.allTopics': 'كل المواضيع',
  'blog.backToAll': 'كل المقالات',
  'blog.relatedEyebrow': 'اقرأ التالي',
  'blog.relatedTitle': 'مقالات واجهات أمامية ذات صلة',
  'blog.updated': 'آخر تحديث:',
  'blog.coverAlt': 'صورة غلاف المقال: {title}',
  'seo.articleImageAlt': '{title} — صورة غلاف المقال',
  'seo.caseStudyImageAlt': '{title} — بطاقة دراسة الحالة',
  'blog.readingTime': 'مدة القراءة: {duration}',
  'blog.share.title': 'شارك هذا المقال',
  'blog.share.x': 'شارك على X',
  'blog.share.linkedin': 'شارك على LinkedIn',
  'blog.share.linkLabel': 'رابط المقال',
  'blog.rss': 'اشترك عبر RSS',
  'blog.cta.eyebrow': 'اعمل معي',
  'blog.cta.title': 'هل تحتاج إلى تطبيق هذا على منتجك؟',
  'blog.cta.body':
    'أساعد فرق SaaS على إطلاق واجهات أمامية سريعة وسهلة الوصول باستخدام React وTypeScript. ابدأ بمكالمة استكشافية مجانية مدتها 15–20 دقيقة، ثم تتلقى عرضًا مكتوبًا خلال 2–3 أيام عمل.',
  'blog.cta.primary': 'اطلب مكالمة استكشافية مجانية',
  'blog.cta.service': 'خدمة ذات صلة: {service}',
  'page.notFound.title': 'هذه الصفحة غير موجودة',
  'page.notFound.body': 'ربما تغيّر العنوان أو لم تعد الصفحة موجودة.',
  'page.notFound.eyebrow': 'خطأ 404',
  'page.notFound.kicker': 'المسار غير موجود',
  'page.notFound.lead':
    'لم نعثر على هذا الرابط، لكن الموقع ما زال متاحًا. استخدم هذه المسارات السريعة للعودة إلى الأعمال أو المقالات أو الخدمات أو التواصل.',
  'page.notFound.primaryCta': 'العودة إلى الرئيسية',
  'page.notFound.secondaryCta': 'عرض دراسات الحالة',
  'page.notFound.tertiaryCta': 'تواصل معي',
  'page.notFound.actionsAria': 'إجراءات الاسترجاع',
  'page.notFound.panelTitle': 'مسارات مفيدة',
  'page.notFound.panelLead':
    'كل هذه الصفحات ثابتة، قابلة للزحف، مترجمة، ويمكن الوصول إليها دون JavaScript.',
  'page.notFound.homeLabel': 'الرئيسية',
  'page.notFound.homeBody': 'ملخص الملف الشخصي والتقنيات والخبرة وطرق التواصل.',
  'page.notFound.workLabel': 'دراسات الحالة',
  'page.notFound.workBody': 'قرارات وقيود ونتائج مشاريع الواجهة الأمامية.',
  'page.notFound.blogLabel': 'المقالات',
  'page.notFound.blogBody':
    'أدلة حول الأداء وإمكانية الوصول ومعمارية الواجهات.',
  'page.notFound.contactLabel': 'التواصل',
  'page.notFound.contactBody':
    'أرسل سياق المشروع أو تواصل عبر البريد الإلكتروني مباشرة.',
  'page.notFound.seoTitle': 'حالة الفهرسة',
  'page.notFound.seoBody':
    'تستخدم هذه الصفحة noindex، وتُستبعد من sitemap، وتحتفظ بروابط داخلية لمساعدة الأشخاص والزواحف على الوصول إلى المحتوى المفيد.',
  'footer.lead': 'مهندس واجهات أمامية أول يبني واجهات منتجات سريعة ومتاحة.',
  'footer.navigate': 'التنقل',
  'footer.siteLinks': 'روابط الموقع',
  'footer.more': 'المزيد',
  'footer.moreLinks': 'روابط إضافية',
  'footer.legal': 'قانوني',
  'footer.legalLinks': 'روابط قانونية',
  'footer.rss': 'خلاصة RSS',
  'footer.profiles': 'حسابات على منصات أخرى',
  'footer.preferredSource': 'أضف الموقع كمصدر مفضّل في Google',
  'carousel.previous': 'السابق',
  'carousel.next': 'التالي',
  'form.name': 'الاسم',
  'form.email': 'البريد الإلكتروني',
  'form.details': 'تفاصيل المشروع',
  'form.company': 'الشركة أو الفريق',
  'form.optional': 'اختياري',
  'form.projectType': 'نوع المشروع',
  'form.placeholderName': 'مثال: أحمد خالد',
  'form.placeholderEmail': 'you@company.com',
  'form.placeholderCompany': 'مثال: شركة أكمي للتحليلات',
  'form.chooseProjectType': 'اختر نوع المشروع',
  'form.chooseTimeline': 'اختر الجدول الزمني',
  'form.successTitle': 'تم إرسال الرسالة',
  'form.failureTitle': 'لم تُرسل الرسالة',
  'form.dismiss': 'إغلاق الإشعار',
  'form.toastRegion': 'الإشعارات',
  'form.projectProduct': 'مشروع واجهة React محدد',
  'form.projectDesignSystem': 'نظام تصميم',
  'form.projectPerformance': 'الأداء أو إمكانية الوصول',
  'form.projectConsulting': 'استشارة معمارية غير متزامنة',
  'form.projectOther': 'أخرى',
  'form.notSure': 'غير محدد بعد',
  'form.timeline': 'الجدول الزمني المطلوب',
  'form.timelineMonth': 'خلال شهر',
  'form.timelineQuarter': 'من شهر إلى ثلاثة أشهر',
  'form.timelineLater': 'أكثر من ثلاثة أشهر',
  'form.timelineExploring': 'استكشاف الخيارات',
  'form.messagePlaceholder': 'صف مشروعك أو سؤالك…',
  'form.send': 'إرسال الاستفسار',
  'form.unavailable': 'نموذج الاتصال غير متاح في هذه البيئة.',
  'form.emailSuprabhat': 'مراسلة سوبراهات',
  'form.errorName': 'أدخل اسمك.',
  'form.errorEmail': 'أدخل عنوان بريد إلكتروني صحيحًا.',
  'form.errorProjectType': 'اختر نوع المشروع.',
  'form.aboutYou': 'معلوماتك',
  'form.projectFit': 'ملاءمة المشروع',
  'form.projectBrief': 'موجز المشروع',
  'form.draftSaved': 'تم حفظ المسودة على هذا الجهاز',
  'form.draftRestored': 'تمت استعادة المسودة من هذا الجهاز',
  'form.projectWebsite': 'تصميم وتطوير المواقع',
  'form.qualificationNote': 'أرفق الأهداف والمتطلبات التقنية والجدول الزمني.',
  'form.recruiterRoute':
    'هل أنت مسؤول توظيف في شركة؟ تجاوز نموذج المشروع وتواصل معي عبر',
  'form.errorTimeline': 'اختر جدولًا زمنيًا.',
  'form.errorMessage': 'أخبرني عن المشروع.',
  'form.errorSummary': 'راجع الحقول المحددة.',
  'form.unconfigured':
    'نموذج التواصل غير مُعد بعد. يرجى إرسال بريد إلكتروني مباشرةً.',
  'form.sending': 'جارٍ الإرسال...',
  'form.success': 'تم إرسال الرسالة. شكرًا لمشاركة تفاصيل المشروع.',
  'form.failure': 'حدث خطأ ما. يرجى إرسال بريد إلكتروني مباشرةً.',
  'form.networkError': 'خطأ في الشبكة. يرجى إرسال بريد إلكتروني مباشرةً.',
  'faq.services.q': 'ما الخدمات التي تقدمها؟',
  'faq.services.a':
    'أبني مواقع وتطبيقات واجهات أمامية سريعة ومتاحة، بما في ذلك هندسة UI وأنظمة التصميم وتحسين الأداء وتطوير React/Next.js.',
  'faq.remote.q': 'هل تقبل العمل الدولي أو عن بُعد؟',
  'faq.remote.a':
    'نعم. أتعاون عن بُعد مع فرق حول العالم عبر تحديثات غير متزامنة ومعالم مشتركة وتتبع واضح للتقدم.',
  'faq.timeline.q': 'ما هو الجدول الزمني المعتاد؟',
  'faq.timeline.a':
    'يعتمد الجدول الزمني على التعقيد، لكن معظم الصفحات المقصودة تستغرق من أسبوع إلى أسبوعين، والمواقع أو التطبيقات متعددة الصفحات من ثلاثة إلى ستة أسابيع.',
  'faq.start.q': 'كيف نبدأ التعاون؟',
  'faq.start.a':
    'أرسل ملخصًا عبر نموذج الاتصال وسأرد بالخطوات التالية وخيارات الجدول الزمني ومقترح تفصيلي.',
  'work.focusAreas': 'مجالات التركيز',
  'caseStudy.read': 'قراءة دراسة الحالة',
  'caseStudy.projectProof': 'إثبات المشروع',
  'caseStudy.breadcrumb': 'مسار دراسة الحالة',
  'caseStudy.snapshot': 'ملخص المشروع',
  'caseStudy.toc': 'في هذه الصفحة',
  'caseStudy.confidentiality': 'ملاحظة السرية',
  'caseStudy.outcomes': 'النتائج',
  'caseStudy.nextSteps': 'الخطوات التالية',
  'caseStudy.relatedServices': 'الخدمات ذات الصلة',
  'caseStudy.backToWork': 'العودة إلى الأعمال',
  'caseStudy.contactCta': 'ناقش مشروعًا مشابهًا',
  'tool.category.language': 'لغة',
  'tool.category.frontend': 'واجهة أمامية',
  'tool.category.state': 'حالة',
  'tool.category.runtime': 'تشغيل',
  'tool.category.design': 'تصميم',
  'tool.category.styling': 'تنسيق',
  'tool.category.devops': 'DevOps',
  'tool.category.ai': 'ذكاء اصطناعي',
  'tool.category.testing': 'اختبار',
  'tool.category.cloud': 'سحابة',
  'tool.category.backend': 'خلفية',
  'tool.category.database': 'قاعدة بيانات',
  'tool.category.tool': 'أداة',
  'schema.serviceName': 'Suprabhat Kumar - خدمات هندسة الواجهات الأمامية',
  'schema.serviceDescription':
    'تطوير واجهات SaaS، وهندسة واجهات لوحات البيانات، وتحسين الأداء، وأنظمة التصميم، وتنفيذ React/Next.js، وتكامل FastAPI، وواجهات تركّز على إمكانية الوصول.',
  'schema.worldwide': 'عالميًا',
};

const translations: Record<Exclude<Locale, 'en'>, Translations> = { es, ar };

const isMessageKey = (key: string): key is MessageKey => Object.hasOwn(en, key);

export function t(locale: Locale, key: MessageKey): string;
export function t(locale: Locale, key: DataMessageKey, english: string): string;
export function t(
  locale: Locale,
  key: MessageKey | DataMessageKey,
  english = '',
): string {
  if (locale === 'en') return isMessageKey(key) ? en[key] : english;
  return translations[locale][key] ?? english;
}
