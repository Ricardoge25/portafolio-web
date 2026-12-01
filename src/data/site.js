// Datos generales del sitio.
export const site = {
  name: "Ricardo González",
  handle: "RAGE",
  role: "Full Stack Developer construyendo el camino hacia AI Engineer. Python, Django y React en producción; implementando IA en cada nuevo proyecto.",
  modelLabel: "ricardo-gonzalez-v2",
  contextLabel: "3 años",
  cvHref: "#",
  githubUrl: "https://github.com/Ricardoge25",
};

// Sección de contacto. Los corchetes y los "#" marcan lo que falta reemplazar
// con tus datos reales (correo, LinkedIn y los dos PDF del CV).
export const contact = {
  title: "Hablemos",
  text: "Busco mi próximo rol como desarrollador full stack, en Colombia o en remoto. Respondo en menos de un día.",
  links: [
    { label: "[tu@correo.com]", href: "#" },
    { label: "github.com/Ricardoge25", href: site.githubUrl },
    { label: "linkedin.com/in/[usuario]", href: "#" },
  ],
  cvs: [
    { label: "CV en español", href: site.cvHref },
    { label: "CV in English", href: "#" },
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
export const scrollOffset = -72;