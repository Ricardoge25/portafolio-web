import { useContent } from "../i18n/useContent";
import { useMediaQuery } from "../hooks/useMediaQuery";
import AsciiSphere from "./AsciiSphere";
import ContactForm from "./ContactForm";

const PILL =
  "inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-small text-content transition-colors duration-150 ease-out hover:bg-raised";

export default function Contact() {
  const { contact } = useContent();
  // La esfera pequeña es parte del diseño de escritorio; en móvil no cabe
  const isDesktop = useMediaQuery("(min-width: 64rem)");

  return (
    // -mt-8 pt-8: al navegar a la sección, el título no queda pegado a la barra
    <section
      id="Contacto"
      aria-labelledby="contacto-titulo"
      className="-mt-8 pt-8 pb-16"
    >
      <div className="wrapper grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          {isDesktop && (
            <div aria-hidden="true" className="relative h-52 w-56">
              <AsciiSphere size="small" className="top-0 -left-6" />
            </div>
          )}

          <h2
            id="contacto-titulo"
            className="font-mono text-section font-extrabold tracking-tighter"
          >
            {contact.title}
          </h2>
          <p className="max-w-md text-body text-content-soft">{contact.text}</p>

          <ul className="flex flex-col">
            {contact.links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center text-body text-content transition-colors duration-150 ease-out hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-3">
            {contact.cvs.map(({ label, href }) => (
              <li key={label}>
                <a href={href} download className={PILL}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
