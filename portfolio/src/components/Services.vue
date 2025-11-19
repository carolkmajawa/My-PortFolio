<template>
  <section id="services" class="services-section">
    <h2>-- SERVICES PROVIDED --</h2>
    <div class="services-cards">
      <div class="card">
        <h3>
          Designing
          <a href="https://www.figma.com" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="Figma">
            <font-awesome-icon :icon="['fab', 'figma']" />
          </a>
        </h3>
        <ul>
          <li>Wire-Frames</li>
          <li>Web-Sites</li>
          <li>Dash-Boards</li>
          <li>Logo</li>
          <li>Brand guilds</li>
        </ul>
        <p>Designing, evaluating, and enhancing software solutions according to user needs.</p>
      </div>
      <div class="card">
        <h3>
          App Development
          <a href="https://github.com/carolkmajawa/My-PortFolio" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="GitHub">
            <font-awesome-icon :icon="['fab', 'github']" />
          </a>
        </h3>
        <ul>
          <li>Web-Sites</li>
          <li>Mobile Development</li>
          <li>USSD/SMS Development</li>
          <li>Dashboard Development</li>
        </ul>
        <p>Developing user-friendly applications that meet client needs.</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServicesSection',
};
</script>

<style scoped>
.services-section {
  background: #fff;
  padding: 2rem 4rem;
  text-align: center;
}

.services-cards {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto 1rem;
}

.card {
  flex: 1 1 280px; /* base width 280px */
  max-width: 350px;
  background: #F9D9E8;
  border-radius: 12px;
  padding: 2rem;
  color: #AD3C10;
  box-shadow: 0px 10px 10px #AD3C10;
  text-align: left;
  position: relative;
}

h3 {
  margin-top: 0;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.icon-link {
  color: #AD3C10;
  font-size: 1.5rem;
  margin-left: 0.5rem;
  transition: color 0.3s ease;
}

.icon-link:hover {
  color: #6d2d16ff;
  cursor: pointer;
}

ul {
  padding-left: 1.2rem;
  margin-bottom: 1rem;
}

p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.4;
}

/* Responsive styles */
@media (max-width: 768px) {
  .services-section {
    padding: 1rem 2rem;
  }
  .services-cards {
    gap: 1rem;
  }
  .card {
    flex: 1 1 100%;
    max-width: 100%;
    margin-bottom: 1.5rem;
    padding: 1.5rem;
  }
  h2 {
    font-size: 1.5rem;
  }
  .icon-link {
    font-size: 1.2rem;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.3rem;
  }
  h3 {
    font-size: 1.1rem;
  }
  p {
    font-size: 0.9rem;
  }
}
</style>
