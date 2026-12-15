// Edit your details here. Components read everything from this file.
export const profile = {
  name: "Jubairiyath Misriya",
  short: "Jubairiyath",
  role: "Full Stack Developer (MERN)",
  from: { code: "COK", city: "Kerala, India" },
  to: { code: "DXB", city: "Dubai, UAE" },
  status: "Immediately available",
  based: "Al Qusais, Dubai",
  email: "sothujubi@gmail.com",
  phone: "+971 56 133 3523",
  github: "https://github.com/jubi-stack",
  linkedin: "https://www.linkedin.com/in/jubairiyath-misriya",
  resume: "/resume.pdf",
  intro:
    "I build and deploy MERN stack web apps with REST APIs, JWT login and online payments. I'm in Dubai now and looking for a developer, QA or technical support role with a UAE team.",
  about: [
    "I'm a Full Stack Developer with hands-on experience delivering 3 production-ready web applications using MongoDB, Express.js, React.js and Node.js.",
    "I work across the full software development lifecycle, from gathering requirements to testing and deployment, and I'm comfortable in Agile teams using Git and GitHub.",
    "I hold a BCA degree and certifications in MERN and Python Full Stack development.",
  ],
  facts: [
    ["Based in", "Al Qusais, Dubai, UAE"],
    ["Availability", "Immediately available"],
    ["Visa", "Indian passport holder, ready to apply for a UAE employment visa on offer"],
    ["Looking for", "Developer, QA or technical support role"],
  ],
  languages: "English (professional), Malayalam (native), Hindi (conversational)",
};

export const skillGroups = [
  { title: "Languages", items: ["JavaScript (ES6+)", "Python", "HTML5", "CSS3"] },
  { title: "Frameworks", items: ["React.js", "Node.js", "Express.js", "Bootstrap 5"] },
  { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  { title: "Tools and practice", items: ["Git", "GitHub", "VS Code", "Postman", "Agile", "Scrum", "SDLC", "MVC"] },
];

export const experience = [
  {
    role: "Full Stack Developer Trainee (MERN)",
    org: "Luminar Technolab, Kerala",
    when: "Oct 2024 to Apr 2025",
    points: [
      "Designed, built and deployed 3 full-stack web apps with React.js, Node.js, Express.js and MongoDB, fully responsive on mobile.",
      "Built REST APIs for authentication, product listing, search and bookings, and tested every endpoint in Postman.",
      "Worked in an Agile team: feature branches, pull requests and peer code reviews on GitHub.",
    ],
  },
  {
    role: "Python Full Stack Developer Trainee",
    org: "Soften Technologies, Kerala",
    when: "Nov 2022 to Apr 2023",
    points: [
      "Built web app modules with Python, HTML, CSS and JavaScript, connecting the front end to the back end.",
      "Took part in the full SDLC: requirements, development, testing, debugging and deployment support.",
      "Designed interfaces for a clinic management system that simplified appointment booking and patient data for non-technical staff.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  school: "University of Calicut, Kerala, India",
  when: "2019 to 2022",
  certs: [
    ["MERN Stack Development", "Luminar Technolab, 2025"],
    ["Python Full Stack Development", "Soften Technologies, 2023"],
  ],
};

export const projects = [
  {
    name: "Camera Gadget Rental Platform",
    type: "Full stack",
    color: "#e3b04b",
    text: "An end-to-end rental platform with product listing, search and filters, user login and booking management. Razorpay payments confirm bookings in real time. REST APIs are documented and MongoDB queries are optimised.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Vercel"],
    live: "https://camera-front-seven.vercel.app/",
  },
  {
    name: "Hospital Management System",
    type: "Full stack",
    color: "#7fd1b9",
    text: "A multi-module clinic system covering patient records, appointment scheduling and billing, with full CRUD. Tested end to end for stable, accurate data handling.",
    tech: ["Python", "HTML5", "CSS3", "JavaScript", "SQLite"],
  },
  {
    name: "Dirham Desk",
    type: "Front end",
    color: "#f0907a",
    text: "A responsive front-end web app built with React and deployed on Vercel.",
    tech: ["React.js", "JavaScript", "CSS3"],
    live: "https://dirham-desk-app.vercel.app/",
  },
  {
    name: "Ruchi Kerala Food",
    type: "Front end",
    color: "#b9a6f0",
    text: "A front-end website for Kerala food, designed to be clean and easy to browse on any screen.",
    tech: ["React.js", "JavaScript", "CSS3"],
    live: "https://ruchi-kerala-food.vercel.app/",
  },
];
