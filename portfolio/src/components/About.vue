<template>
  <section class="about">
    <div class="head">
      <h2 class="section-title"><span>01.</span> About Me</h2>

      <div class="cv-actions">
        <a class="cv-download" :href="cvUrl" download="Carol-Khembo-CV.pdf">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download CV
        </a>

        <button class="cv-update" @click="openPin">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
          </svg>
          Update CV
        </button>
      </div>
    </div>

    <div class="grid">
      <div class="text">
        <p>
          I'm Carol, a Full Stack Software developer based in Malawi. I got
          into web development because I love the moment an idea turns into
          something you can actually click, scroll, and use.
        </p>
        <p>
          Most of my projects are built with <strong>different languages</strong>
          according to the project's needs, alongside modern JavaScript. The
          focus across all my work is responsive layout, accessibility, and
          clean, maintainable code. I've built dashboards, landing pages, a
          USSD and SMS platform, web apps, and mobile apps.
        </p>
        <p>
          Not only do I love coding, I also enjoy researching to gain more
          knowledge and information, and turning that data into designs that
          make ideas easy to understand. I also love managing my focus and
          making sure the work I deliver is of high quality.
        </p>
      </div>

      <aside class="facts">
        <h3>Quick facts</h3>
        <ul>
          <li><span>Location</span><span>Malawi</span></li>
          <li class="focus">
            <span>Focus</span>
            <span>
              Frontend, Backend, UX/UI Design, UX Research,
              Quality Assurance, Project Management,
              Data &amp; System Architecture
            </span>
          </li>

          <!-- Currently — editable inline -->
          <li class="currently">
            <span>Currently</span>

            <div class="current-value">
              <template v-if="!editingCurrent">
                <span class="current-text">{{ currentProject }}</span>
                <button
                  class="edit-btn"
                  @click="startEditCurrent"
                  title="Edit"
                  aria-label="Edit currently"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2.5"
                       stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                  </svg>
                </button>
              </template>

              <template v-else>
                <input
                  ref="currentInput"
                  v-model="currentDraft"
                  class="edit-input"
                  maxlength="60"
                  @keyup.enter="saveCurrent"
                  @keyup.esc="cancelEditCurrent"
                />
                <button class="mini-save" @click="saveCurrent" title="Save">✓</button>
                <button class="mini-cancel" @click="cancelEditCurrent" title="Cancel">×</button>
              </template>
            </div>
          </li>

          <li><span>Open to</span><span>Junior / Mid roles</span></li>
        </ul>
      </aside>
    </div>

    <Transition name="fade">
      <div v-if="modalOpen" class="overlay" @click.self="closeAll">
        <div class="panel" :class="{ wide: stage === 'upload' }">

          <template v-if="stage === 'pin'">
            <div class="panel-head">
              <span class="badge">Owner only</span>
              <h3>Enter PIN to update CV</h3>
              <p class="sub">4-digit code. Verified on the server.</p>
            </div>

            <div class="pin-row">
              <input
                ref="pinInput"
                v-model="pin"
                type="password"
                inputmode="numeric"
                maxlength="4"
                placeholder="••••"
                class="pin-input"
                @keyup.enter="submitPin"
              />
            </div>

            <p v-if="pinError" class="error">{{ pinError }}</p>

            <div class="panel-actions">
              <button class="btn ghost" @click="closeAll">Cancel</button>
              <button class="btn primary" :disabled="verifying" @click="submitPin">
                {{ verifying ? "Checking..." : "Confirm" }}
              </button>
            </div>
          </template>

          <template v-else>
            <div class="panel-head">
              <span class="badge ok">Unlocked</span>
              <h3>Replace your CV</h3>
              <p class="sub">Choose a PDF. It replaces the CV on the server.</p>
            </div>

            <div
              class="drop-zone"
              :class="{ dragging, filled: !!selectedFile }"
              @click="pickFile"
              @dragover.prevent="dragging = true"
              @dragleave.prevent="dragging = false"
              @drop.prevent="onDrop"
            >
              <template v-if="!selectedFile">
                <svg class="dz-icon" width="42" height="42" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" stroke-width="1.6"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <p class="dz-title">Click to choose a PDF</p>
                <p class="dz-hint">or drag &amp; drop the file here</p>
              </template>

              <template v-else>
                <div class="file-preview">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                       stroke="currentColor" stroke-width="2"
                       stroke-linecap="round" stroke-linejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <div class="file-info">
                    <span class="file-name">{{ selectedFile.name }}</span>
                    <span class="file-size">{{ prettySize }}</span>
                  </div>
                  <button class="file-remove" @click.stop="clearFile" title="Remove">×</button>
                </div>
              </template>

              <input
                ref="fileInput"
                type="file"
                accept="application/pdf"
                class="hidden-input"
                @change="onFilePicked"
              />
            </div>

            <div class="progress" v-if="uploading">
              <div class="progress-bar" :style="{ width: progress + '%' }"></div>
            </div>

            <p v-if="uploadError" class="error">{{ uploadError }}</p>
            <p v-if="uploadSuccess" class="success">CV updated successfully.</p>

            <div class="panel-actions">
              <button class="btn ghost" @click="backToPin">Back</button>
              <button
                class="btn primary"
                :disabled="!selectedFile || uploading"
                @click="upload"
              >
                {{ uploading ? "Uploading..." : "Upload" }}
              </button>
            </div>
          </template>

          <button class="close-x" @click="closeAll" title="Close">×</button>
        </div>
      </div>
    </Transition>
  </section>
</template>

<script>
import { cvService } from "@/services/cv";

const CURRENT_KEY = "carol-current-project";

export default {
  name: "AboutSection",
  data() {
    return {
      cvUrl: "/cv.pdf",
      modalOpen: false,
      stage: "pin",
      pin: "",
      pinError: "",
      verifying: false,

      dragging: false,
      selectedFile: null,
      uploading: false,
      progress: 0,
      uploadError: "",
      uploadSuccess: false,

      // Currently editing
      currentProject: "Building EcoRet",
      currentDraft: "",
      editingCurrent: false,
    };
  },
  computed: {
    prettySize() {
      if (!this.selectedFile) return "";
      const kb = this.selectedFile.size / 1024;
      return kb < 1024 ? `${kb.toFixed(1)} KB` : `${(kb / 1024).toFixed(2)} MB`;
    },
  },
  async mounted() {
    // Load CV metadata
    try {
      const meta = await cvService.getMeta();
      if (meta?.url) this.cvUrl = meta.url;
    } catch { /* keep default */ }

    // Load saved "Currently" from localStorage
    try {
      const saved = localStorage.getItem(CURRENT_KEY);
      if (saved) this.currentProject = saved;
    } catch { /* ignore */ }
  },
  methods: {
    /* ---------- Currently editing ---------- */
    startEditCurrent() {
      this.currentDraft = this.currentProject;
      this.editingCurrent = true;
      this.$nextTick(() => this.$refs.currentInput?.focus());
    },
    saveCurrent() {
      const next = this.currentDraft.trim();
      if (next) {
        this.currentProject = next;
        try {
          localStorage.setItem(CURRENT_KEY, next);
        } catch { /* ignore */ }
      }
      this.editingCurrent = false;
    },
    cancelEditCurrent() {
      this.editingCurrent = false;
      this.currentDraft = "";
    },

    /* ---------- CV modal (unchanged) ---------- */
    openPin() {
      this.modalOpen = true;
      this.stage = "pin";
      this.pin = "";
      this.pinError = "";
      this.$nextTick(() => this.$refs.pinInput?.focus());
    },
    closeAll() {
      this.modalOpen = false;
      this.stage = "pin";
      this.pin = "";
      this.pinError = "";
      this.verifying = false;
      this.selectedFile = null;
      this.uploading = false;
      this.progress = 0;
      this.uploadError = "";
      this.uploadSuccess = false;
    },
    backToPin() {
      this.stage = "pin";
      this.selectedFile = null;
      this.uploadError = "";
      this.uploadSuccess = false;
    },
    async submitPin() {
      if (!this.pin) return;
      this.pinError = "";
      this.verifying = true;
      try {
        const ok = await cvService.verifyPin(this.pin);
        if (!ok) {
          this.pinError = "You have no permission to edit the CV. Please download.";
          return;
        }
        this.stage = "upload";
      } catch (e) {
        this.pinError = e.message || "Could not verify PIN.";
      } finally {
        this.verifying = false;
      }
    },
    pickFile() { this.$refs.fileInput.click(); },
    onFilePicked(e) {
      const f = e.target.files?.[0];
      if (f) this.acceptFile(f);
      e.target.value = "";
    },
    onDrop(e) {
      this.dragging = false;
      const f = e.dataTransfer?.files?.[0];
      if (f) this.acceptFile(f);
    },
    acceptFile(file) {
      this.uploadError = "";
      this.uploadSuccess = false;
      if (file.type !== "application/pdf") {
        this.uploadError = "Please choose a PDF file.";
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        this.uploadError = "File is too large (max 10 MB).";
        return;
      }
      this.selectedFile = file;
    },
    clearFile() {
      this.selectedFile = null;
      this.uploadError = "";
      this.uploadSuccess = false;
    },
    async upload() {
      if (!this.selectedFile) return;
      this.uploading = true;
      this.progress = 0;
      this.uploadError = "";
      this.uploadSuccess = false;

      const tick = setInterval(() => {
        this.progress = Math.min(this.progress + 12, 92);
      }, 120);

      try {
        await cvService.update(this.selectedFile, this.pin);
        this.progress = 100;
        this.uploadSuccess = true;
        const meta = await cvService.getMeta();
        if (meta?.url) this.cvUrl = meta.url;
      } catch (e) {
        this.uploadError = e.message || "Upload failed.";
      } finally {
        clearInterval(tick);
        setTimeout(() => { this.uploading = false; }, 400);
      }
    },
  },
};
</script>

<style scoped>
.about {
  height: 100%;
  overflow-y: auto;
  padding-right: 0.5rem;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}
.head .section-title { margin: 0; }
.cv-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
.cv-download,
.cv-update {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.15rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background .2s, color .2s, border-color .2s, transform .15s, box-shadow .2s;
  text-decoration: none;
}
.cv-download { background: var(--green); color: #0A0A0A; }
.cv-download:hover {
  background: var(--green-dark); color: #0A0A0A;
  transform: translateY(-1px); box-shadow: 0 8px 20px rgba(34, 197, 94, 0.3);
  text-decoration: none;
}
.cv-update { background: transparent; color: var(--muted); border-color: var(--border); }
.cv-update:hover { color: var(--green); border-color: var(--green); }

.grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem; align-items: start; }
.text p { font-size: 1rem; line-height: 1.7; color: var(--muted); margin: 0 0 1.25rem; }
.text strong { color: var(--text); font-weight: 600; }

/* ---------- facts ---------- */
.facts {
  background: var(--black-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
}
.facts h3 {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--green);
  margin: 0 0 1rem;
}
.facts ul { list-style: none; padding: 0; margin: 0; }
.facts li {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
}
.facts li:last-child { border-bottom: none; }
.facts li > span:first-child {
  color: var(--muted);
  white-space: nowrap;
}
.facts li > span:last-child {
  color: var(--text);
  font-weight: 500;
  text-align: right;
}

/* Focus row */
.facts li.focus {
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
}
.facts li.focus > span:last-child {
  text-align: left;
  line-height: 1.6;
}

/* Currently — editable row */
.facts li.currently {
  align-items: center;
}
.current-value {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-left: auto;
}
.current-text {
  color: var(--text);
  font-weight: 500;
  text-align: right;
}
.edit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  background: transparent;
  color: var(--muted);
  border: 1px solid var(--border);
  border-radius: 6px;
  cursor: pointer;
  transition: color .2s, border-color .2s, background .2s;
}
.edit-btn:hover {
  color: var(--green);
  border-color: var(--green);
  background: var(--green-soft);
}
.edit-input {
  padding: 0.35rem 0.6rem;
  background: #141414;
  border: 1px solid var(--green);
  border-radius: 6px;
  color: var(--text);
  font-family: inherit;
  font-size: 0.85rem;
  width: 180px;
  transition: box-shadow .2s;
}
.edit-input:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
}
.mini-save,
.mini-cancel {
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background .2s, color .2s, border-color .2s;
}
.mini-save {
  background: var(--green);
  color: #0A0A0A;
}
.mini-save:hover { background: var(--green-dark); }
.mini-cancel {
  background: transparent;
  color: var(--muted);
  border-color: var(--border);
}
.mini-cancel:hover { color: #ef4444; border-color: #ef4444; }

/* ---------- modal ---------- */
.overlay {
  position: fixed; inset: 0; background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(6px); display: flex; align-items: center;
  justify-content: center; z-index: 200; padding: 1.5rem;
}
.panel {
  position: relative; width: 100%; max-width: 400px;
  background: var(--black-soft); border: 1px solid var(--border);
  border-radius: 16px; padding: 1.75rem; color: var(--text);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.7);
  animation: pop .25s ease; transition: max-width .2s ease;
}
.panel.wide { max-width: 500px; }
@keyframes pop {
  from { transform: translateY(12px) scale(.98); opacity: 0; }
  to   { transform: translateY(0) scale(1); opacity: 1; }
}
.panel-head { text-align: center; margin-bottom: 1.25rem; }
.badge {
  display: inline-block; font-size: 0.65rem; font-weight: 700;
  letter-spacing: 2px; text-transform: uppercase;
  padding: 0.25rem 0.65rem; border-radius: 999px;
  color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.5);
  background: rgba(245, 158, 11, 0.1); margin-bottom: 0.75rem;
}
.badge.ok {
  color: var(--green); border-color: rgba(34, 197, 94, 0.5);
  background: rgba(34, 197, 94, 0.1);
}
.panel-head h3 { margin: 0 0 0.4rem; font-size: 1.15rem; font-weight: 700; }
.sub { margin: 0; font-size: 0.82rem; color: var(--muted); line-height: 1.5; }
.sub code { background: #141414; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.8rem; }

.pin-row { display: flex; justify-content: center; margin: 0.5rem 0 0.75rem; }
.pin-input {
  width: 100%; max-width: 220px; padding: 0.8rem 1rem;
  background: #141414; border: 1px solid #2a2a2a; border-radius: 10px;
  color: var(--text); font-family: inherit; font-size: 1.4rem;
  letter-spacing: 14px; text-align: center;
  transition: border-color .2s, box-shadow .2s;
}
.pin-input:focus {
  outline: none; border-color: var(--green);
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
}

.drop-zone {
  margin: 0.5rem 0 1rem; padding: 1.75rem 1rem;
  border: 2px dashed #2f2f2f; border-radius: 12px;
  background: #0f0f0f; text-align: center; cursor: pointer;
  transition: border-color .2s, background .2s, transform .15s;
}
.drop-zone:hover { border-color: var(--green); background: #121212; }
.drop-zone.dragging {
  border-color: var(--green); background: rgba(34, 197, 94, 0.06);
  transform: scale(1.01);
}
.drop-zone.filled {
  border-style: solid; border-color: var(--green);
  background: rgba(34, 197, 94, 0.05); padding: 1rem;
}
.dz-icon { color: var(--green); margin-bottom: 0.5rem; }
.dz-title { margin: 0 0 0.15rem; font-weight: 600; font-size: 0.92rem; }
.dz-hint { margin: 0; font-size: 0.78rem; color: var(--muted); }
.file-preview { display: flex; align-items: center; gap: 0.75rem; text-align: left; }
.file-preview svg { color: var(--green); flex-shrink: 0; }
.file-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.file-name {
  font-size: 0.9rem; font-weight: 600; color: var(--text);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.file-size { font-size: 0.75rem; color: var(--muted); }
.file-remove {
  background: transparent; border: none; color: var(--muted);
  font-size: 1.3rem; line-height: 1; cursor: pointer;
  padding: 0 0.25rem; transition: color .2s;
}
.file-remove:hover { color: #ef4444; }
.hidden-input { display: none; }

.progress {
  height: 6px; background: #1f1f1f; border-radius: 999px;
  overflow: hidden; margin: 0 0 0.85rem;
}
.progress-bar {
  height: 100%; background: linear-gradient(90deg, var(--green), var(--green-dark));
  transition: width .25s ease;
}

.error { margin: 0 0 0.85rem; font-size: 0.82rem; color: #f87171; line-height: 1.5; text-align: center; }
.success { margin: 0 0 0.85rem; font-size: 0.82rem; color: var(--green); line-height: 1.5; text-align: center; }
.success code { background: #141414; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.78rem; }

.panel-actions { display: flex; gap: 0.6rem; justify-content: flex-end; margin-top: 0.5rem; }
.btn {
  padding: 0.6rem 1.15rem; border-radius: 8px; font-family: inherit;
  font-size: 0.85rem; font-weight: 600; cursor: pointer;
  border: 1px solid var(--border); background: transparent; color: var(--text);
  transition: background .2s, color .2s, border-color .2s, transform .15s;
}
.btn.primary { background: var(--green); color: #0A0A0A; border-color: var(--green); }
.btn.primary:hover:not(:disabled) {
  background: var(--green-dark); border-color: var(--green-dark);
  transform: translateY(-1px);
}
.btn.primary:disabled { opacity: 0.5; cursor: not-allowed; }
.btn.ghost:hover { border-color: var(--green); color: var(--green); }

.close-x {
  position: absolute; top: 0.75rem; right: 0.85rem;
  background: transparent; border: none; color: var(--muted);
  font-size: 1.4rem; line-height: 1; cursor: pointer;
  transition: color .2s;
}
.close-x:hover { color: var(--text); }

.fade-enter-active,
.fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

@media (max-width: 768px) {
  .head { flex-direction: column; align-items: flex-start; }
  .grid { grid-template-columns: 1fr; gap: 2rem; }
}
</style>