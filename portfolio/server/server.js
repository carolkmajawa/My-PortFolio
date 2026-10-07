// server/server.js
//
// Minimal Express server that holds the CV PIN securely (as a bcrypt hash).

require("dotenv").config();

const express = require("express");
const multer  = require("multer");
const bcrypt  = require("bcryptjs");
const cors    = require("cors");
const path    = require("path");
const fs      = require("fs");

const app = express();
const PORT = process.env.PORT || 3001;

const CV_PIN_HASH = process.env.CV_PIN_HASH || "";

if (!CV_PIN_HASH) {
  console.warn("⚠  CV_PIN_HASH is not set. The PIN check will always fail.");
}

app.use(cors());
app.use(express.json());

// Where uploaded CVs are stored.
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const upload = multer({
  dest: UPLOAD_DIR,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDFs are allowed"));
    }
    cb(null, true);
  },
});

// ---------- helper ----------
function cvPublicUrl(req) {
  const base = `${req.protocol}://${req.get("host")}`;
  return `${base}/uploads/cv.pdf`;
}

// ---------- routes ----------

// Public: where's the CV?
app.get("/cv", (req, res) => {
  const dest = path.join(UPLOAD_DIR, "cv.pdf");
  const exists = fs.existsSync(dest);

  res.json({
    url: cvPublicUrl(req),
    updatedAt: exists
      ? fs.statSync(dest).mtime.toISOString().slice(0, 10)
      : "unknown",
  });
});

// Private: PIN check + upload
app.put("/cv", upload.single("file"), async (req, res) => {
  const pin = (req.body?.pin || "").toString();

  if (!CV_PIN_HASH) {
    return res.status(500).json({ error: "Server PIN not configured" });
  }

  const ok = await bcrypt.compare(pin, CV_PIN_HASH);
  if (!ok) {
    return res.status(403).json({ error: "Invalid PIN" });
  }

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const dest = path.join(UPLOAD_DIR, "cv.pdf");
  fs.renameSync(req.file.path, dest);

  res.json({
    url: cvPublicUrl(req),
    updatedAt: new Date().toISOString().slice(0, 10),
  });
});

// Serve the stored file
app.use("/uploads", express.static(UPLOAD_DIR));

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});