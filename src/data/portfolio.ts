export const personalInfo = {
  name: "Sufyan",
  headline: "I build at the intersection of AI/ML, offensive security, and UI/UX design.",
  subhead: "CSE (AI/ML) Student @ JG University '28 · Developer · Designer",
  email: "sufyanbahauddin12@gmail.com",
  location: "Ahmedabad, Gujarat, India",
  availability: "Open to opportunities",
  socials: {
    github: "https://github.com/ItzSufyan79",
    instagram: "https://www.instagram.com/sufyan.exe_/",
    linkedin: "https://www.linkedin.com/in/sufyan-bahauddin/",
    twitter: "https://x.com/_SUFYAN_79_",
  },
}

export const techStack = [
  "Python", "React", "Tailwind CSS", "Vercel", 
  "Figma", "Framer", "Kali Linux", "Arch Linux", "BlackArch",
  "Nmap", "Metasploit", "Aircrack-ng", "Google Colab",
  "Scikit-learn", "GitHub", "Proton VPN"
]

export const stats = [
  { value: 4, suffix: "", label: "Core Disciplines" },
  { value: 5, suffix: "+", label: "Active Projects" },
  { value: 15, suffix: "+", label: "Technologies" },
  { value: 28, suffix: "'", label: "Class of" },
]

export const achievements = [
  { metric: "ML", label: "Model Optimization", detail: "Resolved majority class traps in healthcare models" },
  { metric: "4", label: "OS Lab Setup", detail: "Custom bare-metal security testing environment" },
  { metric: "1st", label: "E-Commerce Launch", detail: "Deployed goodieboxstore.online" },
  { metric: "UI/UX", label: "System Design", detail: "End-to-end Chat-to-Commerce architecture" },
]

export const skills = [
  { category: "AI / ML", level: 90, items: ["Python", "Google Colab", "Data Visualization", "Model Training", "Heatmap Analysis"] },
  { category: "Frontend", level: 88, items: ["React", "Tailwind CSS", "Vercel", "Web Interfaces"] },
  { category: "Design", level: 92, items: ["Figma", "Framer", "Glassmorphism", "Affinity Mapping", "Sketching"] },
  { category: "Security", level: 85, items: ["Offensive Security", "Kali Linux", "Network Recon", "Vulnerability Testing"] },
]

export const process = [
  { step: "01", title: "Map", desc: "Understand the user journey through affinity mapping and structural planning before touching any code." },
  { step: "02", title: "Design", desc: "Craft clean, standard interfaces utilizing glassmorphism and modern UI/UX principles in Figma and Framer." },
  { step: "03", title: "Develop", desc: "Build scalable pipelines and applications using React, Tailwind CSS, and Python integrations." },
  { step: "04", title: "Secure", desc: "Test environments rigorously against vulnerabilities using industry-standard offensive security tools." },
]

export const testimonial = {
  quote: "Sufyan brings a rare combination of offensive security knowledge and front-end design sensibility. He builds systems that are both resilient and visually engaging.",
  author: "Collaborator / Mentor", // Update as needed
  context: "Project collaboration",
}

export const principles = [
  {
    number: "01",
    title: "Security by default",
    desc: "Whether building a chat-to-commerce system or a web app, I architect environments where offensive security principles inform the defensive foundation.",
  },
  {
    number: "02",
    title: "Grounded aesthetics",
    desc: "I favor clean, normal environments over exaggerated luxury. My design work leans into structured, practical aesthetics like glassmorphism that serve the user first.",
  },
  {
    number: "03",
    title: "Continuous experimentation",
    desc: "From training bone fracture detection models to configuring multi-OS bare-metal labs, I learn by building, breaking, and refining complex systems.",
  },
  {
    number: "04",
    title: "Community focus",
    desc: "Technology is meant to be shared. I actively document and distribute new AI features, tech insights, and project launches to student communities.",
  },
]

export interface Project {
  title: string
  slug: string
  desc: string
  longDesc?: string
  tags: string[]
  category: string
  accent: string
  icon: string
  image: string
  links?: {
    github?: string
    demo?: string
  }
  highlights?: string[]
}

export const projects: Project[] = [
  {
    title: "The Icarus Forge",
    slug: "icarus-forge",
    desc: "An autonomous DevSecOps pipeline integrating AI agents with offensive security tools. Automated hosting built on React, Tailwind CSS, and Vercel.",
    longDesc: "A fully autonomous DevSecOps pipeline that integrates AI agents with offensive security tools to create a self-healing infrastructure. Built with React, Tailwind CSS, and deployed on Vercel, it continuously monitors, tests, and remediates security vulnerabilities without human intervention.",
    tags: ["React", "Tailwind", "DevSecOps", "Vercel"],
    category: "Security · Engineering",
    accent: "#FF3E66",
    icon: "shield",
    image: "/Mock-ups/1.svg",
    highlights: ["AI-powered threat detection", "Self-healing infrastructure", "Continuous security monitoring"],
  },
  {
    title: "Trust Bridge",
    slug: "trust-bridge",
    desc: "A Chat-to-Commerce system designed to convert unstructured messages into verified transactions, complete with a membership backend and UX affinity maps.",
    longDesc: "A Chat-to-Commerce platform that bridges the gap between casual conversation and verified transactions. Features a membership backend, UX affinity mapping, and seamless payment integration. Designed to convert unstructured social messages into secure, trackable purchases.",
    tags: ["UX Design", "Figma", "System Architecture", "Commerce"],
    category: "Design · Engineering",
    accent: "#7C5CFC",
    icon: "grid",
    image: "/Mock-ups/2.svg",
    highlights: ["Chat-to-commerce conversion", "Membership backend", "UX affinity mapping"],
  },
  {
    title: "Bone Fracture Detection",
    slug: "bone-fracture-detection",
    desc: "Machine learning model built in Python and Google Colab to detect bone fractures, featuring custom heatmap visualizations and strategies to counter majority class traps.",
    longDesc: "A machine learning model developed in Python and Google Colab that detects bone fractures from medical imaging. Features custom heatmap visualizations for interpretability and advanced strategies to counter majority class traps in imbalanced medical datasets.",
    tags: ["Python", "Machine Learning", "Colab", "Healthcare AI"],
    category: "AI/ML",
    accent: "#00D4AA",
    icon: "infinity",
    image: "/Mock-ups/3.svg",
    highlights: ["Custom heatmap visualization", "Majority class trap solutions", "Medical imaging AI"],
  },
  {
    title: "Mythology Lab Environment",
    slug: "mythology-lab",
    desc: "Customized 4-OS Plug and Play laboratory built on bare metal for security testing: Hades (Kali), Icarus (Arch Linux), Erebus (BlackArch), and Athena (Fedora).",
    longDesc: "A custom-built 4-OS bare-metal laboratory designed for offensive security testing. Features four themed environments — Hades (Kali Linux), Icarus (Arch Linux), Erebus (BlackArch), and Athena (Fedora) — each optimized for different security testing disciplines.",
    tags: ["Linux", "Offensive Security", "SysAdmin", "Networking"],
    category: "Security · Infrastructure",
    accent: "#FF6B35",
    icon: "target",
    image: "/Mock-ups/4.svg",
    highlights: ["4-OS bare-metal setup", "Security testing optimization", "Custom networking configuration"],
  },
  {
    title: "Codeblitz",
    slug: "codeblitz",
    desc: "An active community platform curating and sharing the latest artificial intelligence features, tools, and technical resources tailored for students.",
    longDesc: "A community-driven platform that curates and shares the latest AI features, tools, and technical resources. Focused on making cutting-edge AI accessible to students through engaging visual content, carousels, and curated learning paths.",
    tags: ["Community", "Content Creation", "AI Trends", "Branding"],
    category: "Media · Education",
    accent: "#E54B4B",
    icon: "sparkle",
    image: "/Mock-ups/5.svg",
    highlights: ["AI resource curation", "Student community focus", "Visual content strategy"],
  },
  {
    title: "Goodiebox Store",
    slug: "goodiebox-store",
    desc: "End-to-end launch and management of an independent e-commerce storefront (goodieboxstore.online), handling both technical deployment and order processing.",
    longDesc: "A full e-commerce operation from the ground up — from technical deployment and infrastructure setup to order processing, promotional content, and customer management. Running independently at goodieboxstore.online.",
    tags: ["E-Commerce", "Web Deployment", "Operations"],
    category: "Web · Commerce",
    accent: "#F9A826",
    icon: "file",
    image: "/Mock-ups/6.svg",
    links: { demo: "https://goodieboxstore.online" },
    highlights: ["End-to-end e-commerce", "Order fulfillment", "Digital marketing"],
  },
  {
    title: "Auto Captions",
    slug: "auto-captions",
    desc: "Upload a video and get AI-generated captions burned directly into the frames — ready for Instagram. Powered by Groq Whisper and FFmpeg WASM.",
    longDesc: "A browser-based tool that transcribes videos using Groq's Whisper API and burns the subtitles into the video frames using FFmpeg WASM — no server-side processing needed. Upload a video, get captions generated, and download the captioned file directly from the browser.",
    tags: ["React", "Next.js", "FFmpeg WASM", "Groq", "Whisper"],
    category: "AI/ML · Web",
    accent: "#00D4AA",
    icon: "captions",
    image: "/Mock-ups/7.svg",
    links: {
      github: "https://github.com/ItzSufyan79/auto-captions",
      demo: "https://auto-captions-six.vercel.app/",
    },
    highlights: ["Client-side AI transcription", "Browser-based video processing", "No server-side dependencies"],
  },
]

export const experience = [
  {
    role: "Computer Science Engineering Student",
    company: "JG University",
    period: "Class of '28",
    desc: "Pursuing a specialization in AI/ML while actively developing independent projects in DevSecOps, frontend architecture, and machine learning.",
  },
  {
    role: "Founder & Creator",
    company: "Codeblitz",
    period: "Ongoing",
    desc: "Managing a technical community platform focused on delivering AI and software engineering updates to students through engaging visual carousels and design assets.",
  },
  {
    role: "Independent Developer",
    company: "Goodiebox Store",
    period: "2026 — Present",
    desc: "Launched and currently operating goodieboxstore.online, managing digital infrastructure, promotional content, and order fulfillment.",
  },
  {
    role: "Security & Systems Researcher",
    company: "Independent Lab",
    period: "Ongoing",
    desc: "Architecting multi-OS environments and autonomous pipelines (The Icarus Forge) to test offensive security tools like Metasploit and Nmap.",
  },
]