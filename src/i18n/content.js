import { site, contact, navItems } from "../data/site";
import { heroQuestions } from "../data/heroQuestions";
import { projects, projectTypes } from "../data/projects";
import { areas, levels, skills, stackIntro } from "../data/skills";
import { epochs, experienceIntro, logMarks } from "../data/experience";
import { caseStudies } from "../data/caseStudies";
import {
  siteEn,
  contactEn,
  navItemsEn,
} from "../data/en/site";
import { heroQuestionsEn } from "../data/en/heroQuestions";
import { projectsEn, projectTypesEn } from "../data/en/projects";
import { areasEn, levelsEn, skillNamesEn, stackIntroEn } from "../data/en/skills";
import { epochsEn, experienceIntroEn, logMarksEn } from "../data/en/experience";
import { caseStudiesEn } from "../data/en/caseStudies";
import { mergeByKey, mergeTranslation } from "./merge";

// Contenido completo en español: los datos tal como se editan.
const spanish = {
  site,
  contact,
  navItems,
  heroQuestions,
  projectTypes,
  projects,
  stackIntro,
  levels,
  areas,
  skills,
  experienceIntro,
  logMarks,
  epochs,
  caseStudies,
};

// Contenido en inglés: el español con las traducciones encima.
const english = {
  site: mergeTranslation(site, siteEn),
  contact: mergeTranslation(contact, contactEn),
  navItems: mergeTranslation(navItems, navItemsEn),
  heroQuestions: mergeByKey(heroQuestions, heroQuestionsEn, "id"),
  projectTypes: mergeTranslation(projectTypes, projectTypesEn),
  projects: mergeByKey(projects, projectsEn, "slug"),
  stackIntro: mergeTranslation(stackIntro, stackIntroEn),
  levels: mergeTranslation(levels, levelsEn),
  areas: mergeTranslation(areas, areasEn),
  skills: skills.map((skill) => ({
    ...skill,
    name: skillNamesEn[skill.name] ?? skill.name,
  })),
  experienceIntro: mergeTranslation(experienceIntro, experienceIntroEn),
  logMarks: mergeTranslation(logMarks, logMarksEn),
  epochs: mergeByKey(epochs, epochsEn, "id"),
  caseStudies: mergeTranslation(caseStudies, caseStudiesEn),
};

const CONTENT = { es: spanish, en: english };

// Contenido de un idioma. Se arma una sola vez: los datos no cambian
// mientras la página está abierta.
export function getContent(lang) {
  return CONTENT[lang] ?? spanish;
}
