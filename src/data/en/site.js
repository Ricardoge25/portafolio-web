// Traducción al inglés de src/data/site.js.
// Solo van los textos: las URLs, el nombre y los demás campos se toman del
// español (ver src/i18n/merge.js). Los arreglos se fusionan por POSICIÓN.

export const siteEn = {
  role: "Full Stack Developer on the path to AI Engineer. Python, Django and React in production; building AI into every new project.",
  contextLabel: "2 years",
  // El botón "Descargar CV" de la barra y del hero entrega el CV del idioma activo
  cvHref: "/cv-ricardo-gonzalez-en.pdf",
};

export const contactEn = {
  title: "Let's talk",
  text: "I'm looking for my next role as a full stack developer, in Colombia or remote. I reply within a day.",
  // Correo, GitHub y LinkedIn: iguales en los dos idiomas (salen del español)
  links: [{}, {}, {}],
  cvs: [{ label: "CV in Spanish" }, { label: "CV in English" }],
  success:
    "Message received. I'll reply within a day at the email you left. In the meantime, have a look at my projects.",
  error: "The message could not be sent. Check your connection and try again.",
};

export const navItemsEn = [
  { label: "Projects" },
  { label: "Stack" },
  { label: "Experience" },
  { label: "Contact" },
];
