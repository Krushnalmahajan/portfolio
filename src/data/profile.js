// ============================================================
//  EDIT THIS FILE ONLY — every section of the site reads from
//  here. You should not need to touch any component to
//  personalize the portfolio.
// ============================================================

export const profile = {
  name: "Krushnal Mahajan",
  role: "Java Full Stack Developer",
  tagline: "React | Spring Boot | MySQL",
  subtext: "Completed PG-DAC at CDAC ACTS, Pune",
  location: "Pune, Maharashtra, India",

  // Put your photo at public/assets/profile.jpg (square image, min 500x500px)
  photo: "/assets/photo.jpg",

  // Put your resume PDF at public/assets/resume.pdfss
  resumeUrl: "/assets/Krushnal_resume.pdf",

  about: {
    intro:
      "I'm a Computer Engineering graduate from University of Mumbai and completed PG-DAC at CDAC ACTS, Pune, building strong fundamentals in Java full stack development. I enjoy turning ideas into working products using React on the frontend and Spring Boot on the backend.",
    goal: "Looking for a Software Engineer role where I can apply my full-stack skills and keep growing as a developer.",
    strengths: ["Problem Solving", "Quick Learner", "Team Collaboration", "Ownership"],
    languagesKnown: ["English", "Hindi", "Marathi"],
    interests: ["Coding", "System Design", "Content Creation"],
  },

  // Education timeline — order: oldest to most recent
  education: [
    {
      degree: "B.E. Computer Engineering",
      institute: "Saraswati College of Engineering kharghar, Navi Mumbai",
      duration: "2021 – 2025",
      score: "CGPA: 8.08",
    },
    {
      degree: "PG-DAC (Post Graduate Diploma in Advanced Computing)",
      institute: "CDAC ACTS, Pune",
      duration: "2025 – 2026",
      score: "Completed",
    },
  ],

  skills: {
    Programming: ["Java", "JavaScript", "C++", "SQL"],
    Frontend: ["HTML", "CSS", "React", "Tailwind CSS"],
    Backend: ["Spring Boot", "REST API"],
    Database: ["MySQL"],
    Tools: ["Git", "GitHub", "VS Code", "Postman"],
  },

  // Add as many projects as you like — currently set up for your one project
  projects: [
    {
      name: "AgriFlux",
      description:
        "AI-powered agriculture e-commerce platform that helps farmers purchase agricultural products while providing weather insights and farming assistance.",
      features: [
        "AI chatbot provides farming guidance and crop-related assistance",
        "Secure full-stack application with JWT authentication and REST APIs",
        "Responsive React dashboard with product management, cart, orders, and online payments",
      ],
      tech: ["React", "Spring Boot", "MySQL"],
      image: "/assets/projects/AgriFlux.png", // add a screenshot here
      github: "https://github.com/Krushnalmahajan/AgriFlux",
       demo: "https://agriflux-frontend.onrender.com",
    },
    {
      name: "News Website",
      description:
        "A responsive news website that displays the latest articles by category with search functionality and a modern user interface.",
      features: [
        "Category-based news browsing with dynamic article cards",
  "Keyword search to quickly find relevant news articles",
  "Responsive design optimized for desktop, tablet, and mobile devices"

      ],
      tech: ["HTML", "CSS", "JS"],
      image: "/assets/projects/newsweb.png", // add a screenshot here
      github: "https://github.com/Krushnalmahajan/NEWS-WEBSITE",
      // demo: "---"
    },
  ],

  // Certificates: type can be "image" or "pdf".
  // Drop files into public/certificates/ and reference them here.
  certificates: [
    {
      title: "Computer Engineer Degree",
      issuer: "Professor",
      file: "/certificates/degree.jpeg",
      type: "image",
    },
    {
      title: "Web Developement Training and Internship",
      issuer: "Acmegrade pvt ltd ",
      file: "/certificates/training.jpeg",
      type: "image",
    },
    {
      title: "Avishkar",
      issuer: "SCOE",
      file: "/certificates/Avishkar.jpg",
      type: "image",
    },
       {
      title: "Full Stack Web Developement Workshop",
      issuer: "Rudrastra WelFare Foundation",
      file: "/certificates/rudrastra.png",
      type: "image",
    },

     {
      title: "Hackthon Participant",
      issuer: "VPPCOE Mumbai",
      file: "/certificates/hackthon.jpeg",
      type: "image",
     },
      {
      title: "ICMPT",
      issuer: "SCOE Kharghar",
      file: "/certificates/icmpt.jpg",
      type: "image",
      }
  ],

  // ---- Contact & social links — replace every placeholder below ----
  contact: {
    email: "krushnalmahajan19@gmail.com",
    phone: "+91 8698931617", // shown as a normal contact number
    whatsapp: "https://wa.me/918698931617", // use full number with country code, no + or spaces
  },

  social: {
    github: "https://github.com/Krushnalmahajan",
    linkedin: "https://www.linkedin.com/in/krushnalmahajan/",
    leetcode: "https://leetcode.com/u/krushnal_mahajan/",
    medium: "https://medium.com/@@krushnalmahajan19",
    instagram:"https://www.instagram.com/krushnal.mahajan_/",
    facebook: "https://www.facebook.com/krushnal.mahajan.733",
  },

  // EmailJS credentials for the contact form (see README for setup steps)
  // emailjs: {
  //   serviceId: "YOUR_EMAILJS_SERVICE_ID",
  //   templateId: "YOUR_EMAILJS_TEMPLATE_ID",
  //   publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  // },
};
