export const stack = {
  frontend: [
    "HTML/CSS/JS",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind",
    "React Native",
    "Expo",
    "WordPress",
  ],
  backend: [
    "Python",
    "SQL",
    "PostgreSQL (NeonDB)",
    "MySQL",
    "Firebase",
    "Vercel",
    "Google Cloud",
  ],
  ai: ["Gemini API", "Claude", "ChatGPT", "Cursor", "GitHub Copilot"],
  tools: [
    "Git/GitHub",
    "Figma",
    "Canva",
    "Linear",
    "Jira",
    "Trello",
    "Postman",
    "Selenium",
  ],
  data: ["Looker Studio", "Power BI", "Google Sheets"],
};

export const certificates = [
  {
    title: "GeeksforGeeks × Google for Developers: Build with AI Agent Builder Camp",
    desc: "Built an AI research paper summarizer & Q&A tool using the Gemini API, React, Python, and Postman.",
    img: "airesearch.png",
  },
  {
    title: "INSIDE LVMH Certificate (Creation & Branding, Operations & Supply Chain)",
    desc: "Learned luxury brand strategy, data-driven clienteling, supply chain traceability, and digital transformation.",
    img: "LVMH.png",
  },
  {
    title: "Certificate of Internship Completion — Castle and Key Real Estate",
    desc: "Modernized WordPress web presence, UI/UX, and digital property merchandising for UAE residential and off-plan real estate.",
    img: "internship.png",
  },
  {
    title: "BCG: Digital Transformation Job Simulation",
    desc: "Applied customer journey mapping, segmented messaging, A/B pilot analysis, and Agile sprint planning in Trello.",
    img: "digitaltransformation.png",
  },
];

export const projects = [
  {
    desc: `This project was developed based on the official Next.js tutorial to establish a solid understanding of the framework.
The default data visualization approach from the tutorial was replaced with a custom setup using Google Looker Studio.
NeonDB was connected directly to Looker Studio to enable real-time data visualization within the dashboard.
The project is hosted on Vercel and can be `,
    projectLinkText: "viewed here.",
    projectUrl: "https://finboard-nextjs.vercel.app/dashboard",
    name: "Financial Dashboard",
    lang: "Looker Studio, Nextjs, Vercel, Neon Serverless DB",
    img: "/financedashboard.png",
  },
  {
    desc: `Android app for discovering and tracking local cats. Users can pin cat sightings with photos and tags, while others can comment,
update, and add images. The app features a social section for posts, comments, and saved content, plus an article hub for helpful
cat-related resources. The Cat Walk feature generates walking routes based on nearby cat sightings. Admin controls are managed 
via Jet Admin.`,
    name: "PurrGO - Location based mobile app",
    lang: "React Native, Firebase, Expo, EAS, Google Cloud, Cloudinary, Jet Admin",
    img: "/purrgo.png",
  },
  {
    desc: `Developed a fully responsive website by following Jonas Schmedtmann’s Responsive Websites with HTML and CSS course on Udemy. 
The project involved learning and applying essential design and development principles, including how to plan and sketch layouts, 
structure content with semantic HTML, and style components using modern CSS techniques such as Flexbox and Grid. 
The course also emphasized the importance of testing, performance optimization, and accessibility, all of which were 
incorporated into the final website build.`,
    name: "Omnifood",
    lang: "HTML, CSS, Javascript",
    img: "/omnifood.png",
  },
  {
    desc: `Built a tool with React and Python that uses the Gemini API to summarize research papers and answer users' questions about them as part of the Google MENA × GeeksforGeeks Build with AI program. API requests and responses were tested and validated in Postman.`,
    name: "AI Research Paper Summarizer and Q&A Tool",
    lang: "React, Python, Gemini API, Postman",
    img: "/researchsum.png",
  },
  {
    desc: `Built a lightweight API with FastAPI that fetches a webpage and converts it to a PDF, making it easier to extract and feed web content into other projects and AI workflows.`,
    name: "Webpage-to-PDF API",
    lang: "Python, FastAPI",
    img: "/webpage-to-pdf.png",
  },
  {
    desc: `Built a mobile web app (PWA) during a guided workshop hosted by Waleed Arshad at Deriv, Business Bay that scans English and Arabic business cards using Gemini 2.5 Flash with structured JSON output and client-side image resizing. Implemented a mini-CRM in browser localStorage with search, Hot/Warm/Cold lead tags, AI-written follow-up drafts for WhatsApp, email, and LinkedIn, plus CSV and vCard exports. Added offline support via a service worker and deployed to Firebase Hosting using the Google Antigravity AI coding IDE.`,
    name: "AI Business Card Scanner",
    lang: "Gemini 2.5 Flash, Firebase, PWA",
    img: "/BusinessCard.png",
  },
  {
    desc: `Completed a digital transformation simulation focused on designing a new app to help a hypothetical client, CoffeeCo, combat declining sales. Conducted market research on emerging F&B engagement trends, analyzed customer pain point data to recommend which issue to solve, and prioritized app features using Trello to structure an agile project management plan.`,
    name: "BCG Digital Transformation Job Simulation (Forage)",
    lang: "Trello",
    img: "/bcg.png",
  },
];