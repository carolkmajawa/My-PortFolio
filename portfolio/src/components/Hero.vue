<template>
  <section class="hero">
    <div class="hero-text">
      <div class="top-row">
        <p class="eyebrow">Frontend Developer</p>

        <div class="cta">
          <button class="btn primary" @click="$emit('navigate', 3)">
            View Projects
          </button>
          <button class="btn ghost" @click="$emit('navigate', 4)">
            Get in Touch
          </button>
        </div>
      </div>

      <p class="statement">
        Astronomy isn’t just about the stars; it's about understanding our
        place in the universe. Carol is inspired by the power of technology
        to uncover cosmic mysteries and expand human knowledge. She’s driven
        to create innovative systems that will turn not only vast celestial
        data but general industry challenges into opportunities. Through
        technology, she hopes to bring humanity closer to testable discovery
        to unlock human understanding.
      </p>
    </div>

    <div class="hero-photo">
      <div class="ring"></div>
      <img :src="photo" alt="Carol Khembo" />
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
  emits: ["navigate"],
  data() {
    return {
      // Change the filename below to match your actual photo
      photo: require("@/assets/headshort.jpg"),
    };
  },
};
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  align-items: center;
  height: calc(100vh - var(--topbar-h));
  padding: 2rem 0;
  text-align: left;
  overflow: hidden;
}

.hero-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

/* eyebrow + buttons on one row */
.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  margin: 0 0 1.5rem;
  flex-wrap: wrap;
}

.eyebrow {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--green);
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--green);
  border-radius: 999px;
  margin: 0;
}

.cta {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

h1 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
}

.accent { color: var(--green); }

.statement {
  max-width: 55ch;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--muted);
  margin: 0 0 1.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.55rem 1.1rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform .15s, background .2s, color .2s, border-color .2s;
}

.btn.primary {
  background: var(--green);
  color: #0A0A0A;
}
.btn.primary:hover {
  background: var(--green-dark);
  transform: translateY(-1px);
}

.btn.ghost {
  background: transparent;
  color: var(--text);
  border-color: var(--border);
}
.btn.ghost:hover {
  border-color: var(--green);
  color: var(--green);
}

/* ---------- photo with animated ring ---------- */
.hero-photo {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 320px;
  height: 320px;
  margin: 0 auto;
  align-self: center;
}

.hero-photo img {
  position: relative;
  z-index: 1;
  width: 280px;
  height: 280px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid var(--black);
  background: var(--black-soft);
}

.ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    var(--green) 90deg,
    transparent 180deg,
    var(--green) 270deg,
    transparent 360deg
  );
  animation: spin 6s linear infinite;
  filter: blur(1px);
}

.ring::after {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  background: var(--black);
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .ring { animation: none; }
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
    height: auto;
    padding: 2rem 0;
  }
  .hero-text { align-items: center; }
  .top-row {
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
  }
  .cta { justify-content: center; }
  .hero-photo { width: 220px; height: 220px; }
  .hero-photo img { width: 190px; height: 190px; }
}
</style>