// Traducción al inglés de src/data/projects.js.
// Va por `slug`: solo los textos (name, status, summary, description).
// Un proyecto sin traducción aquí se muestra en español.
// Si cambias un slug en projects.js, cambia también su clave aquí.

export const projectTypesEn = {
  produccion: { label: "in production", status: "In production" },
  personal: { label: "personal", status: "Personal project" },
  curso: { label: "course", status: "Course project" },
};

export const projectsEn = {
  "habit-tracker": {
    status: "In production, I use it daily",
    summary: "Habit tracking with streaks, XP and levels.",
    description:
      "An app to log daily, weekly and monthly habits, with streaks, XP and levels that reward consistency; I use it every day. I split the API (Django REST Framework with JWT authentication) from the React frontend so they deploy separately on Render and Netlify, with PostgreSQL on Supabase and automated tests on GitHub Actions.",
  },
  "eliza-producciones": {
    name: "Eliza Producciones Portfolio",
    status: "Published for a client",
    summary: "Portfolio website for an audiovisual communicator.",
    description:
      "A site where an audiovisual communicator from Medellín presents her projects, services and testimonials to potential clients. I moved all the content into data files, so adding a project or a service doesn't require touching the components, and each project opens in a modal with its awards and links.",
  },
  intranote: {
    status: "Degree project for Comware S.A.",
    summary: "Centralized management of incidents and operational notes.",
    description:
      "An internal web app, built as a degree project for Comware S.A., that brings the clients' service incidents (service, contact and IP) and the team's operational notes into a single platform, with access only for authenticated users. I organized it into Django apps split by domain, using class-based views, and prepared it for production with Gunicorn and WhiteNoise.",
  },
  "de-sol-a-luna": {
    status: "Published for a client, in production",
    summary: "Promotional site for a short film at Smartfilms 2025.",
    description:
      "A website for a client who wanted to promote their short film while it was competing at the Smartfilms 2025 festival: it brings together information about the work, its team and the production process. I built and deployed it in less than a week, and it is still online with very few changes requested by the client. The deadline taught me to gather feedback right away and to fix bugs under pressure.",
  },
  "finance-tracker": {
    status: "Personal project, in development",
    summary: "Accounts, expenses and transfers with full traceability.",
    description:
      "An app to manage accounts, income, expenses and transfers, with a dashboard of charts. In the API, every movement updates the balance inside a transaction with row locking, and amounts are never edited: they are corrected with a reversal that keeps the history, as in an accounting ledger.",
  },
};
