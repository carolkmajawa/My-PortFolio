// src/services/skills.js
import { api, isRemote } from "./api";

const LOCAL_KEY = "carol-skills-data";

const DEFAULTS = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", description: "My main language. ES2022 features daily — modules, async/await, destructuring." },
      { name: "HTML5", description: "Semantic markup, accessible forms, well-structured documents." },
      { name: "CSS3", description: "Flexbox, Grid, custom properties, responsive layouts, animations." },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "Vue 3", description: "Options and Composition API, single-file components, props/emits, slots, lifecycle hooks." },
      { name: "Vue Router", description: "Multi-page SPAs with route params, guards, and lazy-loaded routes." },
      { name: "Pinia", description: "State management with stores, actions, and getters." },
      { name: "Axios", description: "Consuming REST APIs and handling loading/error states." },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", description: "Branching, merging, PRs, resolving conflicts, clean history." },
      { name: "VS Code", description: "Extensions, debugging, integrated terminal, source control." },
      { name: "Vue CLI / Vite", description: "Scaffolding, dev servers with hot-reload, production builds." },
    ],
  },
  {
    title: "Design & UX",
    skills: [
      { name: "Responsive Design", description: "Mobile-first layouts from 320px phones to large desktops." },
      { name: "Accessibility", description: "Keyboard navigation, focus management, ARIA, WCAG AA contrast." },
      { name: "Figma", description: "Reading designs and translating mockups into code." },
    ],
  },
];

function mergeCustom(defaults, custom) {
  const merged = JSON.parse(JSON.stringify(defaults));
  custom.forEach(cg => {
    let target = merged.find(g => g.title === cg.title);
    if (!target) {
      target = { title: cg.title, skills: [] };
      merged.push(target);
    }
    cg.skills.forEach(s => {
      if (!target.skills.find(x => x.name === s.name)) {
        target.skills.push(s);
      }
    });
  });
  return merged;
}

export const skillsService = {
  async list() {
    if (isRemote()) return api.get("/skills");
    const raw = localStorage.getItem(LOCAL_KEY);
    const custom = raw ? JSON.parse(raw) : [];
    return mergeCustom(DEFAULTS, custom);
  },

  async addCategory(title) {
    if (isRemote()) return api.post("/skills/categories", { title });
    const raw = localStorage.getItem(LOCAL_KEY);
    const custom = raw ? JSON.parse(raw) : [];
    if (!custom.find(c => c.title === title)) {
      custom.push({ title, skills: [] });
      localStorage.setItem(LOCAL_KEY, JSON.stringify(custom));
    }
  },

  async addSkill(categoryTitle, skill) {
    if (isRemote()) {
      return api.post(`/skills/categories/${encodeURIComponent(categoryTitle)}/skills`, skill);
    }
    const raw = localStorage.getItem(LOCAL_KEY);
    const custom = raw ? JSON.parse(raw) : [];
    let cat = custom.find(c => c.title === categoryTitle);
    if (!cat) {
      cat = { title: categoryTitle, skills: [] };
      custom.push(cat);
    }
    cat.skills.push(skill);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(custom));
  },
};