// Traducción al inglés de src/data/experience.js.
// Las épocas van por `id`. El arreglo `log` se fusiona por POSICIÓN: mantén
// el mismo número de líneas que en español. El `stack` no se traduce.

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
    when: "[Years]",
    role: "[Education]",
    org: "[Institution]",
    learn: "[What you studied and the base it gave you.]",
    log: [
      { text: "[Degree or program]" },
      { text: "[Outstanding academic project]" },
      { text: "[Course or certification]" },
    ],
  },
  telecom: {
    when: "[Year – year]",
    role: "[Role]",
    org: "[Telecommunications company]",
    learn: "[What you learned working in a large environment.]",
    log: [
      { text: "[Main responsibility]" },
      { text: "[Concrete achievement, with a result]" },
      { text: "[Another achievement or improvement]" },
    ],
  },
  agencia: {
    when: "[Year – today]",
    role: "[Role]",
    org: "[Development agency]",
    learn: "[What you learned delivering projects for clients.]",
    log: [
      { text: "[Main responsibility]" },
      { text: "[Concrete achievement, with a result]" },
      { text: "[Relevant implementation or client]" },
    ],
  },
  "ai-engineering": {
    when: "now",
    role: "AI Engineering",
    org: "Ongoing learning",
    learn:
      "Taking what I already know how to build toward AI products, on a solid cloud and infrastructure base.",
    log: [
      { text: "AWS Cloud Practitioner, in preparation" },
      { text: "Node, Express and Next.js" },
      { text: "Integrating LLMs into my projects" },
    ],
  },
};
