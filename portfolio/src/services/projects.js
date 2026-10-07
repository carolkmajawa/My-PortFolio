import { projectsService } from "@/services/projects";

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
      projects: [],
      newProject: { title: "", description: "", link: "" },
    };
  },
  computed: {
    totalPages() {
      return Math.max(1, Math.ceil(this.projects.length / this.perPage));
    },
    pagedProjects() {
      const start = (this.page - 1) * this.perPage;
      return this.projects.slice(start, start + this.perPage);
    },
  },
  watch: {
    projects() {
      if (this.page > this.totalPages) this.page = this.totalPages;
    },
  },
  async mounted() {
    this.projects = await projectsService.list();
  },
  methods: {
    viewProject(link) {
      if (link) window.open(link, "_blank", "noopener");
    },
    openModal(p) {
      this.selectedProject = p;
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
    async addProject() {
      await projectsService.create({
        name: this.newProject.title.trim(),
        description: this.newProject.description.trim(),
        link: this.newProject.link.trim(),
      });
      this.projects = await projectsService.list();
      this.newProject = { title: "", description: "", link: "" };
      this.showForm = false;
      this.$nextTick(() => {
        this.page = this.totalPages;
      });
    },
    async removeProject(project) {
      await projectsService.remove(project.name);
      this.projects = await projectsService.list();
    },
  },
};