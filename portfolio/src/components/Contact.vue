<template>
  <section id="contact" class="contact-section">
    <h2>-- GET IN TOUCH --</h2>
    <div class="contact-info">
      <div>
        <p>
          <font-awesome-icon icon="user" />
          <strong>Name</strong><br />
          Carol M. Khembo
        </p>
        <p>
          <font-awesome-icon icon="phone" />
          <strong>Phone number</strong><br />
          +265 894342866
        </p>
        <p>
          <font-awesome-icon icon="map-marker-alt" />
          <strong>Location</strong><br />
          Malawi, Blantyre, Chigumula
        </p>
        <p>
          <font-awesome-icon icon="envelope" />
          <strong>Email</strong><br />
          <a href="mailto:khembocarol@gmail.com">khembocarol@gmail.com</a>
        </p>
        <p>
          <font-awesome-icon :icon="['fab', 'linkedin']" />
          <strong>LinkedIn</strong><br />
          <a
            href="https://www.linkedin.com/in/carolkhembo"
            target="_blank"
            rel="noopener noreferrer"
            >carolkhembo</a
          >
        </p>
      </div>
      <form @submit.prevent="handleSubmit">
        <input type="text" v-model="form.name" placeholder="Full Name" required />
        <input type="email" v-model="form.email" placeholder="Email" required />
        <input type="text" v-model="form.subject" placeholder="Subject" required />
        <textarea v-model="form.message" placeholder="Message" required></textarea>
        <button type="submit">Send</button>
      </form>
    </div>
  </section>
</template>

<script>
export default {
  name: "ContactSection",
  data() {
    return {
      form: { name: "", email: "", subject: "", message: "" },
    };
  },
  methods: {
    handleSubmit() {
      alert("Message sent! Thank You.");
      this.form = { name: "", email: "", subject: "", message: "" };
    },
  },
};
</script>

<style scoped>
p > svg,
p > .fa-icon {
  margin-right: 8px;
  color: #ad3c10;
  vertical-align: middle;
}

h2 {
  margin: 1rem auto 2rem;
  text-align: center;
  font-weight: 700;
  color: #ad3c10;
}

.contact-section {
  background: #fcf9faff;
  padding: 2rem 4rem;
  color: #ad3c10;
}

.contact-info {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  max-width: 900px;
  margin: 0 auto;
}

.contact-info > div {
  max-width: 320px;
  background: #f9d9e8;
  flex: 1 1 320px;
  padding: 2rem 1.5rem;
  box-shadow: 0px 10px 10px #ad3c10;
  border-radius: 12px;
  text-align: left;
}

form {
  display: flex;
  flex-direction: column;
  max-width: 320px;
  gap: 1rem;
  background: #fcf9faff;
  flex: 1 1 320px;
  padding: 2rem 2rem;
  box-shadow: 0px 10px 10px #b1adabff;
  border-radius: 12px;
}

input,
textarea {
  padding: 0.6rem;
  border: 2px solid #ad3c10;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
}

input:focus,
textarea:focus {
  outline-color: #ad3c10;
  box-shadow: 0px 10px 10px #9c7a69ff;
}

button {
  background-color: #ad3c10;
  color: white;
  padding: 10px 20px;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  box-shadow: 0px 10px 10px #cecccbff;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #6d2d16ff;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .contact-section {
    padding: 1rem 2rem;
  }
  .contact-info {
    gap: 1.5rem;
  }
  .contact-info > div,
  form {
    flex: 1 1 100%;
    max-width: 100%;
    padding: 1.5rem;
  }
}
</style>
