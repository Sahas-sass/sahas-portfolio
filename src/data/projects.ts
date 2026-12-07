export interface Project {
  id: string;
  title: string;
  category: "tech" | "design";
  shortDesc: string;
  fullDesc: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
}

export const projectsData: Project[] = [
  {
    id: "swiftdrop",
    title: "SwiftDrop",
    category: "tech",
    shortDesc: "10-module Enterprise Courier & Parcel Delivery Platform across Web, Mobile, and Cloud Microservices.",
    fullDesc: "Built as part of IN3101 Enterprise Application Development at the Faculty of Information Technology, University of Moratuwa (Group 13 – Team Nexio), SwiftDrop is an end-to-end logistics orchestration ecosystem tailored for the Sri Lankan delivery landscape across Web, Mobile, and Cloud Microservices.\n\nThe platform enforces strict Identity & RBAC Security via Supabase Auth, Google OAuth, and multi-role access controls (Customer, Courier, Merchant, Dispatcher, Admin) with staff approval workflows. Customers benefit from a server-side volumetric LKR pricing engine, real-time WebSocket GPS tracking, order history, and printable receipts, paired with a React Native / Expo 51 mobile app for live parcel tracking, courier manifests, camera Proof-of-Delivery (PoD), and push notifications.\n\nMy core focus was Fleet Dispatch & Service Configuration—engineering the unassigned parcel command center, live courier workload balancing with vehicle capacity guards, dynamic zone and surge rate configuration, merchant approvals, and AI smart dispatch matching. The ecosystem is rounded out by a Merchant B2B Portal with bulk order injection, API key rotation, HMAC-SHA256 signed webhooks with Dead-Letter Queue (DLQ) replay, RabbitMQ event notifications, operational SLA analytics, Gemini AI dispatch assistance, and Docker/Kubernetes microservice manifests.",
    techStack: ["Next.js 16", "React Native", "Expo 51", "Node.js", "WebSockets", "Supabase", "RabbitMQ", "Gemini AI", "Docker", "Kubernetes"],
    features: [
      "Fleet Dispatch Command Center with workload balancing & AI smart matching",
      "Dynamic LKR volumetric pricing engine & live WebSocket GPS tracking",
      "RBAC security with Supabase Auth, Google OAuth & staff approval workflows",
      "React Native / Expo 51 Client & Courier app with camera PoD & push alerts",
      "Merchant B2B API with HMAC-SHA256 webhooks, DLQ replay & RabbitMQ events",
      "Gemini-powered dispatch assistance & containerized Docker/Kubernetes microservices"
    ],
    liveUrl: "https://swiftdrop-livid.vercel.app/",
    githubUrl: "https://github.com/yasindugunasekara/SWIFTDROP",
    imageUrl: "/projects/swiftdrop.png"
  },
  {
    id: "vendorpulse",
    title: "VendorPulse",
    category: "tech",
    shortDesc: "Early-warning system that predicts street-vendor cash-flow collapse 24–72 hours ahead and dispatches bridge capital first.",
    fullDesc: "VendorPulse is an early-warning platform built by Team Nexio for the ModelX 2.0 Finals. Informal vendors in Colombo live on a daily cash cycle, and a flash flood, bus strike or road closure can empty a market for days, pushing vendors toward money-lenders charging 10–20% a week. VendorPulse moves NGO field coordinators from recovery to prevention by forecasting which of five market zones (Pettah, Fort, Maligawatta, Maradana, Kollupitiya) are likely to collapse over the next three trading days, explaining why, and sizing the zero-interest bridge capital needed.\n\nA four-layer pipeline ingests live rain forecasts (OpenWeatherMap with Open-Meteo fallback) and Sri Lankan news feeds, extracts disruptions, routes and severity with a rule-based NLP extractor, and feeds 10 engineered features into a multi-task neural network with a shared encoder and two heads: a quantile head (P50 / P90 foot-traffic drop) and a collapse-probability head. On the held-out period the network reached 99.8% accuracy, 100% recall and an F1 of 0.988, far ahead of naive persistence and ARIMA baselines, and captures compounding risk such as rain coinciding with a bus strike.\n\nWeights are exported to NumPy for a PyTorch-free FastAPI service hosted on Render with a Supabase PostgreSQL backend (row-level security, PBKDF2-hashed accounts, rate limiting). Coordinators use an Expo (React Native) mobile app with a live OpenStreetMap threat map, per-zone explanations, offline caching, CRITICAL alerts and an auditable Authorized → Dispatched → Completed dispatch workflow.",
    techStack: ["Python", "PyTorch", "NumPy", "FastAPI", "React Native", "Expo", "Supabase", "PostgreSQL", "Render"],
    features: [
      "Multi-task neural network forecasting collapse probability and P50 / P90 traffic drop per zone",
      "Live weather and Sri Lankan news ingestion with rule-based NLP disruption extraction",
      "Counterfactual explanations showing each signal's impact on risk in points",
      "Automatic bridge-capital sizing per vendor for HIGH RISK and CRITICAL zones",
      "Expo mobile app with OpenStreetMap threat map, offline cache and CRITICAL alerts",
      "Auditable dispatch workflow backed by FastAPI, Supabase RLS and secure auth"
    ],
    githubUrl: "https://github.com/Sahas-sass/VendorPulse",
    imageUrl: "/projects/vendorpulse.png"
  },
  {
    id: "waypoint",
    title: "Waypoint",
    category: "tech",
    shortDesc: "Enterprise logistics & predictive routing system built with MILP solvers and LightGBM.",
    fullDesc: "Waypoint is an enterprise-grade logistics and predictive routing operating system engineered for Tech-Triathlon 2026 (organized by Rootcode) by Team Nexio. Designed to tackle severe supply chain bottlenecks, multi-temperature cold chain compliance, and peak-day fleet shortages, Waypoint orchestrates real-time freight workflows across four specialized operational roles.\n\nThe system integrates an intelligent Data Engine featuring 5-Fold cross-validated LightGBM machine learning models (ROC-AUC 0.9763) for demand and risk forecasting, paired with a 0-1 Mixed Integer Linear Programming (MILP) solver implemented via PuLP and CBC Solver that resolved severe peak-day fleet shortages with 0 validator errors.\n\nThe frontend command center is built on Next.js 16 App Router and Tailwind CSS v4, backed by Node.js, WebSockets (Socket.io), and Supabase / PostgreSQL utilizing Row Level Security (RLS) and custom database RPCs. For edge field execution, the driver fleet utilizes an offline-first React Native / Expo application with local SQLite caching, digital signatures, photo proof-of-delivery (POD) capture, and background synchronization.",
    techStack: ["Next.js 16", "React Native", "Expo", "Python", "LightGBM", "PuLP / MILP", "Node.js", "Socket.io", "Supabase", "PostgreSQL"],
    features: [
      "0-1 Mixed Integer Linear Programming (MILP) fleet solver via PuLP",
      "5-Fold cross-validated LightGBM predictive engine (ROC-AUC 0.9763)",
      "Multi-constraint Dispatcher Hub with live GPS tracking & temperature compliance",
      "Offline-first mobile Driver app with SQLite caching & photo POD capture",
      "LIFO reverse-stop loading sequence verification and vehicle sealing",
      "Store Manager order portal with strict 16:00 cutoff validation"
    ],
    githubUrl: "https://github.com/Sahas-sass/Nexio_Waypoint",
    imageUrl: "/projects/waypoint.png"
  },
  {
    id: "hashguard",
    title: "HashGuard (Sevana)",
    category: "tech",
    shortDesc: "Privacy-first digital safety companion & evidence vault for victims of online harms.",
    fullDesc: "HashGuard (Sevana) is an Android-first, privacy-first digital safety companion engineered to support individuals affected by image-based abuse and digital threats. Built with an offline-first philosophy, HashGuard ensures sensitive media never leaves the user's device, upholding absolute digital privacy and dignity.\n\nThe system features a secure Evidence Vault that computes tamper-evident cryptographic SHA-256 digital fingerprints for incident logs and media, enabling users to generate verifiable PDF incident reports without exposing raw sensitive files. Incident photos are encrypted on-device using AES-256-GCM, backed by a SQLCipher encrypted database and protected by biometric authentication, auto-lock mechanisms, and a discreet decoy Emergency PIN.\n\nHashGuard also integrates an on-device, rule-based multilingual Threat Assistant (supporting Sinhala, Tamil, and English) to identify predatory patterns and extortion warning signs. A companion partner dashboard built with Vite and React allows authorized organizations to review aggregated, anonymized trends to coordinate support safely.",
    techStack: ["React Native", "Expo SDK 58", "TypeScript", "SQLCipher", "AES-256-GCM", "Zustand", "Vite", "React"],
    features: [
      "Offline-first Digital Evidence Vault with SHA-256 fingerprinting",
      "Local on-device AES-256-GCM and SQLCipher database encryption",
      "Rule-based multilingual Threat Assistant (Sinhala, Tamil, English)",
      "Discreet panic safeguards: Decoy Emergency PIN & Shake-to-Exit",
      "Tamper-evident verifiable PDF case report exporting",
      "Companion web portal for anonymized partner trend analytics"
    ],
    githubUrl: "https://github.com/Sahas-sass/HashGuard",
    imageUrl: "/projects/hashguard.png"
  },
  
  
  {
    id: "relaymesh",
    title: "RelayMesh",
    category: "tech",
    shortDesc: "Decentralized offline-first disaster response & emergency mesh network.",
    fullDesc: "RelayMesh is an autonomous, offline-first disaster response ecosystem designed for catastrophic events where traditional cellular and power grids fail. It establishes an ad-hoc peer-to-peer mesh network over Bluetooth Low Energy (BLE) and Wi-Fi Direct.\n\nBuilt with a React Native and Expo edge, it utilizes Delay-Tolerant Networking (DTN) and Store-and-Forward routing to transmit life-saving SOS beacons, encrypted communications, and spatial hazard updates. \n\nThe central backend is powered by high-throughput Golang and PostgreSQL/PostGIS, synchronizing multi-hop data whenever a node discovers an internet gateway. This provides emergency dispatchers with real-time spatial awareness via a React-based Incident Command Dashboard.",
    techStack: ["React Native", "Go", "PostgreSQL", "PostGIS", "TypeScript", "TweetNaCl"],
    features: [
      "BLE Mesh Network with Store-and-Forward Routing",
      "One-Tap Emergency SOS with START Medical Triage",
      "End-to-End Encrypted (E2EE) Zero-Knowledge Messaging",
      "Offline Spatial Vector Mapping & Hazards Sync"
    ],
    githubUrl: "https://github.com/Chamalka-heshi/RelayMesh",
    imageUrl: "/projects/relaymesh.png"
  },
  {
    id: "ceynoa",
    title: "CEYNOA",
    category: "tech",
    shortDesc: "Scalable cloud storage and file-sharing platform engineered for professionals.",
    fullDesc: "I recently developed CEYNOA, a scalable cloud storage and file-sharing platform engineered for professionals managing large digital assets. The system operates on a distributed client-server architecture. The presentation layer uses React and React Native, communicating via RESTful APIs and WebSockets to a Django backend, with PostgreSQL for relational data.\n\nLarge file payloads are routed to DigitalOcean Spaces for active object storage and AWS S3 Glacier for lifecycle archival. My technical focus was architecting the communication layer, event-driven background logic, and user scheduling infrastructure.\n\nBuilding these modules provided extensive exposure to complex React state management, third-party API integration, and event-driven backend design patterns in a production-like environment.",
    techStack: ["React", "React Native", "Django", "PostgreSQL", "WebSockets", "AWS S3"],
    features: [
      "Event-Driven Architecture to track system milestones",
      "Automated Email Engine using the Resend API",
      "Real-Time Global Notifications via dynamic state management",
      "Interactive Calendar & Scheduling module"
    ],
    liveUrl: "https://software-project-storage-solution.vercel.app/",
    githubUrl: "https://github.com/chirath1231/Software-Project-Storage-Solution",
    imageUrl: "/projects/ceynoa.png"
  },
  {
    id: "locus",
    title: "LOCUS",
    category: "tech",
    shortDesc: "Neuro-Symbolic BGP Telemetry & Automated Defense platform.",
    fullDesc: "The internet's core routing protocol (BGP) is notoriously vulnerable to route leaks and malicious hijacks. I built LOCUS as a closed-loop architecture that doesn't just monitor global traffic, but actively defends against anomalies in real-time.\n\nThe system utilizes a high-speed Go daemon tapping into the RIPE RIS Live firehose, feeding a dual-layer 'Neuro-Symbolic' engine. The Neuro layer uses an Unsupervised Machine Learning model (Isolation Forest) to flag statistical anomalies, while the Symbolic layer queries a Neo4j graph database to verify if the physical Autonomous System (AS) path is topologically possible.\n\nWhen a threat is verified, the FastAPI Python backend autonomously executes commands against a virtualized FRRouting network gateway to inject BGP blackholes. The entire Dockerized pipeline streams live telemetry via WebSockets into a dark-mode Next.js dashboard.",
    techStack: ["Go", "Python", "FastAPI", "Next.js", "Neo4j", "Scikit-Learn", "Docker", "WebSockets"],
    features: [
      "High-speed BGP ingestion engine with strict connection pooling",
      "Machine Learning anomaly detection via 60-sec sliding windows",
      "Symbolic topology verification using Neo4j Graph Database",
      "Automated network defense and blackholing via FRRouting",
      "Real-time telemetry and incident tracking dashboard"
    ],
    githubUrl: "https://github.com/Sahas-sass/LOCUS",
    imageUrl: "/projects/locus.png"
  },
  {
    id: "agrointel",
    title: "AgroIntel",
    category: "tech",
    shortDesc: "AI-powered crop disease detection platform for farmers.",
    fullDesc: "Crop diseases cause massive harvest losses every year. My goal was to build a tool that gives every farmer an \"expert in their pocket.\" By simply uploading a photo of a leaf, AgroIntel identifies diseases instantly and provides localized treatment plans.\n\nTo bring this vision to life, I utilized a modern, high-performance stack: React.js and Tailwind CSS for a highly responsive UI, communicating with a Python and FastAPI backend engineered for sub-2-second rapid API performance.\n\nThe core intelligence relies on TensorFlow/Keras with a custom-trained MobileNetV2 model to handle the computer vision tasks. This project challenged me to integrate complex Deep Learning models with a seamless web experience, successfully leveraging technology for social good.",
    techStack: ["React.js", "Tailwind CSS", "Framer Motion", "Python", "FastAPI", "TensorFlow", "SQLite"],
    features: [
      "Instant AI Diagnosis for 38+ plant diseases with 95% accuracy",
      "Generates actionable, eco-friendly treatment recommendations",
      "Sub-2-second real-time processing via FastAPI",
      "Secure User System with full authentication flows"
    ],
    githubUrl: "https://github.com/Sahas-sass/AgroIntel",
    imageUrl: "/projects/agrointel.png"
  },
  
  {
    id: "deltas",
    title: "DELTAS",
    category: "tech",
    shortDesc: "A Next-Gen Personal Growth & Habit Tracking Platform.",
    fullDesc: "DELTAS is a comprehensive productivity application designed to help users track tasks, build habits, and visualize long-term goals—all wrapped in a modern, gamified interface.\n\nBuilding this challenged me to dive deep into Next.js server/client components and complex state management. The frontend utilizes Next.js 14 App Router and Tailwind CSS v4, featuring a sleek glassmorphism and dark mode aesthetic.\n\nOn the backend, it leverages Firebase for secure authentication and Firestore for database management, integrated with Recharts to deliver interactive data analytics and visual streak tracking.",
    techStack: ["Next.js 14", "React.js", "Tailwind CSS", "Firebase", "Firestore", "Recharts"],
    features: [
      "Secure custom Authentication flow with Firebase",
      "Gamification XP and Leveling system",
      "Visual streak tracking for daily progress",
      "Interactive charts for habit consistency",
      "Dynamic progress bars for long-term targets"
    ],
    githubUrl: "https://github.com/Sahas-sass/Deltas",
    imageUrl: "/projects/deltas.png"
  },
  {
    id: "glucovision",
    title: "GlucoVision AI",
    category: "tech",
    shortDesc: "AI-driven vascular health monitoring from retinal scans.",
    fullDesc: "Managing chronic conditions requires actionable insight. I built GlucoVision to bridge the gap between complex clinical lab analytics and accessible AI diagnostics, providing a centralized, secure platform for proactive health management.\n\nThe core features include RetinaEngine AI, a custom-built deep learning bridge (ResNet50) that analyzes retinal scans for early signs of vascular damage, and ReportParser OCR, an intelligent parsing system that extracts critical HbA1c metrics from physical lab documents.\n\nThis project represents my commitment to healthcare innovation, utilizing Next.js, FastAPI, PyTorch, and Supabase to create a tool that is as intuitive as it is powerful.",
    techStack: ["Next.js", "Tailwind CSS", "FastAPI", "PyTorch", "Torchvision", "Supabase"],
    features: [
      "RetinaEngine AI (ResNet50) for retinal scan analysis",
      "ReportParser OCR for extracting physical lab metrics",
      "Unified Health Analytics precision-tracking dashboard",
      "Secure Medical Cloud for patient privacy"
    ],
    githubUrl: "https://github.com/Sahas-sass/glucovision-ai",
    imageUrl: "/projects/glucovision.png"
  },
  {
    id: "reconboard",
    title: "ReconBoard",
    category: "tech",
    shortDesc: "Fully automated, full-stack job hunting intelligence pipeline.",
    fullDesc: "Job hunting is inefficient, so I engineered a solution to automate it. I built ReconBoard—a fully automated, full-stack intelligence pipeline that hunts for entry-level engineering roles while I sleep.\n\nThe Engine utilizes Python and Playwright as a headless browser to target high-value tech companies daily. It actively filters out Senior/Managerial roles and matches positions against my specific tech stack. Validated targets are pushed into a PostgreSQL database (Supabase) with unique constraints to ensure zero duplicates.\n\nThe Next.js Command Center features a dark-themed, glassmorphism UI with an interactive drag-and-drop Kanban board with optimistic UI updates, allowing me to seamlessly track my active application pipeline.",
    techStack: ["Next.js", "TypeScript", "Python", "Playwright", "Supabase", "GitHub Actions"],
    features: [
      "Automated Python + Playwright headless browser scraper",
      "Intelligent DOM logic to filter seniority and stack",
      "PostgreSQL Vault with zero-duplicate constraints",
      "Interactive drag-and-drop Kanban board UI"
    ],
    githubUrl: "https://github.com/Sahas-sass/recon-board",
    imageUrl: "/projects/reconboard.png"
  },
  {
    id: "resqai",
    title: "ResQAI",
    category: "tech",
    shortDesc: "An Intelligent Emergency Response System for rapid AI-powered assistance.",
    fullDesc: "When seconds count, seamless communication is critical. I built ResQAI as a full-stack platform featuring a mobile app for citizens and responders, paired with a web-based Command Center for dispatchers to bridge the gap between citizens in crisis and rapid assistance.\n\nThe platform enables instant citizen SOS triggers with pinpoint GPS locations and live media. It automatically assigns verified professionals based on real-time proximity and skills.\n\nThe Web Dashboard was built with Next.js 16 and Turbopack, while the Mobile App utilizes React Native and Expo Router. The entire system is backed by Supabase for secure authentication and real-time database syncing.",
    techStack: ["Next.js 16", "React Native", "Expo", "Supabase", "PostgreSQL", "Turbopack"],
    features: [
      "Instant Citizen SOS with pinpoint GPS and live media",
      "Smart Responder Dispatch based on real-time proximity",
      "Command Overview centralized live tracking map",
      "Predictive AI Analytics for resource allocation"
    ],
    liveUrl: "https://res-qai-web.vercel.app/",
    githubUrl: "https://github.com/Sahas-sass/ResQAI-web",
    imageUrl: "/projects/resqai.png"
  },
  {
    id: "swastham",
    title: "Swastham",
    category: "tech",
    shortDesc: "Holistic Wellness & E-Commerce Platform for Ayurvedic healthcare.",
    fullDesc: "Designed and developed a comprehensive full-stack web application to digitize Ayurvedic healthcare services. The platform serves as an e-commerce store for organic remedies and a management system for yoga classes and doctor consultations.\n\nThe Dynamic E-Commerce Architecture was built using MongoDB and features real-time product filtering and server-side rendering (SSR) for optimal performance. A unique Smart Consultation Engine parses patient intake workflows and initiates structured WhatsApp consultations.\n\nLeveraging Next.js 15 App Router and Tailwind CSS, the platform ensures fast load times, accessible UI/UX, and includes a Custom Admin Dashboard for complete inventory and scheduling management.",
    techStack: ["Next.js 15", "TypeScript", "MongoDB", "Tailwind CSS", "REST APIs"],
    features: [
      "Dynamic E-Commerce Architecture with SSR",
      "Smart Consultation Engine via WhatsApp integration",
      "Custom Admin Dashboard (CMS) for inventory management",
      "Symptom parsing patient intake workflow"
    ],
    liveUrl: "https://swastham-store.vercel.app/",
    githubUrl: "https://github.com/Sahas-sass/swastham-store",
    imageUrl: "/projects/swastham.png"
  },
  {
    id: "sweet-surrender",
    title: "Sweet Surrender",
    category: "tech",
    shortDesc: "Full-Stack Web Development Project – Bakery E-Commerce Website.",
    fullDesc: "As part of a university module, our team developed a fully functional e-commerce website for a bakery, combining modern web technologies with real-world features.\n\nWe designed a responsive interface with Next.js, featuring a product catalogue, secure user authentication, and a dynamic shopping cart. The backend logic and API development were handled by Laravel, backed by a structured MySQL database.\n\nThe platform includes PayHere integration for secure online transactions and an intelligent item recommendation system based on user preferences. This collaborative project enhanced my skills in full-stack integration and version control.",
    techStack: ["Next.js", "Laravel", "MySQL", "PayHere"],
    features: [
      "Secure User Authentication and Login System",
      "Dynamic Shopping Cart with real-time updates",
      "Payment Gateway Integration via PayHere",
      "Item Recommendation System based on preferences"
    ],
    githubUrl: "https://github.com/chirath1231/sweet-surrender",
    imageUrl: "/projects/sweetsurrender.png"
  },
  {
    id: "tasker",
    title: "Tasker",
    category: "tech",
    shortDesc: "Smart Rail-Operated Robot for Automated Material Delivery.",
    fullDesc: "As part of our first-year hardware project, my team and I developed Tasker, an automated rail-mounted robot designed to optimize material handling in garment factories by securely delivering materials directly to workstations.\n\nThe robot moves along a fixed rail, equipped with six electromagnetic lockers. Workers authenticate via RFID, enter item details on a keypad, and receive items instantly. The system integrates an ESP32 with a Node.js and React.js web dashboard for supervisors to monitor real-time requests.\n\nThis project combined hardware, software, and IoT to address a real-world industrial challenge, providing hands-on experience in PCB design, automation, and safety sensor integration.",
    techStack: ["Arduino", "ESP32", "Node.js", "React.js", "RFID", "IoT"],
    features: [
      "RFID-based secure access and smart lockers",
      "IoT integration with React.js web dashboard",
      "Real-time transaction logging (user, item, timestamp)",
      "Safety overrides with ultrasonic sensors and rotary encoders"
    ],
    imageUrl: "/projects/tasker.png"
  },
  {
    id: "yieldsync",
    title: "YieldSync",
    category: "tech",
    shortDesc: "AI-powered agricultural consultant supporting multiple native languages.",
    fullDesc: "Farmers often lack immediate access to expert agronomy advice, real-time market data, or accurate weather forecasts in their native languages. To help solve this, I engineered a highly responsive AI agent capable of communicating fluently in Sinhala, Tamil, and English.\n\nThe system features real-time crop disease diagnosis, live weather forecasting, and market price tracking via custom tool-calling powered by the Llama-3.3-70b-versatile model. The backend utilizes Python and FastAPI via the AgentKernel framework, while the frontend is built with Next.js.\n\nThis required navigating complex CORS security policies and mastering function-calling so the LLM could execute native Python code for real-time data fetching.",
    techStack: ["Next.js", "React", "Python", "FastAPI", "AgentKernel", "Llama-3"],
    features: [
      "Real-time crop disease diagnosis",
      "Live weather and market price tracking via custom tool-calling",
      "Dynamic session management for continuous context",
      "Multilingual fluency in Sinhala, Tamil, and English"
    ],
    liveUrl: "https://agent-kernel-ihmesvsat-sahas-projects-ff6ca18c.vercel.app/",
    githubUrl: "https://github.com/Sahas-sass/agent-kernel/tree/develop/use-cases",
    imageUrl: "/projects/yieldsync.png"
  },
  {
    id: "fotoframez",
    title: "FotoFramez",
    category: "design",
    shortDesc: "UI/UX Case Study for a photoshoot location booking platform.",
    fullDesc: "FotoFramez is a photoshoot location booking platform designed to connect photographers, content creators, and brands with curated indoor and outdoor shooting spaces.\n\nThe primary objective was to design a visual-first and trustworthy platform that simplifies booking for creators while enabling hosts to list and manage their spaces efficiently. Project highlights include brand identity design, location discovery flow, host onboarding, and a booking/payment interface.\n\nThis project strengthened my skills in product thinking, UX structure, visual hierarchy, and marketplace-based design systems.",
    techStack: ["UI/UX Design", "Figma", "Brand Identity", "Wireframing"],
    features: [
      "Brand identity and logo design",
      "Location discovery and filtering flow",
      "Host onboarding and place listing flow",
      "Booking and payment interface"
    ],
    liveUrl: "https://www.behance.net/gallery/241749023/FotoFramez-UIUX-Design-Case-Study",
    imageUrl: "/projects/fotoframez.png"
  }
];