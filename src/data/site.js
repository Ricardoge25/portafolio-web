// Datos generales del sitio.
export const site = {
  name: "Ricardo González",
  handle: "RAGE",
  role: "Full Stack Developer construyendo el camino hacia AI Engineer. Python, Django y React en producción; implementando IA en cada nuevo proyecto.",
  modelLabel: "ricardo-gonzalez-v2",
  contextLabel: "2 años",
  cvHref: "/cv-ricardo-gonzalez-es.pdf",
  githubUrl: "https://github.com/Ricardoge25",
};

// Sección de contacto. Los corchetes y los "#" marcan lo que falta reemplazar
// con tus datos reales (correo, LinkedIn y los dos PDF del CV).
export const contact = {
  title: "Hablemos",
  text: "Busco mi próximo rol como desarrollador full stack, en Colombia o en remoto. Respondo en menos de un día.",
  links: [
    { label: "gonzalezricardo161@gmail.com", href: "mailto:gonzalezricardo161@gmail.com" },
    { label: "github.com/Ricardoge25", href: site.githubUrl },
    { label: "linkedin.com/in/ricardogonzalez-dev", href: "https://www.linkedin.com/in/ricardogonzalez-dev/" },
  ],
  cvs: [
    { label: "CV en español", href: site.cvHref },
    { label: "CV in English", href: "/cv-ricardo-gonzalez-en.pdf" },
  ],
  success:
    "Mensaje recibido. Te respondo en menos de un día en el correo que dejaste. Mientras tanto, puedes revisar mis proyectos.",
  error: "No se pudo enviar el mensaje. Revisa tu conexión e inténtalo de nuevo.",
};

// Enlaces de navegación.
export const navItems = [
  { label: "Proyectos", to: "Proyectos" },
  { label: "Stack", to: "Habilidades" },
  { label: "Experiencia", to: "Experiencia" },
  { label: "Contacto", to: "Contacto"},
];

// Compensa la altura de la navegación fija al desplazarse a una sección.
// Cada sección empieza 32 px (pt-8) antes de su título y la barra mide 64 px
// (móvil y tablet) o 72 px (desde lg). Con estos valores el título queda siempre
// a 24 px de la barra. Si cambias la altura de la barra, cambia estos números:
// desplazamiento = -(altura de la barra - 8).
export const scrollOffsets = { compact: -56, desktop: -64 };