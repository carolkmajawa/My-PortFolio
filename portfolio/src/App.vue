<template>
  <div class="app">
    <nav class="topbar">
      <span class="logo">CK</span>
      <div class="links">
        <button
          v-for="(p, i) in pages"
          v-show="!p.hidden"
          :key="p.id"
          :class="{ active: current === i }"
          @click="current = i"
        >
          {{ p.label }}
        </button>
      </div>
    </nav>

    <main class="stage" :class="{ 'stage-home': current === 0 }">
      <component :is="pages[current].component" @navigate="goToPage" />
    </main>
  </div>
</template>

<script>
import Hero        from "./components/Hero.vue";
import About       from "./components/About.vue";
import Skills      from "./components/Skills.vue";
import Projects    from "./components/Projects.vue";
import Contact     from "./components/Contact.vue";
import ContactForm from "./components/ContactForm.vue";

export default {
  name: "App",
  components: { Hero, About, Skills, Projects, Contact, ContactForm },
  data() {
    return {
      current: 0,
      pages: [
        { id: "home",     label: "Home",     component: "Hero" },
        { id: "about",    label: "About",    component: "About" },
        { id: "skills",   label: "Skills",   component: "Skills" },
        { id: "projects", label: "Projects", component: "Projects" },
        { id: "contact",  label: "Contact",  component: "Contact" },
        { id: "email",    label: "Email",    component: "ContactForm", hidden: true },
      ],
    };
  },
  methods: {
    goToPage(target) {
      if (typeof target === "number") {
        this.current = target;
        return;
      }
      const i = this.pages.findIndex((p) => p.id === target);
      if (i !== -1) this.current = i;
    },
  },
};
</script>

<style>
:root {
  --green: #22C55E;
  --green-dark: #16A34A;
  --green-soft: rgba(34, 197, 94, 0.12);
  --black: #0A0A0A;
  --black-soft: #111111;
  --border: #1F1F1F;
  --text: #FFFFFF;
  --muted: #A1A1AA;
  --radius: 14px;
  --maxw: 1100px;
  --topbar-h: 72px;
  --font: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

* { box-sizing: border-box; }

html, body, #app {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: var(--black);
  color: var(--text);
  font-family: var(--font);
  font-size: 16px;
  line-height: 1.7;
}

a { color: var(--green); text-decoration: none; }
a:hover { text-decoration: underline; }
button { font-family: inherit; }

.app { min-height: 100vh; }

.topbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--topbar-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2.5rem;
  background: var(--black);
  border-bottom: 1px solid var(--border);
  z-index: 10;
}

.logo {
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: 2px;
  color: var(--green);
}

.links { display: flex; gap: 2rem; }
.links button {
  background: none;
  border: none;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--muted);
  cursor: pointer;
  padding: 0.4rem 0;
  transition: color .2s;
}
.links button:hover { color: var(--text); }
.links button.active { color: var(--green); }

.stage {
  padding: calc(var(--topbar-h) + 3rem) 2.5rem 4rem;
  max-width: var(--maxw);
  margin: 0 auto;
}

.stage-home {
  height: 100vh;
  padding-top: var(--topbar-h);
  padding-bottom: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.section-title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin: 0 0 2.5rem;
}
.section-title span { color: var(--green); margin-right: 0.5rem; }

@media (max-width: 640px) {
  .topbar { padding: 0 1.25rem; }
  .links { gap: 1rem; }
  .links button { font-size: 0.8rem; }
  .stage { padding: calc(var(--topbar-h) + 2rem) 1.25rem 3rem; }
}
</style>