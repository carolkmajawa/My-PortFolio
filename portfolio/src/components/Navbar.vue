<template>
  <nav :style="{ backgroundColor: primaryColor, color: 'white' }" class="navbar">
    <div class="logo">CK</div>
    <button
      class="hamburger"
      @click="toggleMenu"
      :aria-expanded="menuOpen.toString()"
      aria-label="Toggle menu"
    >
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    </button>
    <ul :class="{ 'menu-active': menuOpen }">
      <li><a href="#about" @click="closeMenu">About</a></li>
      <li><a href="#services" @click="closeMenu">Services</a></li>
      <li><a href="#projects" @click="closeMenu">Projects</a></li>
      <li><a href="#skills" @click="closeMenu">Skills</a></li>
      <li><a href="#contact" class="contact-btn" @click="closeMenu">Contact</a></li>
    </ul>
  </nav>
</template>

<script>
import { ref } from 'vue';

export default {
  name: 'NavbarSection',
  props: {
    primaryColor: {
      type: String,
      default: '#AD3C10',
    },
  },
  setup() {
    const menuOpen = ref(false);
    function toggleMenu() {
      menuOpen.value = !menuOpen.value;
    }
    function closeMenu() {
      menuOpen.value = false;
    }
    return { menuOpen, toggleMenu, closeMenu };
  },
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 1rem 3rem;
  align-items: center;
  font-weight: 600;
  z-index: 1000;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.1);
  background-color: var(--bg-color, #ad3c10);
  color: white;
}

.logo {
  font-size: 1.6rem;
  font-weight: bold;
  background-color: #f9d9e8;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  color: #ad3c10;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 6px rgb(161 60 16 / 0.4);
  user-select: none;
}

ul {
  list-style: none;
  display: flex;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
}

a {
  color: white;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 8px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

a:hover,
a:focus {
  background-color: #f9d9e8;
  color: #ad3c10;
  outline: none;
  text-decoration: none;
}

.contact-btn {
  background-color: #f9d9e8;
  color: #ad3c10;
  font-weight: bold;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.contact-btn:hover,
.contact-btn:focus {
  background-color: #d6b5ae;
  color: #6d2d16;
}

.hamburger {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1100;
}

.bar {
  height: 3px;
  width: 100%;
  background-color: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

@media (max-width: 768px) {
  .hamburger {
    display: flex;
  }

  ul {
    position: absolute;
    top: 60px;
    right: 2rem;
    background-color: #ad3c10;
    flex-direction: column;
    padding: 1rem;
    margin: 0;
    list-style: none;
    display: none;
    width: 200px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  }

  ul.menu-active {
    display: flex;
  }

  li {
    margin-bottom: 1rem;
  }

  a {
    padding: 8px 10px;
    font-weight: 600;
    color: white;
    display: block;
    border-radius: 4px;
  }

  a:hover {
    background-color: #f9d9e8;
    color: #ad3c10;
  }
}
</style>
