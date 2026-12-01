import { useEffect, useRef, useState } from "react";
import { Link } from "react-scroll";
import { contact, scrollOffset } from "../data/site";

// Texto del estado que se ve en la barra del panel
const STATUS_TEXT = {
  idle: "listo",
  sending: "enviando…",
  sent: "entregado",
  error: "error",
};

const FIELD =
  "min-h-12 w-full rounded-field border border-line-strong bg-page px-3 py-3 text-body text-content placeholder:text-content-muted";
const BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-small font-semibold";

// Formulario con forma de chat. El estado cambia dentro del mismo panel:
// listo -> enviando -> entregado (o error, sin perder lo escrito).
// Se envía por fetch a Netlify Forms; el formulario estático que Netlify
// necesita para detectarlo está en index.html.
export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [sentMessage, setSentMessage] = useState("");
  const nameRef = useRef(null);
  const successRef = useRef(null);
  const previousStatus = useRef("idle");

  // Al cambiar de panel, el foco no se pierde con el botón que desaparece
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
    if (status === "idle" && previousStatus.current === "sent") {
      nameRef.current?.focus();
    }
    previousStatus.current = status;
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const data = new FormData(event.currentTarget);
    setStatus("sending");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error(`Respuesta ${response.status}`);

      setSentMessage(String(data.get("message")));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface">
      {/* Barra del panel */}
      <div className="flex justify-between border-b border-line px-5 py-3 font-mono text-meta text-content-muted">
        <span>nuevo mensaje</span>
        <span aria-hidden="true">{STATUS_TEXT[status]}</span>
      </div>

      {status === "sent" ? (
        <div className="flex min-h-80 flex-col gap-4 p-5">
          {/* Lo que escribió la persona, como burbuja del chat */}
          <p className="line-clamp-3 max-w-[80%] self-end rounded-panel bg-raised px-4 py-2.5 text-small whitespace-pre-line text-content wrap-break-word">
            {sentMessage}
          </p>
          <p
            ref={successRef}
            tabIndex={-1}
            role="status"
            className="text-lead text-content outline-offset-4"
          >
            {contact.success}
          </p>
          <div className="mt-auto flex flex-wrap gap-3">
            <Link
              to="Proyectos"
              href="#Proyectos"
              smooth
              duration={600}
              offset={scrollOffset}
              className={`${BUTTON} cursor-pointer bg-linear-to-r from-gradient-start to-gradient-end text-on-gradient`}
            >
              Ver proyectos
            </Link>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={`${BUTTON} cursor-pointer border border-line-strong text-content transition-colors duration-150 ease-out hover:bg-raised`}
            >
              Escribir otro mensaje
            </button>
          </div>
        </div>
      ) : (
        <form
          name="contact"
          method="POST"
          onSubmit={handleSubmit}
          aria-busy={sending}
          className="flex flex-col gap-4 p-5"
        >
          {/* Campos que Netlify necesita para identificar el formulario */}
          <input type="hidden" name="form-name" value="contact" />
          {/* Trampa antispam: invisible para personas, los bots la rellenan */}
          <p hidden>
            <label>
              No rellenar:
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          <label className="flex flex-col gap-1.5 text-small text-content-soft">
            Tu nombre
            <input
              ref={nameRef}
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Cómo te llamas"
              className={FIELD}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-small text-content-soft">
            Tu correo
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="nombre@empresa.com"
              className={FIELD}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-small text-content-soft">
            Mensaje
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Cuéntame sobre el rol o el proyecto"
              className={`${FIELD} resize-y`}
            />
          </label>

          {status === "error" && (
            <p role="alert" className="text-small text-accent">
              {contact.error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className={`${BUTTON} self-end ${
              sending
                ? "cursor-progress bg-line text-content-soft"
                : "cursor-pointer bg-linear-to-r from-gradient-start to-gradient-end text-on-gradient"
            }`}
          >
            {sending ? "Enviando…" : "Enviar mensaje"}
          </button>
        </form>
      )}
    </div>
  );
}
