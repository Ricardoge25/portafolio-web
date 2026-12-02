// Traducción al inglés de src/data/experience.js.
// Las épocas van por `id`. Los arreglos (`log` y `stack`) se fusionan por
// POSICIÓN: mantén el mismo número de elementos que en español. Si un
// elemento del `stack` es un nombre propio (Python, Django...), repítelo igual.
// Si cambias un `id` en español, cámbialo también aquí.

export const experienceIntroEn = {
  title: "Experience",
  text: "My training log: every epoch added something to the model.",
  summary: "[2 years working, 3 building]",
  learnTitle: "What this epoch left me",
};

export const logMarksEn = {
  done: { label: "Done" },
  gain: { label: "Achievement" },
  doing: { label: "In progress" },
};

export const epochsEn = {
  formacion: {
    role: "Computer Engineering",
    learn:
      "The degree gave me the foundation to understand how software works on the inside: from logic and algorithms to database design, networks and distributed systems. I also learned to treat a project as a complete cycle, with requirements, design, testing and iterative deliveries with Scrum and Kanban, and I applied it with a real client in my degree project for Comware S.A.",
    log: [
      { text: "Computer Engineer, 2026" },
      { text: "Programming logic, algorithms and data structures" },
      { text: "Object-oriented programming with Java and Python" },
      { text: "Relational database modeling and design with SQL" },
      { text: "NoSQL databases with MongoDB" },
      { text: "Software engineering: requirements gathering, UML and design patterns" },
      { text: "Software testing: unit and integration tests and test cases" },
      { text: "Project life cycle with Scrum and Kanban" },
      { text: "Networks, operating systems and distributed systems" },
    ],
  },
  comware: {
    role: "Level 1 Support Technician",
    learn:
      "I learned what an incident looks like from the client's side: diagnosing with method, communicating clearly and solving under time pressure. With IntraNote I went through the complete life cycle of a system for the first time, from planning and development all the way to production, solving a problem I knew first-hand.",
    stack: [
      "TCP/IP networking",
      "Telecom equipment",
      "Python",
      "Django",
      "HTML",
      "Bootstrap",
      "PostgreSQL",
      "Render",
    ],
    log: [
      { text: "Level 1 support for enterprise clients of the ISP Tigo" },
      { text: "Diagnosis and repair of network and telecommunications equipment faults" },
      { text: "Ticket-based incident management, with escalation to level 2 and follow-up until closure" },
      { text: "Direct customer support: explaining and solving technical faults in plain language" },
      { text: "I built IntraNote to centralize incidents and operational notes, from planning to production" },
    ],
  },
  projectcero: {
    role: "Python - Odoo Developer",
    org: "ProjectCero, development and implementation agency",
    learn:
      "Being the only developer forced me to answer for everything: understanding what the client asked for, proposing the solution, building it and maintaining it. Migrating between Odoo versions taught me to plan changes on real data carefully, and the Salesforce integration taught me to design how two systems that weren't built to understand each other communicate.",
    stack: [
      "Python",
      "Odoo",
      "SQL",
      "PostgreSQL",
      "XML",
      "REST APIs",
      "JavaScript",
      "Salesforce",
    ],
    log: [
      { text: "The agency's only developer, in charge of the technical solutions for clients" },
      { text: "Database migrations between Odoo versions (v12 to v19)" },
      { text: "Custom Odoo module that receives Salesforce data through an API for an international client" },
      { text: "Odoo automations for the clients' business processes" },
      { text: "Requirements gathering and solution proposals directly with the clients" },
    ],
  },
  "ai-engineering": {
    when: "2026 – today",
    org: "Ongoing learning",
    learn:
      "I'm taking my full stack foundation toward AI and the cloud, with the same method as always: learning each technology by building something real, with tests, CI and documented decisions. My goal is to design applications that integrate language models in a useful and measurable way, and deploy them with good infrastructure practices.",
    log: [
      { text: "Habit Tracker v0.3.1 in production: 233 automated tests and CI in two repos" },
      { text: "Building CareerPilot: an AI job-search copilot (Spring Boot, Spring AI and Angular)" },
      { text: "Next CareerPilot milestone: embeddings with pgvector and explained semantic matching against the CV" },
      { text: "Preparing for the AWS Cloud Practitioner certification" },
      { text: "Expanding my stack: Java and Spring Boot, Angular with TypeScript, Node.js and Next.js" },
      { text: "Architecture decisions documented in ADRs and AI-assisted development with versioned context" },
    ],
  },
};
