// Traducción al inglés de src/data/caseStudies.js, por `slug`.
// Los arreglos (decisions, results, shots, services) se fusionan por
// POSICIÓN: mantén el mismo orden y cantidad que en español.
// Los `id` y las rutas de imagen no se traducen: salen del español.

export const caseStudiesEn = {
  "habit-tracker": {
    role: "Solo project: product, backend, frontend, CI and deployment",
    duration: "14 months of development, in use since [09/2026]",
    problem: {
      text: "I wanted to keep up habits that aren't daily, like training three times a week, and the apps I tried only measured daily streaks: one missed day wiped out weeks of progress. I built my own tool that understands weekly and monthly goals, tolerates an isolated miss and rewards consistency with XP and levels.",
      constraints:
        "A single developer, zero budget and free tiers: Render doesn't run migrations on deploy, so I apply them by hand on Supabase before every merge. On top of that, all dates are calculated in the Bogotá time zone.",
    },
    architecture: {
      host: "Docker · Render, Netlify and Supabase",
      client: {
        kind: "client",
        name: "React + Tailwind",
        why: "The interface changes with every action (checking off, adding progress, leveling up) and has to work mobile-first. A React SPA consumes the same API a future native app could use.",
        alt: "Server-rendered Django templates",
      },
      api: {
        kind: "api",
        name: "Django + DRF",
        why: "The ORM and the model constraints protect the business rules, the admin helps me review data and SimpleJWT handles authentication with token revocation. It's also the stack I know best.",
        alt: "FastAPI",
      },
      services: [
        {
          kind: "data",
          name: "PostgreSQL",
          why: "The rules live in the database: partial unique constraints (a single global progress per user), goal limits per frequency and row locks so that checking off a habit is atomic.",
          alt: "SQLite",
        },
        {
          kind: "service",
          name: "GitHub Actions",
          why: "Every PR runs the tests against PostgreSQL 15 and checks that no migrations are missing. Protected branches prevent merging with a red CI.",
          alt: "Testing only locally before each deployment",
        },
      ],
    },
    decisions: [
      {
        title: "Splitting the API and the frontend",
        why: "They are deployed and versioned separately, and the API is ready for a mobile app without rewriting the backend.",
        cost: "Configuring CORS and JWT, maintaining two pipelines and respecting a deployment order: backend first, then frontend.",
      },
      {
        title: "The server calculates XP, streaks and bonuses",
        why: "There is a single source of truth and the client can't tamper with its progress. Every record stores the XP it granted, so unchecking it subtracts exactly the same amount.",
        cost: "The frontend fetches the data again after every action and the day endpoint concentrates more logic.",
      },
      {
        title: "Real sign-out with token revocation",
        why: "On sign-out, the refresh token is revoked on the server, not just deleted from the browser.",
        cost: "An already issued access token stays valid for up to 30 minutes, a limitation documented with a test, and the token table grows with every sign-in.",
      },
    ],
    results: [
      {
        value: "233",
        label: "automated tests (170 in the backend and 63 in the frontend), run in CI",
      },
      {
        value: "v0.3.1",
        label: "version in production, published through releases in both repos",
      },
      { value: "Daily", label: "I use it myself since [⚠️ month and year]" },
    ],
    shots: [
      {
        alt: "Daily dashboard with the habits, each one's streak and the level and XP card",
        caption: "The daily dashboard: the server calculates period, streak and risk.",
      },
      {
        alt: "Mobile view with a habit form open as a bottom sheet",
        caption: "Mobile-first design: forms open as a bottom sheet.",
      },
    ],
    learned: {
      different:
        "I would put the rules in the database from day one. The fact that in SQL NULL is different from NULL left me with duplicated global progress records and empty emails that I had to clean up later. I would also store each record's day as a date and not as a date and time.",
      next: "Rotating the refresh token while coordinating browser tabs, running migrations automatically on deploy and adding reminders.",
    },
  },
};
