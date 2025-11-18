<template>
  <div id="app" :style="{ backgroundColor: colors.secondaryColor }">
    <Navbar />
    <Hero />
    <About />
    <Services />
    <Projects />
    <Skills />
    <Contact />
    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Services from './components/Services.vue'
import Projects from './components/Projects.vue'
import Skills from './components/Skills.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navbar, Hero, About, Services, Projects, Skills, Contact, Footer
  },
  data() {
    return {
      colors: {
        primaryColor: '#AD3C10',
        secondaryColor: '#F9D9E8'
      }
    }
  }
}
</script>

<style>
body, html, #app {
  margin: 0;
  font-family: 'Segoe UI', open sans, sans-serif;
  background-color: #AD3C10;
}
</style>
