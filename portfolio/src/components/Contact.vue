<template>
  <section class="contact">
    <h2 class="section-title"><span>04.</span> Get in Touch</h2>

    <p class="lead">
      I'm currently open to all roles aligning with my skills and freelance work and willing to learn more skills.
      Pick whichever way suits you best or head to the
      <button class="inline-link" @click="goToEmail">Email</button> page to send a note directly.
    </p>

    <div class="cards">
      <button class="contact-card" @click="goToEmail">
        <span class="label">Email</span>
        <span class="value">khembocarol@gmail.com</span>
      </button>

      <a
        class="contact-card"
        href="https://github.com/carolkmajawa"
        target="_blank"
        rel="noopener"
      >
        <span class="label">GitHub</span>
        <span class="value">@carolkmajawa</span>
      </a>

      <a
        class="contact-card"
        href="https://www.linkedin.com/in/carolkhembo"
        target="_blank"
        rel="noopener"
      >
        <span class="label">LinkedIn</span>
        <span class="value">carolkhembo</span>
      </a>
    </div>

    <footer class="foot">
      © {{ year }} Carol Khembo. All rights reserved.
    </footer>
  </section>
</template>

<script>
export default {
  name: "ContactSection",
  computed: {
    year() {
      return new Date().getFullYear();
    },
  },
  methods: {
    goToEmail() {
      this.$emit("navigate", "email");
    },
  },
};
</script>

<style scoped>
.contact {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.lead {
  max-width: 55ch;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--muted);
  margin: 0 0 2.5rem;
}

/* Inline "Email" button styled like a link */
.inline-link {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  color: var(--green);
  cursor: pointer;
  text-decoration: none;
  transition: color .2s, text-decoration .2s;
}
.inline-link:hover {
  color: var(--green-dark);
  text-decoration: underline;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
  margin-bottom: 3rem;
}

.contact-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.25rem 1.5rem;
  background: var(--black-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  text-decoration: none;
  cursor: pointer;
  text-align: left;
  font: inherit;
  color: inherit;
  transition: border-color .2s, transform .2s, box-shadow .2s;
}
.contact-card:hover {
  border-color: var(--green);
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(34, 197, 94, 0.12);
  text-decoration: none;
}

.label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--green);
}

.value {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text);
  word-break: break-word;
}

.foot {
  margin-top: auto;
  font-size: 0.875rem;
  color: #555;
  border-top: 1px solid var(--border);
  padding-top: 1.5rem;
}
</style>