<template>
  <section id="skills" class="skills-section">
    <h2>-- SKILLS --</h2>
    <div class="skills-container">
      <div class="intro-text">
        <p>
          As an entry level developer in the tech industry, I have developed a diverse set of creative skills that have been invaluable in my work. Here's a brief overview of my creative abilities and experiences.
        </p>
      </div>
      <div class="skills-list">
        <div
          v-for="skill in skills"
          :key="skill.name"
          class="skill-bar"
          @mouseenter="showTooltip(skill.name)"
          @mouseleave="hideTooltip"
        >
          <div class="skill-info">
            <span>{{ skill.name }}</span>
            <span>{{ skill.percentage }}%</span>
          </div>
          <div
            class="progress-container"
            role="progressbar"
            :aria-valuenow="skill.percentage"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              class="progress-fill"
              :style="{ width: skill.percentage + '%', backgroundColor: primaryColor }"
            ></div>
          </div>

          <!-- Tooltip -->
          <div
            v-if="tooltipVisible && tooltipSkill === skill.name"
            class="tooltip-card"
          >
            <p>{{ skillDescriptions[skill.name] }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "SkillsSection",
  data() {
    return {
      primaryColor: "#cf6034ff",
      tooltipVisible: false,
      tooltipSkill: "",
      skills: [
        { name: "Back-End Development", percentage: 80 },
        { name: "UX Research", percentage: 90 },
        { name: "UX/UI Design", percentage: 90 },
        { name: "Front-End Development", percentage: 80 },
        { name: "Product Management", percentage: 80 },
      ],
      skillDescriptions: {
        "Back-End Development":
          "Building server-side logic, RESTful APIs, database management, authentication, and integrations to ensure a robust and scalable backend.",
        "UX Research":
          "Understanding user needs and behaviors through research techniques to improve user experience.",
        "UX/UI Design":
          "Designing user interfaces and user experience flows that are intuitive and engaging.",
        "Front-End Development":
          "Implementing visual elements and interactions using React, Vue, or other frameworks.",
        "Product Management":
          "Coordination and strategy to build products that meet market and user needs.",
      },
    };
  },
  methods: {
    showTooltip(skillName) {
      this.tooltipSkill = skillName;
      this.tooltipVisible = true;
    },
    hideTooltip() {
      this.tooltipVisible = false;
      this.tooltipSkill = "";
    },
  },
};
</script>

<style scoped>
.skills-section {
  background: #f5f2f2ff;
  padding: 2rem 4rem;
  color: #ad3c10;
  max-width: 900px;
  margin: 0 auto 3rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(172, 132, 84, 0.15);
}

h2 {
  text-align: center;
  margin-bottom: 2rem;
  font-weight: 800;
  letter-spacing: 2px;
}

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 6rem;
  justify-content: center;
  align-items: flex-start;
}

.intro-text {
  flex: 1 1 300px;
  font-size: 1.1rem;
  line-height: 1.6;
  padding: 1rem;
  background: linear-gradient(135deg, #ad3c10, #f9d9e8, #f27a54);
  border-radius: 12px;
  color: white;
  box-shadow: 0 6px 15px rgba(161, 130, 80, 0.3);
}

.skills-list {
  flex: 1 1 400px;
  min-width: 300px;
}

.skill-bar {
  margin-bottom: 1.25rem;
  width: 100%;
  position: relative;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 6px;
  letter-spacing: 0.03em;
}

.progress-container {
  background: #c4c3c3ff;
  border-radius: 20px;
  height: 26px;
  overflow: hidden;
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.12);
}

.progress-fill {
  height: 100%;
  border-radius: 20px;
  transition: width 0.6s ease;
  background-color: var(--primary-color);
  box-shadow: 0 0 10px var(--primary-color);
}

:root {
  --primary-color: #cf6034ff;
}

/* Tooltip styling */
.tooltip-card {
  position: absolute;
  top: 110%;
  left: 50%;
  transform: translateX(-50%);
  background-color: #ad3c10;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  width: 250px;
  font-size: 0.9rem;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(161, 130, 80, 0.25);
  z-index: 10;
  pointer-events: none;
  user-select: none;
  animation: fadeInTooltip 0.3s ease;
}

@keyframes fadeInTooltip {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
