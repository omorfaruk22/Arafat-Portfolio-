/**
 * Generates public/cv/arafat-rahman-cv.pdf from the exact CV information
 * supplied in the project brief. Run with: npm run generate:cv
 *
 * Edit the content here if the CV details ever change, then re-run.
 */
import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "..", "public", "cv", "arafat-rahman-cv.pdf");
mkdirSync(dirname(outPath), { recursive: true });

const NAVY = "#0A192F";
const BLUE = "#2563EB";
const CYAN = "#06B6D4";
const SLATE = "#334155";
const MUTED = "#64748B";
const WHITE = "#FFFFFF";
const LINE = "#E2E8F0";

const MARGIN = 48;
const PAGE_W = 595.28;
const CONTENT_W = PAGE_W - MARGIN * 2;

const doc = new PDFDocument({
  size: "A4",
  margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
  info: {
    Title: "Md. Arafat Rahman — Curriculum Vitae",
    Author: "Md. Arafat Rahman",
    Subject: "Diploma Engineer in Electronics Technology",
  },
});

const stream = createWriteStream(outPath);
doc.pipe(stream);

/* ---------- Header ---------- */
const headerH = 120;
doc.rect(0, 0, PAGE_W, headerH).fill(NAVY);
doc.rect(0, headerH, PAGE_W, 3).fill(BLUE);

doc.fillColor(WHITE).font("Helvetica-Bold").fontSize(23).text("MD. ARAFAT RAHMAN", MARGIN, 32, {
  characterSpacing: 0.6,
});
doc.fillColor(CYAN).font("Helvetica-Bold").fontSize(10).text(
  "DIPLOMA ENGINEER IN ELECTRONICS TECHNOLOGY",
  MARGIN,
  64,
  { characterSpacing: 0.9 }
);
doc.fillColor("#CBD5E1").font("Helvetica").fontSize(9).text(
  "Industrial Automation  |  Embedded Systems  |  IoT Developer",
  MARGIN,
  82
);
doc.fillColor("#93A4BC").fontSize(8.5).text(
  "+880 1568291730   ·   arafatrahman0119@email.com   ·   Bogura, Bangladesh",
  MARGIN,
  98
);

doc.x = MARGIN;
doc.y = headerH + 26;

/* ---------- Helpers ---------- */
function ensureRoom(needed = 60) {
  if (doc.y + needed > 780) {
    doc.addPage();
    doc.x = MARGIN;
  }
}

function sectionTitle(title) {
  ensureRoom(70);
  doc.fillColor(BLUE).font("Helvetica-Bold").fontSize(11).text(title.toUpperCase(), {
    characterSpacing: 1.6,
  });
  const y = doc.y + 4;
  doc.moveTo(MARGIN, y).lineTo(PAGE_W - MARGIN, y).lineWidth(1).strokeColor(LINE).stroke();
  doc.x = MARGIN;
  doc.y = y + 14;
}

function paragraph(text, size = 9.5, color = SLATE) {
  doc.fillColor(color).font("Helvetica").fontSize(size).text(text, {
    width: CONTENT_W,
    lineGap: 2,
  });
  doc.x = MARGIN;
}

function bullet(text) {
  ensureRoom(34);
  const y = doc.y + 4;
  doc.circle(MARGIN + 3, y, 1.8).fill(BLUE);
  doc.fillColor(SLATE).font("Helvetica").fontSize(9.3).text(text, MARGIN + 14, doc.y, {
    width: CONTENT_W - 14,
    lineGap: 1.5,
  });
  doc.x = MARGIN;
  doc.y += 4;
}

function metaLine(right, left, leftColor = MUTED) {
  const y = doc.y;
  doc.fillColor(leftColor).font("Helvetica").fontSize(8.8).text(left, MARGIN, y, {
    width: CONTENT_W * 0.62,
  });
  doc.fillColor(BLUE).font("Helvetica-Bold").fontSize(8.8).text(right, MARGIN, y, {
    width: CONTENT_W,
    align: "right",
  });
  doc.x = MARGIN;
  doc.y = y + 13;
}

function row(label, value) {
  ensureRoom(24);
  const y = doc.y;
  doc.fillColor(MUTED).font("Helvetica").fontSize(9).text(label, MARGIN, y, { width: 108 });
  doc.fillColor(SLATE).font("Helvetica-Bold").fontSize(9).text(value, MARGIN + 112, y, {
    width: CONTENT_W - 112,
  });
  doc.x = MARGIN;
  doc.y = y + 14;
}

function skillLine(label, items) {
  ensureRoom(30);
  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(9.3).text(`${label}: `, {
    continued: true,
  });
  doc.fillColor(SLATE).font("Helvetica").fontSize(9.3).text(items.join(", "), {
    width: CONTENT_W,
    lineGap: 2,
  });
  doc.x = MARGIN;
  doc.y += 5;
}

function projectBlock(title, techs, desc) {
  ensureRoom(74);
  doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(9.8).text(title, { width: CONTENT_W });
  doc.fillColor(BLUE).font("Helvetica").fontSize(8.4).text(techs, { width: CONTENT_W });
  doc.fillColor(SLATE).font("Helvetica").fontSize(9.2).text(desc, {
    width: CONTENT_W,
    lineGap: 1.5,
  });
  doc.x = MARGIN;
  doc.y += 8;
}

/* ---------- Professional Summary ---------- */
sectionTitle("Professional Summary");
paragraph(
  "Detail-oriented Diploma Engineer in Electronics Technology with hands-on experience in industrial automation, electrical systems, embedded technologies, and IoT-based projects. Skilled at solving technical problems, troubleshooting hardware systems, and developing practical engineering solutions."
);

/* ---------- Work Experience ---------- */
sectionTitle("Work Experience");

metaLine("September 2026 – Present", "Asquare Solution · Full-time", BLUE);
doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(10.5).text("Technical Support Intern", {
  width: CONTENT_W,
});
doc.y += 4;
[
  "Diagnose faults and configure industrial Variable Frequency Drives (VFDs).",
  "Work with ABB ACS510 and JAROL VFD systems.",
  "Assist in troubleshooting servo drives and Delta PLC systems.",
  "Support PC interfacing software for industrial automation clients.",
  "Provide on-site and remote technical support.",
  "Help minimize machine downtime through troubleshooting and technical assistance.",
].forEach(bullet);

doc.y += 8;
metaLine("2018 – 2022 · 4+ Years", "Residential & Commercial Electrical Projects · Part-Time", BLUE);
doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(10.5).text(
  "Assistant Electrical Technician (Part-Time / Project-Based)",
  { width: CONTENT_W }
);
doc.y += 4;
[
  "Performed residential and commercial electrical wiring.",
  "Set up distribution boards (DB).",
  "Installed circuit breakers.",
  "Performed electrical load balancing.",
  "Diagnosed short circuits and earthing faults.",
  "Worked with single-phase and three-phase power distribution systems.",
].forEach(bullet);

/* ---------- Education ---------- */
sectionTitle("Education");

doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(10.5).text(
  "Diploma in Engineering — Electronics Technology",
  { width: CONTENT_W }
);
doc.y += 4;
row("Institution", "Sirajganj Government Polytechnic Institute");
row("Board", "BTEB / Dhaka");
row("Session", "2022–2023");
row("Result", "CGPA 3.20 / 4.00 (Up to 7th Semester)");

doc.y += 8;
doc.fillColor(NAVY).font("Helvetica-Bold").fontSize(10.5).text(
  "Secondary School Certificate (SSC)",
  { width: CONTENT_W }
);
doc.y += 4;
row("Group", "Science");
row("Institution", "Daridaha ML High School");
row("Board", "Rajshahi");
row("Session", "2021–2022");
row("Result", "GPA 4.94 / 5.00");

/* ---------- Technical Skills ---------- */
sectionTitle("Technical Skills");
skillLine("Industrial Automation", [
  "VFD Parameter Setup",
  "VFD Troubleshooting",
  "ABB ACS510",
  "JAROL",
  "Emotron",
  "TECO",
  "Toshiba",
  "Servo Drives",
  "Delta PLC Basics",
]);
skillLine("Embedded Systems & IoT", [
  "ESP32",
  "ESP8266",
  "Arduino Uno",
  "Blynk IoT",
  "Sinric Pro",
  "Sensor Interfacing",
  "Relay Interfacing",
  "L298N Motor Driver",
]);
skillLine("Programming & Software", [
  "C",
  "C++",
  "Arduino IDE",
  "Code::Blocks",
  "Proteus Circuit Simulation",
  "Microsoft Word",
  "Microsoft Excel",
]);
skillLine("Electrical & Hardware", [
  "Residential Electrical Wiring",
  "Commercial Electrical Wiring",
  "Circuit Troubleshooting",
  "Soldering",
  "Multimeter Testing",
  "Clamp Meter Testing",
]);

/* ---------- Featured Projects ---------- */
sectionTitle("Featured Projects");
projectBlock(
  "Smart Home Automation System",
  "ESP32 · Blynk IoT · Sinric Pro · Relay Modules",
  "Designed a multi-Wi-Fi home appliance control system using ESP32 DevKit V1, relay modules, and transistor switching circuits, with mobile application and voice assistant integration."
);
projectBlock(
  "Autonomous Fire-Fighting Robot",
  "Arduino Uno R3 · Flame Sensors · L298N · Servo Motor · Relay Module",
  "Developed a team robotics project featuring triple analog flame sensors, an L298N motor driver, a servo-actuated water nozzle, and a relay-controlled pump for automated fire detection and extinguishing."
);
projectBlock(
  "Wi-Fi Controlled RC Car",
  "ESP8266 · Blynk · L298N · Servo Motor",
  "Engineered a wireless remote-controlled vehicle integrating ESP8266, L298N motor driver, servo steering mechanism, LED headlights, and a buzzer."
);

doc.end();

await new Promise((resolve, reject) => {
  stream.on("finish", resolve);
  stream.on("error", reject);
});

console.log(`CV written to ${outPath}`);
