<template>
  <section class="skills">
    <div class="header">
      <h2 class="section-title"><span>02.</span> Skills</h2>
      <button class="add-btn" @click="showCategoryForm = !showCategoryForm">
        {{ showCategoryForm ? "Cancel" : "+ Add Category" }}
      </button>
    </div>

    <!-- Add category form -->
    <Transition name="expand">
      <form
        v-if="showCategoryForm"
        class="add-category-form"
        @submit.prevent="addCategory"
      >
        <div class="field">
          <label>Category name</label>
          <input
            v-model="newCategory.title"
            required
            placeholder="e.g. Databases"
          />
        </div>
        <button type="submit" class="save-btn">Save Category</button>
      </form>
    </Transition>

    <!-- Category cards -->
    <div class="columns">
      <div v-for="(group, gi) in groups" :key="group.title" class="col">
        <div class="col-head">
          <h3>{{ group.title }}</h3>
          <button
            class="add-skill-btn"
            @click="openSkillForm(gi)"
            title="Add skill"
          >
            +
          </button>
        </div>

        <!-- Inline add-skill form -->
        <Transition name="expand">
          <form
            v-if="skillFormFor === gi"
            class="add-skill-form"
            @submit.prevent="addSkill(gi)"
          >
            <input
              v-model="newSkill.name"
              required
              placeholder="Skill name"
            />
            <textarea
              v-model="newSkill.description"
              rows="2"
              placeholder="Short description"
            ></textarea>
            <div class="add-skill-actions">
              <button type="submit" class="mini-save">Save</button>
              <button type="button" class="mini-cancel" @click="skillFormFor = null">
                Cancel
              </button>
            </div>
          </form>
        </Transition>

        <!-- Scrollable skill list (3 visible) -->
        <ul class="skill-scroll">
          <li
            v-for="skill in group.skills"
            :key="skill.name"
            class="skill-item"
          >
            <button class="skill-head" @click="openPopup(skill)">
              <span class="tick"></span>
              <span class="name">{{ skill.name }}</span>
              <span class="chev">i</span>
            </button>
          </li>
        </ul>
      </div>
    </div>

    <!-- Floating skill description popup -->
    <Transition name="fade">
      <div
        v-if="popupSkill"
        class="popup-overlay"
        @click.self="popupSkill = null"
      >
        <div class="popup-card">
          <h3>{{ popupSkill.name }}</h3>
          <p>{{ popupSkill.description }}</p>
          <button class="modal-btn" @click="popupSkill = null">Close</button>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script>
const STORAGE_KEY = "carol-skills-data";

export default {
  name: "SkillsSection",
  data() {
    return {
      popupSkill: null,
      showCategoryForm: false,
      skillFormFor: null,
      newCategory: { title: "" },
      newSkill: { name: "", description: "" },
      defaultGroups: [
        {
          title: "Languages",
          skills: [
            {
              name: "JavaScript",
              description:
                "My main language. I work with ES2022 features daily — modules, async/await, destructuring, and array/object methods.",
            },
            {
              name: "HTML5",
              description:
                "Semantic markup, accessible forms, and well-structured documents that work with screen readers.",
            },
            {
              name: "CSS3",
              description:
                "Flexbox, Grid, custom properties, responsive layouts, transitions and keyframe animations.",
            },
          ],
        },
        {
          title: "Frameworks & Libraries",
          skills: [
            {
              name: "Vue 3",
              description:
                "Options API and Composition API, single-file components, props/emits, slots, and lifecycle hooks.",
            },
            {
              name: "Vue Router",
              description:
                "Multi-page SPAs with route params, navigation guards, and lazy-loaded routes.",
            },
            {
              name: "Pinia",
              description:
                "State management with stores, actions, and getters for shared app data.",
            },
            {
              name: "Axios",
              description:
                "Consuming REST APIs, handling loading/error states, and managing async data flows.",
            },
          ],
        },
        {
          title: "Tools & Workflow",
          skills: [
            {
              name: "Git & GitHub",
              description:
                "Branching, merging, pull requests, resolving conflicts, and keeping a clean commit history.",
            },
            {
              name: "VS Code",
              description:
                "Daily editor — extensions, debugging, integrated terminal, and source control.",
            },
            {
              name: "Vue CLI / Vite",
              description:
                "Scaffolding projects, dev servers with hot-reload, and production builds.",
            },
          ],
        },
        {
          title: "Design & UX",
          skills: [
            {
              name: "Responsive Design",
              description:
                "Mobile-first layouts that adapt cleanly from 320px phones up to large desktop screens.",
            },
            {
              name: "Accessibility",
              description:
                "Keyboard navigation, focus management, ARIA where needed, and colour contrast that passes WCAG AA.",
            },
            {
              name: "Figma",
              description:
                "Reading designs, extracting spacing/colour values, and translating mockups into code.",
            },
          ],
        },
      ],
      customGroups: [],
    };
  },
  computed: {
    groups() {
      // Merge default and custom, and any skill/category added by the user
      // goes into customGroups. Custom categories are appended at the end.
      const merged = JSON.parse(JSON.stringify(this.defaultGroups));

      // apply skill additions/deletions
      this.customGroups.forEach((cg) => {
        let target = merged.find((g) => g.title === cg.title);
        if (!target) {
          // brand-new category
          target = { title: cg.title, skills: [] };
          merged.push(target);
        }
        cg.skills.forEach((s) => {
          if (!target.skills.find((x) => x.name === s.name)) {
            target.skills.push(s);
          }
        });
      });

      return merged;
    },
  },
  methods: {
    openPopup(skill) {
      this.popupSkill = skill;
    },
    openSkillForm(gi) {
      this.skillFormFor = this.skillFormFor === gi ? null : gi;
      this.newSkill = { name: "", description: "" };
    },
    addSkill(gi) {
      const title = this.groups[gi].title;
      this.ensureCategory(title);
      const cat = this.customGroups.find((c) => c.title === title);
      cat.skills.push({
        name: this.newSkill.name.trim(),
        description: this.newSkill.description.trim(),
      });
      this.save();
      this.skillFormFor = null;
    },
    addCategory() {
      const title = this.newCategory.title.trim();
      if (!title) return;
      this.ensureCategory(title);
      this.newCategory.title = "";
      this.showCategoryForm = false;
      this.save();
    },
    ensureCategory(title) {
      if (!this.customGroups.find((c) => c.title === title)) {
        this.customGroups.push({ title, skills: [] });
      }
    },
    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.customGroups));
      } catch (e) {
        // ignore
      }
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) this.customGroups = JSON.parse(raw);
      } catch (e) {
        this.customGroups = [];
      }
    },
  },
  mounted() {
    this.load();
  },
};
</script>

<style scoped>
.skills {
  height: 100%;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.header .section-title { margin: 0; }

/* ---------- buttons ---------- */
.add-btn {
  padding: 0.5rem 1rem;
  background: transparent;
  color: var(--green);
  border: 1px solid var(--green);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s, color .2s;
}
.add-btn:hover {
  background: var(--green);
  color: #0A0A0A;
}

.save-btn {
  align-self: flex-start;
  padding: 0.55rem 1.2rem;
  background: var(--green);
  color: #0A0A0A;
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}
.save-btn:hover { background: var(--green-dark); }

/* ---------- add category form ---------- */
.add-category-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--black-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-bottom: 1.5rem;
}

.field { display: flex; flex-direction: column; gap: 0.35rem; }
.field label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--green);
}
.field input {
  padding: 0.6rem 0.85rem;
  background: #141414;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: var(--text);
  font-family: inherit;
  font-size: 0.9rem;
}
.field input:focus {
  outline: none;
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15);
}

/* ---------- cards grid ---------- */
.columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.75rem;
  align-items: start;
}

.col {
  background: #161616;
  border: 1px solid #2a2a2a;
  border-radius: var(--radius);
  padding: 1.25rem;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
  transition: border-color .2s, background .2s;
}
.col:hover {
  border-color: rgba(34, 197, 94, 0.4);
  background: #1a1a1a;
}

.col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.col h3 {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--green);
  margin: 0;
}

.add-skill-btn {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--green);
  border: 1px solid var(--green);
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition: background .2s, color .2s;
}
.add-skill-btn:hover {
  background: var(--green);
  color: #0A0A0A;
}

/* ---------- inline add skill form ---------- */
.add-skill-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
  padding: 0.75rem;
  background: #0f0f0f;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
}
.add-skill-form input,
.add-skill-form textarea {
  padding: 0.5rem 0.75rem;
  background: #141414;
  border: 1px solid #2a2a2a;
  border-radius: 6px;
  color: var(--text);
  font-family: inherit;
  font-size: 0.85rem;
  resize: vertical;
}
.add-skill-form input:focus,
.add-skill-form textarea:focus {
  outline: none;
  border-color: var(--green);
}

.add-skill-actions { display: flex; gap: 0.5rem; }
.mini-save,
.mini-cancel {
  padding: 0.35rem 0.8rem;
  border-radius: 6px;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}
.mini-save {
  background: var(--green);
  color: #0A0A0A;
  border: none;
}
.mini-save:hover { background: var(--green-dark); }
.mini-cancel {
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
}
.mini-cancel:hover { color: var(--text); border-color: var(--text); }

/* ---------- scrollable skill list ---------- */
.skill-scroll {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: calc(3 * 44px);  /* 3 items × item height */
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #2a2a2a transparent;
}
.skill-scroll::-webkit-scrollbar { width: 6px; }
.skill-scroll::-webkit-scrollbar-thumb {
  background: #2a2a2a;
  border-radius: 3px;
}
.skill-scroll::-webkit-scrollbar-track { background: transparent; }

.skill-item {
  border-bottom: 1px solid var(--border);
}
.skill-item:last-child { border-bottom: none; }

.skill-head {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  font-family: inherit;
  font-size: 0.95rem;
  text-align: left;
  transition: color .2s;
}
.skill-head:hover { color: var(--green); }

.name { flex: 1; }

.tick {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green);
  flex-shrink: 0;
}

.chev {
  font-size: 0.75rem;
  font-style: italic;
  font-weight: 700;
  color: var(--green);
  width: 1rem;
  text-align: center;
  opacity: 0.7;
}

/* ---------- popup ---------- */
.popup-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 1.5rem;
}
.popup-card {
  width: 100%;
  max-width: 420px;
  background: var(--black-soft);
  border: 1px solid var(--green);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: 0 20px 60px rgba(34, 197, 94, 0.25);
}
.popup-card h3 {
  margin: 0 0 0.75rem;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--green);
}
.popup-card p {
  margin: 0 0 1.25rem;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.7;
}
.modal-btn {
  padding: 0.55rem 1.1rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: var(--green);
  color: #0A0A0A;
  border: none;
}
.modal-btn:hover { background: var(--green-dark); }

/* ---------- transitions ---------- */
.expand-enter-active,
.expand-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.fade-enter-active,
.fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .expand-enter-active,
  .expand-leave-active,
  .fade-enter-active,
  .fade-leave-active { transition: none; }
}
</style>