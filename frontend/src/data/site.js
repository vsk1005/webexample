// Centralized brand/site data
export const COMPANY = {
  name: "VIGSHAKRI",
  tagline: "IT Training, Software Development & Consultancy",
  founded: 2000,
  phone: "+603-6092 5709",
  hotline: "+6012-685 3582",
  email: "info@vigshakri.com",
  website: "www.vigshakri.com",
  offices: [
    {
      label: "Head Office",
      lines: [
        "Unit 568-9-27, 9th Floor,",
        "Kompleks Mutiara, Jalan Ipoh,",
        "51200 Kuala Lumpur, Malaysia.",
      ],
    },
    {
      label: "Branch",
      lines: [
        "1005 Block Selasih,",
        "Taman Tun Teja,",
        "48000 Rawang, Selangor, Malaysia.",
      ],
    },
  ],
};

export const STATS = [
  { value: "25+", label: "Years of Excellence" },
  { value: "10,000+", label: "Professionals Trained" },
  { value: "200+", label: "Corporate Clients" },
  { value: "150+", label: "Training Programs" },
];

export const CLIENTS = [
  "Tenaga Nasional",
  "University Malaya",
  "Sabah ICT",
  "Credit Collection Seremban",
  "Koperasi TNB",
  "FloraParadise",
  "Petronas",
  "CIMB Group",
  "Maybank",
  "Telekom Malaysia",
];

export const SERVICES = [
  {
    title: "IT Training",
    desc: "HRD Corp claimable corporate training across 150+ programs from AI to Cybersecurity.",
    icon: "GraduationCap",
  },
  {
    title: "Software Development",
    desc: "Bespoke enterprise applications, integrations, and platform engineering on time, in budget.",
    icon: "Code2",
  },
  {
    title: "IT Consultancy",
    desc: "Independent, impartial advice that helps you maximize technology investment and ROI.",
    icon: "Lightbulb",
  },
  {
    title: "Project Management",
    desc: "Disciplined delivery of complex IT projects with seasoned project managers.",
    icon: "ListChecks",
  },
];

// Highlighted hot-demand programs
export const FEATURED_PROGRAMS = [
  {
    title: "Generative AI & LLMs",
    blurb: "Build with ChatGPT, Claude, Gemini. Prompt engineering, RAG, fine-tuning.",
    tag: "Hot",
    duration: "3–5 days",
    icon: "Sparkles",
  },
  {
    title: "Machine Learning & AI",
    blurb: "ML fundamentals, MLOps, neural networks, applied AI for enterprise.",
    tag: "Trending",
    duration: "4–5 days",
    icon: "BrainCircuit",
  },
  {
    title: "Data Science with Python",
    blurb: "Python, Pandas, NumPy, Scikit-learn, visualization & real datasets.",
    tag: "Most Demand",
    duration: "5 days",
    icon: "ChartLine",
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    blurb: "Network security, firewalls, IDS/IPS, ethical hacking, countermeasures.",
    tag: "In-Demand",
    duration: "5 days",
    icon: "ShieldCheck",
  },
  {
    title: "Cloud & DevOps",
    blurb: "Kubernetes, Docker, Serverless, CI/CD pipelines for modern delivery.",
    tag: "Hot",
    duration: "4 days",
    icon: "CloudCog",
  },
  {
    title: "Power BI & Power Platform",
    blurb: "Power BI, Power Apps, Power Automate — Microsoft business intelligence.",
    tag: "Popular",
    duration: "3 days",
    icon: "BarChart3",
  },
  {
    title: "Python Programming",
    blurb: "From beginner to advanced Python, scripting, automation, web & data.",
    tag: "Foundation",
    duration: "3–5 days",
    icon: "Terminal",
  },
  {
    title: "Internet of Things (IoT)",
    blurb: "Device sensors, robotics, AI + IoT, Arduino, Raspberry Pi labs.",
    tag: "Emerging",
    duration: "4 days",
    icon: "Cpu",
  },
];

export const CATALOG = [
  {
    category: "Artificial Intelligence",
    items: [
      "AI Fundamentals",
      "Generative AI & LLMs",
      "Machine Learning",
      "Prompt Engineering",
      "AI Model Fine-Tuning",
      "MLOps",
      "Reinforcement Learning",
      "Natural Language Processing",
      "Neural Networks",
      "AI Robotics",
    ],
  },
  {
    category: "Data Science",
    items: [
      "Big Data",
      "Statistics for Data Science",
      "Python for Data Science",
      "R for Data Science",
      "Hadoop Ecosystem",
      "Data Ethics & Laws",
    ],
  },
  {
    category: "Programming",
    items: [
      "Python",
      "R",
      "Java SE / Java EE",
      "PHP / Laravel",
      "JavaScript / Angular",
      "Android & iOS",
      "C / C++ / C#",
      "VB.Net / .NET",
    ],
  },
  {
    category: "Cloud & Virtualization",
    items: [
      "Kubernetes",
      "Docker",
      "Serverless Architecture",
      "VMware",
      "Hyper-V / AppV",
      "VirtualBox",
      "Thin Client Computing",
    ],
  },
  {
    category: "Cybersecurity",
    items: [
      "Information Security",
      "Network Security",
      "Ethical Hacking",
      "Firewalls & IDS/IPS",
      "Countermeasures",
      "CompTIA Security+",
    ],
  },
  {
    category: "Microsoft Stack",
    items: [
      "Power BI",
      "Power Apps",
      "Power Automate",
      "Excel Advanced & VBA",
      "Active Directory",
      "Windows Server",
      "SharePoint",
      "SQL Server",
      "Office 365",
    ],
  },
  {
    category: "Databases",
    items: ["Oracle", "MS SQL Server", "MySQL", "PostgreSQL", "MongoDB", "SQLite"],
  },
  {
    category: "Networking",
    items: [
      "Cisco CCNA / CCNP",
      "5G Fundamentals",
      "Edge Computing",
      "IoT Security",
      "CompTIA Network+",
      "Voice & Transmission",
    ],
  },
  {
    category: "Linux & Open Source",
    items: ["RedHat", "Ubuntu", "CentOS", "Debian", "SuSE", "FreeBSD", "LPI"],
  },
  {
    category: "Multimedia & Web",
    items: [
      "Adobe Creative Suite",
      "Autodesk",
      "HTML5 & CSS3",
      "JS Frameworks",
      "Web Design & Dev",
    ],
  },
  {
    category: "IoT & Emerging Tech",
    items: [
      "Arduino",
      "Raspberry Pi",
      "Device Sensors",
      "Robotics Control",
      "AI + IoT",
    ],
  },
  {
    category: "Customized Training",
    items: [
      "Tailored Bootcamps",
      "Train-the-Trainer",
      "Executive Workshops",
      "Non-IT Skills",
      "On-site Programs",
    ],
  },
];

export const USPS = [
  {
    title: "HRD Corp Claimable",
    desc: "Registered and claimable training provider — 100% subsidy eligible for Malaysian employers.",
    icon: "BadgeCheck",
  },
  {
    title: "Industry-Expert Trainers",
    desc: "Practitioners with 15+ years on-the-ground experience, not just academics.",
    icon: "UserCog",
  },
  {
    title: "Hands-On Labs",
    desc: "Every program is project-based with real datasets, real code, real systems.",
    icon: "Wrench",
  },
  {
    title: "Customizable Curriculum",
    desc: "We tailor every program to your team's exact role, stack, and outcomes.",
    icon: "Settings2",
  },
  {
    title: "25+ Years of Trust",
    desc: "Delivering since 2000 to government, GLCs, banks, telcos and universities.",
    icon: "Award",
  },
  {
    title: "Multi-Mode Delivery",
    desc: "On-site, virtual instructor-led, classroom, hybrid — your way, your time.",
    icon: "MonitorPlay",
  },
];

export const MODES = [
  {
    title: "Corporate On-Site",
    desc: "We deliver at your office for groups of 8–30.",
    icon: "Building2",
  },
  {
    title: "Virtual Instructor-Led",
    desc: "Live online classes via Zoom / Teams with labs.",
    icon: "Video",
  },
  {
    title: "Classroom Public Run",
    desc: "Scheduled public batches in Kuala Lumpur.",
    icon: "School",
  },
  {
    title: "Custom Bootcamp",
    desc: "Multi-week intensive programs for your team.",
    icon: "Rocket",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Excellent service. We are very satisfied with your service. Thank you, VIGSHAKRI.",
    author: "Koperasi Tenaga Nasional",
    role: "Cooperative — Energy Sector",
  },
  {
    quote:
      "The CCS System is exactly what we needed. Delivered on point and on time.",
    author: "Credit Collection Seremban",
    role: "CEO",
  },
  {
    quote:
      "We will definitely engage them again. They gave us a much deeper understanding of Android development.",
    author: "University Malaya",
    role: "Students of UM",
  },
  {
    quote: "Excellent instructor. We learned Java with real passion.",
    author: "FloraParadise",
    role: "Engineering Team Lead",
  },
  {
    quote: "The participants truly enjoyed and benefited from the training.",
    author: "Sabah ICT",
    role: "Government — Sabah State",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Consultation",
    desc: "We listen, audit your team's skill gap, and recommend a path forward.",
  },
  {
    step: "02",
    title: "Customization",
    desc: "We tailor curriculum, exercises and outcomes to your business goals.",
  },
  {
    step: "03",
    title: "Delivery",
    desc: "Hands-on labs led by senior practitioners, on-site or virtually.",
  },
  {
    step: "04",
    title: "Assessment",
    desc: "Pre/post evaluations, project review and certification.",
  },
  {
    step: "05",
    title: "Post-Training Support",
    desc: "30-day Q&A access, refreshers and follow-up coaching.",
  },
];
