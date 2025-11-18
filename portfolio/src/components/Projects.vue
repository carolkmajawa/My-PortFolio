<template>
  <section id="projects" class="projects-section">
    <h2>-- PROJECTS --</h2>

    <transition-group name="list" tag="div" class="project-list">
      <div v-for="project in projects" :key="project.name" class="project-card" @click="openModal(project)">
        <img :src="project.image" :alt="project.name" />
        <h3>{{ project.name }}</h3>
        <div class="button-bar">
          <button @click.stop="viewProject(project.link)">View</button>
          <button @click.stop="openModal(project)">Details</button>
        </div>
      </div>
    </transition-group>

    <!-- Modal -->
    <transition name="fade">
      <div v-if="modalOpen" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
          <h3>{{ selectedProject.name }}</h3>
          <p>{{ selectedProject.description }}</p>
          <button class="close-btn" @click="closeModal">Close</button>
        </div>
      </div>
    </transition>
  </section>
</template>

<script>
export default {
  name: "ProjectsSection",
  data() {
    return {
      modalOpen: false,
      selectedProject: null,
      projects: [
        {
          name: "MlimiZone",
          image: require("@/assets/Informational Website.png"),
          link: "https://mlimizone.vercel.app/",
          description: "A platform simplifying market connectivity for farmers and wholesalers."
        },
        {
          name: "RenewIt",
          image: require("@/assets/Informational Website (1).png"),
          link: "https://superlative-hummingbird-95917d.netlify.app/",
          description: "A renewal service platform for various utilities and subscriptions."
        },
        {
          name: "Tiyanjane Farm'z",
          image: require("@/assets/Group 48095609 (1).png"),
          link: "https://tiyanjaneapp.netlify.app/",
          description: "A farm management and produce marketplace application."
        },
        {
          name: "Kilimanjaro",
          image: require("@/assets/Group 48095723.png"),
          link: "https://kilimanjaro-energies-pint.vercel.app/",
          description: "A renewable energy-focused project targeting clean energy adoption."
        }
      ]
    };
  },
  methods: {
    viewProject(link) {
      window.open(link, "_blank");
    },
    openModal(project) {
      this.selectedProject = project;
      this.modalOpen = true;
    },
    closeModal() {
      this.modalOpen = false;
      this.selectedProject = null;
    }
  }
};
</script>

<style scoped>
.projects-section {
  padding: 2rem;
  background-color: #f9d9e8;
  text-align: center;
}
h2 {
  margin-bottom: 2rem;
  color: #ad3c10;
}

/* List animation */
.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
.list-enter-active, .list-leave-active {
  transition: all 0.6s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* Cards */
.project-card {
  background: linear-gradient(135deg, #AD3C10, #F9D9E8, #F27A54);
  border-radius: 12px;
  box-shadow: 0 8px 20px rgb(161 130 80 / 0.2);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 350px;
  padding: 1rem;
  color: white;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.project-card:hover {
  transform: scale(1.07);
  box-shadow: 0 15px 40px rgb(161 130 80 / 0.6);
}

.project-card img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 1rem;
}

.project-card h3 {
  margin: 0;
  flex-grow: 1;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
}

.button-bar {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.button-bar button {
  background-color: rgba(255, 255, 255, 0.9);
  border: none;
  color: #AD3C10;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.button-bar button:hover {
  background-color: #e6a063;
  color: white;
}

/* Modal overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
}
.modal-content {
  width: 90%;
  max-width: 500px;
  background: white;
  border-radius: 12px;
  padding: 2rem;
  color: #333;
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  animation: fadeIn 0.3s ease;
}
.modal-content h3 {
  margin-top: 0;
  color: #ad3c10;
}
.close-btn {
  margin-top: 1.5rem;
  background: #ad3c10;
  border: none;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.close-btn:hover {
  background-color: #7b2200;
}

@keyframes fadeIn {
  from {opacity: 0;}
  to {opacity: 1;}
}
</style>
