<template>
  <section class="projects">
    <div class="header">
      <h2 class="section-title"><span>03.</span> Projects</h2>
      <button class="add-btn" @click="showForm = !showForm">
        {{ showForm ? "Cancel" : "+ Add Project" }}
      </button>
    </div>

    <!-- Add project form -->
    <Transition name="expand">
      <form v-if="showForm" class="add-form" @submit.prevent="addProject">
        <div class="form-grid">
          <div class="field">
            <label>Title</label>
            <input v-model="newProject.title" required placeholder="Project name" />
          </div>
          <div class="field">
            <label>Live URL</label>
            <input v-model="newProject.link" placeholder="https://..." />
          </div>
          <div class="field full">
            <label>Description</label>
            <textarea v-model="newProject.description" rows="2" placeholder="Short description"></textarea>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="save-btn">Save Project</button>
        </div>
      </form>
    </Transition>

    <!-- Project list (paginated) -->
    <TransitionGroup name="list" tag="ul" class="list">
      <li
        v-for="(p, i) in pagedProjects"
        :key="p.name + (p.custom ? '-custom' : '')"
        class="item"
        @mouseenter="hovered = i"
        @mouseleave="hovered = null"
      >
        <div class="row">
          <span class="num">
            {{ String((page - 1) * perPage + i + 1).padStart(2, "0") }}
          </span>
          <span class="name">{{ p.name }}</span>

          <div class="actions" :class="{ show: hovered === i }">
            <button
              class="action view"
              @click="viewProject(p.link)"
              :disabled="!p.link"
              :title="p.link ? 'Open live demo' : 'No link yet'"
            >
              View
            </button>
            <button class="action details" @click="openModal(p)">
              Details
            </button>
            <button
              v-if="p.custom"
              class="action remove"
              @click.stop="removeProject(p)"
              title="Delete this project"
            >
              ×
            </button>
          </div>
        </div>
      </li>
    </TransitionGroup>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="pagination">
      <button
        class="page-btn"
        :disabled="page === 1"
        @click="goToPage(page - 1)"
        aria-label="Previous page"
      >
        ← Prev
      </button>

      <div class="dots">
        <button
          v-for="n in totalPages"
          :key="n"
          class="dot"
          :class="{ active: n === page }"
          @click="goToPage(n)"
          :aria-label="`Go to page ${n}`"
        >
          {{ n }}
        </button>
      </div>

      <button
        class="page-btn"
        :disabled="page === totalPages"
        @click="goToPage(page + 1)"
        aria-label="Next page"
      >
        Next →
      </button>
    </div>

    <!-- Details modal -->
    <Transition name="fade">
      <div v-if="modalOpen" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <h3>{{ selectedProject.name }}</h3>
          <p>{{ selectedProject.description }}</p>
          <div class="modal-actions">
            <a
              v-if="selectedProject.link"
              :href="selectedProject.link"
              target="_blank"
              rel="noopener"
              class="modal-btn primary"
            >
              Open Project
            </a>
            <button class="modal-btn" @click="closeModal">Close</button>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script>
const STORAGE_KEY = "carol-custom-projects";

export default {
  name: "ProjectsSection",
  data() {
    return {
      hovered: null,
      modalOpen: false,
      selectedProject: { name: "", description: "", link: "" },
      showForm: false,
      page: 1,
      perPage: 3,
      newProject: {
        title: "",
        description: "",
        link: "",
      },
      defaultProjects: [
        {
          name: "MlimiZone",
          link: "https://mlimizone.vercel.app/",
          description:
            "A platform simplifying market connectivity for farmers and wholesalers.",
        },
        {
          name: "RenewIt",
          link: "https://superlative-hummingbird-95917d.netlify.app/",
          description:
            "A renewal service platform for various utilities and subscriptions.",
        },
        {
          name: "Tiyanjane Farm'z",
          link: "https://tiyanjaneapp.netlify.app/",
          description:
            "A farm management and produce marketplace application.",
        },
        {
          name: "Kilimanjaro",
          link: "https://kilimanjaro-energies-pint.vercel.app/",
          description:
            "A renewable energy-focused project targeting clean energy adoption.",
        },
      ],
      customProjects: [],
    };
  },
  computed: {
    projects() {
      return [
        ...this.defaultProjects,
        ...this.customProjects.map(p => ({ ...p, custom: true })),
      ];
    },
    totalPages() {
      return Math.max(1, Math.ceil(this.projects.length / this.perPage));
    },
    pagedProjects() {
      const start = (this.page - 1) * this.perPage;
      return this.projects.slice(start, start + this.perPage);
    },
  },
  watch: {
    // If the current page becomes empty (e.g. after deleting the last item), step back
    projects() {
      if (this.page > this.totalPages) {
        this.page = this.totalPages;
      }
    },
  },
  methods: {
    viewProject(link) {
      if (link) window.open(link, "_blank", "noopener");
    },
    openModal(project) {
      this.selectedProject = project;
      this.modalOpen = true;
    },
    closeModal() {
      this.modalOpen = false;
    },
    goToPage(n) {
      if (n < 1 || n > this.totalPages) return;
      this.page = n;
      this.hovered = null;
    },
    addProject() {
      this.customProjects.push({
        name: this.newProject.title.trim(),
        description: this.newProject.description.trim(),
        link: this.newProject.link.trim(),
      });
      this.save();
      this.newProject = { title: "", description: "", link: "" };
      this.showForm = false;
      // Jump to the last page so the new project is visible
      this.$nextTick(() => {
        this.page = this.totalPages;
      });
    },
    removeProject(project) {
      // Match by name + (absence of custom flag) — custom ones only
      const idx = this.customProjects.findIndex(p => p.name === project.name);
      if (idx >= 0) {
        this.customProjects.splice(idx, 1);
        this.save();
      }
    },
    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.customProjects));
      } catch (e) {
        // localStorage may be disabled
      }
    },
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) this.customProjects = JSON.parse(raw);
      } catch (e) {
        this.customProjects = [];
      }
    },
  },
  mounted() {
    this.load();
  },
};
</script>

<style scoped>
.projects {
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

/* ---------- add button ---------- */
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

/* ---------- add form ---------- */
.add-form {
  background: var(--black-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem;
  margin-bottom: 1.5rem;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.field.full {
  grid-column: 1 / -1;
}
.field label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--green);
}
.field input,
.field textarea {
  padding: 0.6rem 0.85rem;
  background: #141414;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: var(--text);
  font-family: inherit;
  font-size: 0.9rem;
  transition: border-color .2s, box-shadow .2s;
}
.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.15);
}
.field textarea { resize: vertical; min-height: 60px; }

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 1rem;
}
.save-btn {
  padding: 0.55rem 1.2rem;
  background: var(--green);
  color: #0A0A0A;
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s, transform .15s;
}
.save-btn:hover {
  background: var(--green-dark);
  transform: translateY(-1px);
}

/* ---------- list ---------- */
.list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--border);
}
.item {
  border-bottom: 1px solid var(--border);
  transition: background .2s;
}
.item:hover {
  background: rgba(34, 197, 94, 0.04);
}

.row {
  display: grid;
  grid-template-columns: 3rem 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 0.75rem;
  transition: padding-left .2s;
}
.item:hover .row {
  padding-left: 1.25rem;
}

.num {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--green);
  opacity: 0.7;
}

.name {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text);
  transition: color .2s;
}
.item:hover .name {
  color: var(--green);
}

/* ---------- actions ---------- */
.actions {
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  transform: translateX(10px);
  transition: opacity .25s, transform .25s;
}
.actions.show {
  opacity: 1;
  transform: translateX(0);
}

.action {
  padding: 0.35rem 0.85rem;
  border-radius: 6px;
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--muted);
  transition: color .2s, border-color .2s, background .2s;
}
.action.view {
  color: var(--green);
  border-color: var(--green);
}
.action.view:hover:not(:disabled) {
  background: var(--green);
  color: #0A0A0A;
}
.action.view:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.action.details:hover {
  color: var(--text);
  border-color: var(--text);
}
.action.remove {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.4);
  padding: 0.35rem 0.6rem;
}
.action.remove:hover {
  background: #ef4444;
  color: #fff;
  border-color: #ef4444;
}

/* ---------- pagination ---------- */
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
}

.page-btn {
  padding: 0.5rem 1rem;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: color .2s, border-color .2s, background .2s;
}
.page-btn:hover:not(:disabled) {
  color: var(--green);
  border-color: var(--green);
}
.page-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.dots {
  display: flex;
  gap: 0.4rem;
}

.dot {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: color .2s, border-color .2s, background .2s;
}
.dot:hover {
  color: var(--green);
  border-color: var(--green);
}
.dot.active {
  background: var(--green);
  color: #0A0A0A;
  border-color: var(--green);
}

/* ---------- modal ---------- */
.modal-overlay {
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
.modal-content {
  width: 100%;
  max-width: 480px;
  background: var(--black-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.75rem;
  color: var(--text);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}
.modal-content h3 {
  margin: 0 0 0.75rem;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--green);
}
.modal-content p {
  margin: 0 0 1.5rem;
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.7;
}
.modal-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.modal-btn {
  padding: 0.55rem 1.1rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text);
  transition: background .2s, color .2s, border-color .2s;
}
.modal-btn.primary {
  background: var(--green);
  color: #0A0A0A;
  border-color: var(--green);
}
.modal-btn.primary:hover {
  background: var(--green-dark);
  border-color: var(--green-dark);
  text-decoration: none;
}
.modal-btn:hover:not(.primary) {
  border-color: var(--green);
  color: var(--green);
}

/* ---------- list transitions ---------- */
.list-enter-active,
.list-leave-active {
  transition: opacity .35s ease, transform .35s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateX(-12px);
}
.list-leave-to {
  opacity: 0;
  transform: translateX(12px);
}

/* stagger the first few entering items */
.list-enter-active:nth-child(1) { transition-delay: 0ms; }
.list-enter-active:nth-child(2) { transition-delay: 60ms; }
.list-enter-active:nth-child(3) { transition-delay: 120ms; }

/* ---------- form expand ---------- */
.expand-enter-active,
.expand-leave-active {
  transition: opacity .25s ease, transform .25s ease;
}
.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* ---------- modal fade ---------- */
.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .list-enter-active,
  .list-leave-active,
  .expand-enter-active,
  .expand-leave-active,
  .fade-enter-active,
  .fade-leave-active,
  .actions { transition: none; }
}

/* ---------- mobile ---------- */
@media (max-width: 640px) {
  .form-grid { grid-template-columns: 1fr; }
  .row {
    grid-template-columns: 2.2rem 1fr;
    row-gap: 0.6rem;
    padding: 1rem 0.5rem;
  }
  .actions {
    grid-column: 1 / -1;
    opacity: 1;
    transform: none;
  }
  .pagination {
    flex-direction: column;
    gap: 0.75rem;
  }
}
</style>