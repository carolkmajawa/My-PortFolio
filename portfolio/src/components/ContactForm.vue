<template>
  <section class="email-page">
    <h2 class="section-title"><span>05.</span> Send an Email</h2>

    <p class="lead">
      Fill in the form and your message will go straight to my inbox.
      I usually reply within a day.
    </p>

    <div class="layout">
      <!-- Left: info -->
      <aside class="info">
        <h3>Direct</h3>
        <ul>
          <li>
            <span class="label">Email</span>
            <a href="mailto:khembocarol@gmail.com">khembocarol@gmail.com</a>
          </li>
          <li>
            <span class="label">Based in</span>
            <span>Malawi, Blantyre</span>
          </li>
          <li>
            <span class="label">Reply time</span>
            <span>Within 24 hours</span>
          </li>
        </ul>
      </aside>

      <!-- Right: form -->
      <form class="contact-form" @submit.prevent="handleSubmit">
        <div v-if="status.message" :class="['status', status.type]">
          {{ status.message }}
        </div>

        <div class="field">
          <label for="cf-name">Your Name</label>
          <input
            id="cf-name"
            type="text"
            v-model="form.name"
            placeholder="Jane Doe"
            required
            :disabled="isSending"
          />
        </div>

        <div class="field">
          <label for="cf-email">Your Email</label>
          <input
            id="cf-email"
            type="email"
            v-model="form.email"
            placeholder="you@example.com"
            required
            :disabled="isSending"
          />
        </div>

        <div class="field">
          <label for="cf-subject">Subject</label>
          <input
            id="cf-subject"
            type="text"
            v-model="form.subject"
            placeholder="What's this about?"
            required
            :disabled="isSending"
          />
        </div>

        <div class="field">
          <label for="cf-message">Message</label>
          <textarea
            id="cf-message"
            v-model="form.message"
            placeholder="Write your message here..."
            rows="6"
            required
            :disabled="isSending"
          ></textarea>
        </div>

        <button type="submit" class="submit" :disabled="isSending">
          <span v-if="isSending">Sending...</span>
          <span v-else>Send Message</span>
          <svg
            v-if="!isSending"
            class="arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </form>
    </div>
  </section>
</template>

<script>
export default {
  name: "ContactForm",
  data() {
    return {
      isSending: false,
      status: { message: "", type: "" },
      // Replace with your Web3Forms access key from https://web3forms.com
      accessKey: "YOUR_ACCESS_KEY_HERE",
      form: {
        name: "",
        email: "",
        subject: "",
        message: "",
      },
    };
  },
  methods: {
    async handleSubmit() {
      this.isSending = true;
      this.status = { message: "", type: "" };

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: this.accessKey,
            name: this.form.name,
            email: this.form.email,
            subject: this.form.subject,
            message: this.form.message,
            to: "khembocarol@gmail.com",
          }),
        });

        const data = await response.json();

        if (data.success) {
          this.status = {
            message: "Message sent! I'll get back to you soon.",
            type: "success",
          };
          this.form = { name: "", email: "", subject: "", message: "" };
        } else {
          throw new Error(data.message || "Something went wrong");
        }
      } catch (error) {
        this.status = {
          message:
            "Failed to send. Please email me directly at khembocarol@gmail.com",
          type: "error",
        };
      } finally {
        this.isSending = false;
      }
    },
  },
};
</script>

<style scoped>
/* ===============================
   Colour palette
   ---------------------------------
   Army green form:   #4B5320  (dark olive)
   Army green darker: #3A4018  (for the deep background)
   Light green text:  #B7E4A0  (soft, readable)
   Light green border:#8FBF6A  (matches the palette)
   =============================== */

.email-page {
  height: 100%;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.lead {
  max-width: 55ch;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--muted);
  margin: 0 0 2rem;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 2.5rem;
  align-items: start;
}

/* ----- info panel ----- */
.info {
  background: rgba(4, 50, 18, 0.55);              /* deep army green */
  border: 1px solid #066434;         /* light green border */
  border-radius: var(--radius);
  padding: 1.5rem;
  color: #eef1ed;                    /* light green text */
}
.info h3 {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #CFF2B6;
  margin: 0 0 1rem;
}
.info ul { list-style: none; padding: 0; margin: 0; }
.info li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid rgba(91, 198, 9, 0.35);
}
.info li:last-child { border-bottom: none; }
.info .label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #ecf2e9;
}
.info a {
  color: #50de09;
  font-weight: 50;
  font-family: italic;
  text-decoration: none;
  transition: color .2s;
}
.info a:hover { color: #E4FBD2; text-decoration: underline; }
.info li > span:last-child { color: #50de09; font-weight:50; font-family: italic;}

/* ----- form ----- */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: rgba(6, 48, 19, 0.55);                    /* army green */
  border: 2px solid #04652a;               /* light green border */
  padding: 1.75rem;
  border-radius: 14px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.45);
  color: #e7ede3;                          /* light green text */
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #CFF2B6;                          /* lighter green for labels */
}

input,
textarea {
  padding: 0.7rem 0.9rem;
  background: rgba(1, 14, 5, 0.55);      /* dark army green tint */
  border: 1px solid #13834e;
  border-radius: 8px;
  color: #E9FFD9;                          /* brighter light green text */
  font-family: inherit;
  font-size: 0.9rem;
  transition: border-color .2s, background .2s, box-shadow .2s;
}
input::placeholder,
textarea::placeholder {
  color: rgba(95, 195, 46, 0.55);
  font-family: italic;
}
input:hover,
textarea:hover {
  border-color: #A5D68C;
}
input:focus,
textarea:focus {
  outline: none;
  border-color: #CFF2B6;
  background: rgba(10, 73, 12, 0.8);
  box-shadow: 0 0 0 3px rgba(183, 228, 160, 0.25);
}
input:disabled,
textarea:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
textarea {
  resize: vertical;
  min-height: 120px;
  line-height: 1.6;
}

/* ----- submit ----- */
.submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1.4rem;
  background: #043c08;                     /* light green button */
  color: #e3efe6;                          /* dark army green text */
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  align-self: flex-start;
  margin-top: 0.25rem;
  transition: background .2s, transform .15s, box-shadow .2s;
}
.submit:hover:not(:disabled) {
  background: #119e2d;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(38, 105, 5, 0.35);
}
.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.arrow { transition: transform .2s; }
.submit:hover:not(:disabled) .arrow { transform: translateX(3px); }

/* ----- status ----- */
.status {
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  font-size: 0.85rem;
  line-height: 1.5;
  border-left: 3px solid transparent;
}
.status.success {
  background: rgba(20, 29, 15, 0.15);
  color: #CFF2B6;
  border-left-color: #8FBF6A;
}
.status.error {
  background: rgba(239, 68, 68, 0.15);
  color: #FCA5A5;
  border-left-color: #ef4444;
}

/* ----- mobile ----- */
@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
</style>