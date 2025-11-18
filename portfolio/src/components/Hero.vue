<template>
  <section class="hero" :style="{ backgroundColor: secondaryColor }" ref="heroSection">
    <div class="background-image"></div>

    <div class="floating-languages">
      <span v-for="(lang, index) in languages" :key="index" class="language">
        {{ lang }}
      </span>
    </div>

    <div class="content">
      <h1>I'm <span class="highlight">{{ name }}</span></h1>
      <h2>A Software Developer Based in Malawi</h2>
      <button class="btn primary-btn" @mouseover="hover=true" @mouseleave="hover=false" :style="buttonStyle">Hire Me</button>
      <button class="btn secondary-btn">View Portfolio</button>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection',
  data() {
    return {
      name: 'Carol Khembo',
      hover: false,
      primaryColor: '#AD3C10',
      secondaryColor: '#F9D9E8',
      languages: [
        'JavaScript', 'Python', 'Django', 'Vue.js', 'React', 'Node.js', 'TypeScript', 'TailwindCSS', 'Kotline', 'Next', 'Html', 'CSS', 'C++', 'Node.js', 'SQL', ''
      ]
    }
  },
  computed: {
    buttonStyle() {
      return {
        backgroundColor: this.hover ? '#e05926' : this.primaryColor,
        color: 'white',
        border: 'none',
        padding: '12px 32px',
        fontWeight: 'bold',
        fontSize: '1rem',
        borderRadius: '8px',
        cursor: 'pointer',
        marginRight: '16px',
        transition: 'background-color 0.3s',
      }
    }
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  padding: 3rem 0;
  text-align: center;
  overflow: hidden;
  color: #f0ecebff;
  height: 100%;
  height:100vh;
}

.background-image {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image: url('@/assets/index_files/c0761e29d2259d9624a7fe3ef1467d34.0000000.jpg');
  background-size: cover;
  background-position: center;
  opacity: 1.15;
  z-index: 0;

  height: 100vh;
  min-height: 600px;
}

.floating-languages {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}

.language {
  position: absolute;
  font-weight: bold;
  font-size: 1rem;
  color: #f8f5f4ff;
  animation-name: floatUp;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
  animation-duration: 5s;
  opacity: 0;
  user-select: none;
}

.language:nth-child(1) {
  left: 10%; top: 80%;
  animation-delay: 0s;
}
.language:nth-child(2) {
  left: 25%; top: 75%;
  animation-delay: 1s;
}
.language:nth-child(3) {
  left: 40%; top: 85%;
  animation-delay: 2s;
}
.language:nth-child(4) {
  left: 55%; top: 70%;
  animation-delay: 3s;
}
.language:nth-child(5) {
  left: 70%; top: 80%;
  animation-delay: 4s;
}
.language:nth-child(6) {
  left: 85%; top: 75%;
  animation-delay: 1.5s;
}
.language:nth-child(7) {
  left: 20%; top: 35%;
  animation-delay: 2.5s;
}
.language:nth-child(8) {
  left: 60%; top: 80%;
  animation-delay: 0.5s;
}
.language:nth-child(9) {
  left: 66%; top: 60%;
  animation-delay: 0.2s;
}
.language:nth-child(10) {
  left: 90%; top: 40%;
  animation-delay: 1.2s;
}

.language:nth-child(11) {
  left: 5%; top: 10%;
  animation-delay: 3.2s;
}
.language:nth-child(12) {
  left: 2%; top: 70%;
  animation-delay: 2.5s;
}

.language:nth-child(13) {
  left: 82%; top: 80%;
  animation-delay: 1.7s;
}

.language:nth-child(14) {
  left: 2%; top: 20%;
  animation-delay: 1.7s;
}
.language:nth-child(15) {
  left: 52%; top: 25%;
  animation-delay: 3s;
}
@keyframes floatUp {
  0% {
    transform: translateY(0);
    opacity: 0.9;
  }
  100% {
    transform: translateY(-50px);
    opacity: 0.9;
  }
}

.content {
  position: relative;
  margin-top: 8cm;
  z-index: 2;
}

.highlight {
  color: #ee5d24ff;
}

.btn {
  border-radius: 8px;
  cursor: pointer;
}
.secondary-btn {
  background: #F9D9E8;
  color: #AD3C10;
  font-weight: bold;
  border: 2px solid #AD3C10;
  padding: 11px 28px;
}
.secondary-btn:hover {
  background: #e6ced4;
}
</style>
