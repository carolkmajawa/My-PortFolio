<template>
  <section id="about" class="about-section" ref="aboutSection">
    <h2>-- ABOUT CAROL --</h2>

    <div v-if="phase === 'typing'" class="content">
      <img :src="headshotImg" alt="Carol Khembo" class="profile-pic" />
      <p class="typed-text">{{ typedText }}</p>
    </div>

    <div v-else class="scroll-keywords-wrapper">
      <div class="marquee" :class="{ 'animate': scrolling }" @animationend="onScrollEnd">
        <span>#UX/UI Designer</span>
        <span>#UX Researcher</span>
        <span>#Product Manager</span>
        <span>#Front-End Dev</span>
      </div>
      <h3 class="software-engineer">SOFTWARE DEVELOPER</h3>
    </div>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import headshot from '../assets/headshort.jpg';

export default {
  name: 'AboutSection',
  setup() {
    const headshotImg = headshot;
    const fullText =
      "My name is Carol Khembo Majawa and I'm a Software Developer. Carol’s upbringing in rural Malawi sparked a passion to bridge the tech gap. She is committed to digital innovation for economic progress.";
    const typedText = ref('');
    const phase = ref('idle'); // idle, typing, scrolling
    const scrolling = ref(false);
    const aboutSection = ref(null);
    let typingTimer = null;
    let viewportObserver;

    onMounted(() => {
      viewportObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && phase.value === 'idle') {
            startTyping();
          }
        });
      });
      if (aboutSection.value) viewportObserver.observe(aboutSection.value);
    });

    onBeforeUnmount(() => {
      if (viewportObserver && aboutSection.value) viewportObserver.unobserve(aboutSection.value);
      clearTimeout(typingTimer);
    });

    function startTyping() {
      phase.value = 'typing';
      typedText.value = '';
      let currentIndex = 0;

      function typeNextChar() {
        if (currentIndex < fullText.length) {
          typedText.value += fullText[currentIndex];
          currentIndex++;
          typingTimer = setTimeout(typeNextChar, 40); // adjusted for smooth human-like typing
        } else {
          phase.value = 'scrolling';
          scrolling.value = true;
        }
      }
      typeNextChar();
    }

    // Called when the scrolling animation ends (using CSS animationend event)
    function onScrollEnd() {
      scrolling.value = false;
      phase.value = 'typing';
      typedText.value = '';
      startTyping();
    }

    return {
      headshotImg,
      typedText,
      phase,
      scrolling,
      aboutSection,
      onScrollEnd,
    };
  },
};
</script>

<style scoped>
.about-section {
  background: #f9d9e8;
  color: #ad3c10;
  padding: 3rem 4rem;
  text-align: center;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgb(161 60 16 / 0.25);
  max-width: 900px;
  margin: 0 auto 4rem;
}

.content {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
}

.profile-pic {
  max-width: 160px;
  border-radius: 50%;
  box-shadow: 0 8px 15px rgb(161 60 16 / 0.4);
  flex-shrink: 0;
}

.typed-text {
  max-width: 600px;
  font-size: 1.2rem;
  line-height: 1.6;
  text-align: left;
  font-weight: 600;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.scroll-keywords-wrapper {
  position: relative;
  white-space: nowrap;
  overflow: hidden;
  padding: 1rem 0;
}

.marquee {
  display: inline-block;
  padding-left: 100%;
  font-weight: 700;
  font-size: 1.3rem;
  user-select: none;
  color: #ad3c10;
}

.marquee span {
  display: inline-block;
  margin-right: 3rem;
}

.animate {
  animation: marqueeScroll 12s linear forwards;
}

@keyframes marqueeScroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

.software-engineer {
  font-size: 2rem;
  font-weight: bold;
  margin-top: 1rem;
  text-shadow: 1px 1px 5px rgb(0 0 0 / 0.15);
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ad3c10;
}
</style>
