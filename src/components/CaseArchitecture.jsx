import { useState } from "react";
import { getArchitectureNodes } from "../utils/caseStudy";
import { useTranslation } from "react-i18next";

// Diagrama interactivo: al elegir un componente, el panel "inspeccionar"
// explica por qué está ahí y qué alternativa se descartó.
// Escritorio: de izquierda a derecha. Móvil: de arriba abajo, siguiendo el
// camino de una petición. El mismo marcado sirve a los dos (flex-col -> lg:flex-row).

// Línea que une dos componentes (decorativa)
function Connector() {
  return (
    <span
      aria-hidden="true"
      className="mx-auto h-5 w-px shrink-0 bg-line-strong lg:h-px lg:w-8"
    />
  );
}

function Node({ node, selected, onPick }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onPick(node.id)}
      className={`flex min-h-14 w-full cursor-pointer flex-col items-start gap-1 rounded-panel border-[1.5px] bg-surface px-3.5 py-3 text-left transition-colors duration-150 ease-out hover:bg-raised ${
        selected
          ? "border-gradient-start shadow-[0_0_24px_color-mix(in_srgb,var(--color-gradient-start)_35%,transparent)]"
          : "border-line-strong"
      }`}
    >
      <span className="font-mono text-meta text-content-muted">{node.kind}</span>
      <span className="text-body font-semibold text-content">{node.name}</span>
    </button>
  );
}

export default function CaseArchitecture({ architecture }) {
  const { t } = useTranslation();
  const nodes = getArchitectureNodes(architecture);
  const [selectedId, setSelectedId] = useState(architecture.api.id);
  const selected = nodes.find((node) => node.id === selectedId);

  const nodeProps = (node) => ({
    node,
    selected: node.id === selectedId,
    onPick: setSelectedId,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="flex flex-col items-stretch justify-center rounded-panel border border-line bg-page p-4 sm:p-6 lg:flex-row lg:items-center">
        <div className="lg:w-44 lg:shrink-0">
          <Node {...nodeProps(architecture.client)} />
        </div>
        <Connector />

        {/* Contenedor de Docker y hosting */}
        <div className="flex flex-col gap-3 rounded-panel border-[1.5px] border-dashed border-line-strong p-3 lg:flex-1 lg:flex-row lg:items-center lg:gap-0 lg:p-4">
          <span className="font-mono text-meta text-content-muted lg:hidden">
            {architecture.host}
          </span>
          <div className="lg:w-44 lg:shrink-0">
            <Node {...nodeProps(architecture.api)} />
          </div>
          <Connector />
          <div className="grid grid-cols-2 gap-3 lg:w-44 lg:shrink-0 lg:grid-cols-1">
            {architecture.services.map((service) => (
              <Node key={service.id} {...nodeProps(service)} />
            ))}
          </div>
        </div>
      </div>

      {/* aria-live: el cambio de componente se anuncia a los lectores de pantalla */}
      <div
        aria-live="polite"
        className="overflow-hidden rounded-panel border border-line bg-surface"
      >
        <p className="border-b border-line px-4 py-3 font-mono text-meta text-content-muted">
          {t("caseStudy.inspect")}: {selected.kind}
          <span className="hidden lg:inline"> · {architecture.host}</span>
        </p>
        <div className="flex flex-col gap-3 p-5">
          <h3 className="text-block font-semibold">{selected.name}</h3>
          <p className="text-body text-content-soft">{selected.why}</p>
          <p className="font-mono text-meta text-content-muted">
            {t("caseStudy.discarded")}:{" "}
            <span className="text-content">{selected.alt}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
