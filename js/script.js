/* =====================================================
   Kiran K - Portfolio  |  script.js
   -----------------------------------------------------
   PART 1: YOUR DATA  (edit this part to customise the site)
   PART 2: HELPERS
   PART 3: FEATURES   (navbar, theme, reveal, etc.)
   ===================================================== */

/* =====================================================
   PART 1: YOUR DATA
   ===================================================== */

/* ---- Skills (Arsenal) ----
   Gadget cards: icon = short text shown in the icon box, gadget = themed name (optional),
   desc = one line. No percentages. Keep only what you can confidently discuss. */
const defaultSkills = {
  "Frontend": [
    { name: "HTML", icon: "</>", gadget: "Grapple System", desc: "Structure that holds every page together." },
    { name: "CSS", icon: "{ }", gadget: "Suit Design", desc: "Styling, layout and responsive design." },
    { name: "JavaScript", icon: "JS", gadget: "Detective Scanner", desc: "Interactivity and logic in the browser." }
  ],
  "Backend": [
    { name: "Python", icon: "Py", gadget: "Analysis Tool", desc: "Scripts and back-end logic." }
  ],
  "Programming": [
    { name: "C", icon: "C", gadget: "", desc: "Foundations of how programs work." },
    { name: "C++", icon: "C++", gadget: "Tactical Computer", desc: "Problem solving and object-oriented code." },
    { name: "Java", icon: "Jv", gadget: "", desc: "Object-oriented programming." }
  ],
  "CS Fundamentals": [
    { name: "Data Structures & Algorithms", icon: "DS", gadget: "", desc: "Organising data and solving problems." },
    { name: "Object-Oriented Programming", icon: "OO", gadget: "", desc: "Classes, objects and design." },
    { name: "Database Management Systems", icon: "DB", gadget: "", desc: "Storing and querying data." },
    { name: "Computer Networks", icon: "NET", gadget: "", desc: "How devices communicate." },
    { name: "Operating Systems", icon: "OS", gadget: "", desc: "How computers manage resources." }
  ],
  "Tools": [
    { name: "Git & GitHub", icon: "git", gadget: "", desc: "Version control and collaboration." },
    { name: "VS Code", icon: "VS", gadget: "", desc: "Everyday code editor." },
    { name: "MySQL", icon: "SQL", gadget: "", desc: "Relational databases." },
    { name: "Linux basics", icon: ">_", gadget: "", desc: "Command-line fundamentals." }
  ]
};

/* ---- Achievements ----
   Every entry is a SAMPLE. Replace the text with real achievements and set
   sample: false to remove the "SAMPLE" badge.
   category must match one of the names in achievementCategories.
   image: path to your certificate photo, e.g. "assets/hackerrank.jpg" (or "" for placeholder)
   link:  URL to proof (or "" for none) */
const achievementCategories = [
  "Academic",
  "Programming",
  "Project",
  "Technical Event",
  "Learning",
  "Leadership"
];

const achievements = [
  { category: "Academic", title: "Good Semester Result", desc: "Example: describe your semester result or subject rank here.", date: "Sem 1 - 2026", image: "", link: "", sample: true },
  { category: "Academic", title: "Department Recognition", desc: "Example: any award or appreciation from your department.", date: "2026-27", image: "", link: "", sample: true },
  { category: "Programming", title: "HackerRank Problem Solving", desc: "Example: number of problems solved or badge earned on HackerRank.", date: "2026", image: "", link: "https://www.hackerrank.com/", sample: true },
  { category: "Programming", title: "Beginner Coding Challenge", desc: "Example: a coding contest or algorithm challenge you completed.", date: "2026", image: "", link: "", sample: true },
  { category: "Project", title: "Personal Portfolio Website", desc: "Built this portfolio using HTML, CSS and JavaScript.", date: "2026", image: "", link: "https://github.com/kirank2007", sample: false },
  { category: "Project", title: "Python Mini Project", desc: "Example: a small Python app such as a quiz or record manager.", date: "2027", image: "", link: "", sample: true },
  { category: "Technical Event", title: "Hackathon Participation", desc: "Example: name of the hackathon and what your team built.", date: "2027", image: "", link: "", sample: true },
  { category: "Technical Event", title: "Technical Workshop Attended", desc: "Example: workshop topic and organiser.", date: "2026", image: "", link: "", sample: true },
  { category: "Learning", title: "Online Course Completed", desc: "Example: NPTEL / Coursera / freeCodeCamp course you finished.", date: "2026", image: "", link: "", sample: true },
  { category: "Learning", title: "Learned a New Language", desc: "Example: a language you taught yourself, with what you made.", date: "2026", image: "", link: "", sample: true },
  { category: "Leadership", title: "Volunteered at a College Event", desc: "Example: your role in a technical or cultural event.", date: "2027", image: "", link: "", sample: true },
  { category: "Leadership", title: "Peer-Learning Session", desc: "Example: a topic you explained to classmates.", date: "2027", image: "", link: "", sample: true }
];

/* ---- Projects ----
   github / demo: put your real links. "#" shows a friendly message instead. */
const projects = [
  { icon: "🌐", title: "Personal Portfolio Website", desc: "A responsive portfolio to showcase my learning journey.", more: "Features dark/light mode, animations and a validated contact form.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/kirank2007", demo: "#" },
  { icon: "🧮", title: "Simple Calculator", desc: "A calculator that handles basic arithmetic operations.", more: "Practises DOM events, functions and handling user input.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { icon: "🗂️", title: "Student Record Management System", desc: "Add, view, search and delete student records.", more: "Practises lists, dictionaries, functions and file handling.", tech: ["Python"], github: "#", demo: "#" },
  { icon: "✅", title: "To-Do List Application", desc: "Add, complete and delete daily tasks.", more: "Practises arrays, DOM updates and localStorage.", tech: ["JavaScript"], github: "#", demo: "#" },
  { icon: "📚", title: "Library Management System", desc: "Manage books and members using a database.", more: "Practises SQL queries and connecting Python to MySQL.", tech: ["Python", "MySQL"], github: "#", demo: "#" },
  { icon: "🎲", title: "Number Guessing Game", desc: "Guess the secret number with hints.", more: "Practises loops, conditions and random numbers.", tech: ["Python"], github: "#", demo: "#" },
  { icon: "❌", title: "Tic-Tac-Toe Game", desc: "A two-player game in the browser.", more: "Practises game logic, arrays and click events.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" }
];

/* ---- Certificates (placeholders) ----
   image: path to certificate image (or "" for placeholder)
   link:  URL to verify/view (or "" ) */
const certificates = [
  { icon: "💻", title: "Programming Certificate", org: "[Issuing organisation]", date: "[Month Year]", image: "", link: "" },
  { icon: "🐍", title: "Python Certification", org: "[Issuing organisation]", date: "[Month Year]", image: "", link: "" },
  { icon: "🌐", title: "Web Development Certificate", org: "[Issuing organisation]", date: "[Month Year]", image: "", link: "" },
  { icon: "🗄️", title: "Database Certificate", org: "[Issuing organisation]", date: "[Month Year]", image: "", link: "" },
  { icon: "🛠️", title: "Technical Workshop Certificate", org: "[Issuing organisation]", date: "[Month Year]", image: "", link: "" },
  { icon: "🎓", title: "Online Course Completion", org: "[Platform, e.g. NPTEL]", date: "[Month Year]", image: "", link: "" }
];

/* ---- Workshops & activities timeline (samples) ---- */
const activities = [
  { date: "[Date]", title: "College Technical Workshop", desc: "Sample: topic, organiser and what you learned." },
  { date: "[Date]", title: "Technical Seminar", desc: "Sample: speaker or topic." },
  { date: "[Date]", title: "Coding Bootcamp", desc: "Sample: bootcamp name and duration." },
  { date: "[Date]", title: "Hackathon", desc: "Sample: event name and your team's idea." },
  { date: "[Date]", title: "Department Activity / Tech Fest", desc: "Sample: your participation." },
  { date: "[Date]", title: "Volunteering & Peer-Learning", desc: "Sample: how you helped others learn." }
];

/* =====================================================
   PART 2: HELPERS
   ===================================================== */

/* Short version of document.querySelector */
const $ = (selector) => document.querySelector(selector);

/* Create an element safely. Using textContent (not innerHTML) means
   text typed by a user can never inject HTML into the page. */
function makeEl(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/* Create a link/button-style anchor.
   If the link is empty or "#", show a friendly "coming soon" alert instead. */
function makeLink(label, url, className, newTab = true) {
  const a = makeEl("a", className, label);
  if (!url || url === "#") {
    a.href = "#";
    a.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      alert("This link is not added yet. Edit script.js to add your real link.");
    });
  } else {
    a.href = url;
    if (newTab) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    a.addEventListener("click", (event) => event.stopPropagation());
  }
  return a;
}

/* Safe localStorage (can fail in private mode, so wrap in try/catch) */
function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function loadData(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}

/* =====================================================
   PART 3: FEATURES
   ===================================================== */

/* ---------- Scroll reveal ----------
   Watches elements with class "reveal" and adds "visible" when on screen. */
let revealObserver = null;

/* Create the observer the first time it is needed */
function getObserver() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  return revealObserver;
}

function watchReveal(element) {
  // Very old browsers: just show the element
  if (!("IntersectionObserver" in window)) { element.classList.add("visible"); return; }
  getObserver().observe(element);
}

/* Watch every .reveal element that is already in the HTML */
function setupReveal() {
  document.querySelectorAll(".reveal").forEach(watchReveal);
}

/* ---------- Hamburger menu ---------- */
function setupMenu() {
  const hamburger = $("#hamburger");
  const links = $("#navLinks");

  function closeMenu() {
    links.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  hamburger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after tapping a link on mobile
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}

/* ---------- Active nav link + navbar shadow + back-to-top ---------- */
function setupScrollEffects() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = $("#navbar");
  const backToTop = $("#backToTop");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("show", y > 500);

    // Find the section currently under the navbar
    let current = "home";
    sections.forEach((section) => {
      if (y + 120 >= section.offsetTop) current = section.id;
    });
    // At the very bottom, highlight the last section
    if (window.innerHeight + y >= document.body.offsetHeight - 4) current = "contact";

    navLinks.forEach((link) => {
      // data-also lets one nav link cover several sections (e.g. Records)
      const also = (link.dataset.also || "").split(" ");
      const isActive = link.getAttribute("href") === "#" + current || also.includes(current);
      link.classList.toggle("active", isActive);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Dark / light theme ---------- */
function setupTheme() {
  const button = $("#themeToggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    button.textContent = theme === "light" ? "☀️" : "🌙";
  }

  applyTheme(loadData("theme") || "dark");

  button.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    saveData("theme", next);
  });
}

/* ---------- Skills (editable + removable) ---------- */
let skills = {};

function loadSkills() {
  // Use saved skills if present, otherwise a fresh copy of the defaults
  skills = loadData("skills_v3") || JSON.parse(JSON.stringify(defaultSkills));
}

function renderSkills() {
  const grid = $("#skillsGrid");
  grid.textContent = "";

  Object.keys(skills).forEach((category) => {
    const group = makeEl("div", "skill-group");
    group.appendChild(makeEl("h3", "group-title", category.toUpperCase()));

    if (skills[category].length === 0) {
      group.appendChild(makeEl("p", "empty-note", "No skills here yet."));
    }

    const list = makeEl("div", "gadget-grid");
    skills[category].forEach((skill, index) => {
      const card = makeEl("article", "gadget");
      card.appendChild(makeEl("span", "gadget-icon", skill.icon));
      card.appendChild(makeEl("h4", "", skill.name));
      if (skill.gadget) card.appendChild(makeEl("p", "gadget-role", skill.gadget));
      if (skill.desc) card.appendChild(makeEl("p", "", skill.desc));
      card.firstChild.setAttribute("aria-hidden", "true");

      const remove = makeEl("button", "skill-remove", "×");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove " + skill.name);
      remove.title = "Remove this skill";
      remove.addEventListener("click", () => {
        skills[category].splice(index, 1);
        saveData("skills_v3", skills);
        renderSkills();
      });
      card.appendChild(remove);
      list.appendChild(card);
    });
    group.appendChild(list);
    grid.appendChild(group);
  });

  // Fill the group dropdown of the add-skill form
  const select = $("#skillCategory");
  select.textContent = "";
  Object.keys(skills).forEach((category) => {
    const option = makeEl("option", "", category);
    option.value = category;
    select.appendChild(option);
  });
}

function setupSkillForm() {
  $("#skillForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#skillName").value.trim();
    const category = $("#skillCategory").value;
    if (!name || !category) return;                       // ignore empty names

    skills[category].push({ name, icon: name.slice(0, 3), gadget: "", desc: "" });
    saveData("skills_v3", skills);
    $("#skillName").value = "";
    renderSkills();
  });

  $("#skillReset").addEventListener("click", () => {
    if (confirm("Restore the original skills list?")) {
      skills = JSON.parse(JSON.stringify(defaultSkills));
      saveData("skills_v3", skills);
      renderSkills();
    }
  });
}

/* ---------- Achievements (with category filter) ---------- */
function renderAchievements(filter) {
  const grid = $("#achGrid");
  grid.textContent = "";

  achievements
    .filter((a) => filter === "All" || a.category === filter)
    .forEach((a) => {
      const card = makeEl("article", "ach-card reveal");

      // Proof image (or placeholder)
      const proof = makeEl("div", "ach-proof");
      if (a.image) {
        const img = makeEl("img");
        img.src = a.image;
        img.alt = "Proof for " + a.title;
        proof.appendChild(img);
      } else {
        proof.textContent = "📄 Certificate / proof image placeholder";
      }
      card.appendChild(proof);

      const body = makeEl("div", "ach-body");
      if (a.sample) body.appendChild(makeEl("span", "sample-flag", "SAMPLE PLACEHOLDER"));

      const meta = makeEl("div", "ach-meta");
      meta.appendChild(makeEl("span", "tag", a.category));
      meta.appendChild(makeEl("span", "muted", a.date));
      body.appendChild(meta);

      body.appendChild(makeEl("h3", "", a.title));
      body.appendChild(makeEl("p", "", a.desc));
      if (a.link) body.appendChild(makeLink("View link →", a.link, "text-link"));

      card.appendChild(body);
      grid.appendChild(card);
      watchReveal(card);
    });
}

function setupAchievements() {
  const row = $("#achFilters");
  ["All", ...achievementCategories].forEach((name) => {
    const button = makeEl("button", "filter-btn" + (name === "All" ? " active" : ""), name);
    button.type = "button";
    button.addEventListener("click", () => {
      row.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      renderAchievements(name);
    });
    row.appendChild(button);
  });
  renderAchievements("All");
}

/* ---------- Projects ---------- */
function setupProjects() {
  const grid = $("#projectGrid");

  projects.forEach((p, i) => {
    const card = makeEl("article", "project-card reveal");
    card.tabIndex = 0;
    card.setAttribute("aria-expanded", "false");

    const preview = makeEl("div", "project-preview");
    preview.appendChild(makeEl("span", "case-no", "CASE " + String(i + 1).padStart(3, "0")));
    // No live demo yet = case still in progress. Add  status: "CLASSIFIED"  to a project to override.
    const hasDemo = p.demo && p.demo !== "#";
    const status = p.status || (hasDemo ? "ARCHIVED" : "CASE IN PROGRESS");
    preview.appendChild(makeEl("span", "case-status", status));
    if (p.image) {                       // optional screenshot: image: "assets/images/shot.png"
      const img = makeEl("img");
      img.src = p.image; img.alt = "Screenshot of " + p.title; img.loading = "lazy";
      preview.appendChild(img);
    } else {
      preview.appendChild(makeEl("span", "", p.icon));
    }
    card.appendChild(preview);

    const body = makeEl("div", "project-body");
    body.appendChild(makeEl("h3", "", p.title));
    body.appendChild(makeEl("p", "", p.desc));
    body.appendChild(makeEl("div", "project-more", p.more));

    const tech = makeEl("div", "tech-list");
    p.tech.forEach((t) => tech.appendChild(makeEl("span", "", t)));
    body.appendChild(tech);

    const actions = makeEl("div", "card-actions");
    // Only show buttons that have a real link
    if (p.demo && p.demo !== "#") actions.appendChild(makeLink("VIEW PROJECT", p.demo, "btn btn-primary btn-sm"));
    if (p.github && p.github !== "#") actions.appendChild(makeLink("SOURCE CODE", p.github, "btn btn-outline btn-sm"));
    if (actions.children.length) body.appendChild(actions);
    card.appendChild(body);

    // Click (or Enter/Space) toggles the extra details
    function toggle() {
      const open = card.classList.toggle("open");
      card.setAttribute("aria-expanded", String(open));
    }
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (event) => {
      if (event.target === card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        toggle();
      }
    });

    grid.appendChild(card);
    watchReveal(card);
  });
}

/* ---------- Certificates + preview modal ---------- */
function setupCertificates() {
  const grid = $("#certGrid");
  const modal = $("#certModal");
  let lastFocused = null;

  certificates.forEach((c) => {
    const card = makeEl("article", "cert-card reveal");
    card.appendChild(makeEl("div", "cert-icon", c.icon));
    card.appendChild(makeEl("h3", "", c.title));
    card.appendChild(makeEl("p", "", c.org));
    card.appendChild(makeEl("p", "", c.date));

    const button = makeEl("button", "btn btn-outline btn-sm", "VIEW CERTIFICATE");
    button.type = "button";
    button.addEventListener("click", () => openModal(c));
    card.appendChild(button);

    grid.appendChild(card);
    watchReveal(card);
  });

  function openModal(c) {
    lastFocused = document.activeElement;
    $("#modalTitle").textContent = c.title;
    $("#modalMeta").textContent = c.org + " · " + c.date;

    const imageBox = $("#modalImage");
    imageBox.textContent = "";
    if (c.image) {
      const img = makeEl("img");
      img.src = c.image;
      img.alt = "Certificate: " + c.title;
      imageBox.appendChild(img);
    } else {
      imageBox.textContent = "Certificate image placeholder";
    }

    const link = $("#modalLink");
    link.style.display = c.link ? "inline-flex" : "none";
    if (c.link) link.href = c.link;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    $("#modalClose").focus();
  }

  function closeModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    if (lastFocused) lastFocused.focus();
  }

  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });  // click outside
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
}

/* ---------- Activities timeline ---------- */
function setupActivities() {
  const list = $("#activityTimeline");
  activities.forEach((a) => {
    const item = makeEl("li", "timeline-item reveal");
    item.appendChild(makeEl("span", "timeline-dot"));
    const card = makeEl("div", "timeline-card");
    card.appendChild(makeEl("span", "timeline-date", a.date));
    card.appendChild(makeEl("h4", "", a.title));
    card.appendChild(makeEl("p", "muted", a.desc));
    item.appendChild(card);
    list.appendChild(item);
    watchReveal(item);
  });
}

/* ---------- Contact form validation ----------
   There is no server, so after validation we open the visitor's email app
   using a mailto: link. We never pretend the message was "sent". */
function setupContactForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  const fields = [
    { id: "cName",    err: "errName",    check: (v) => v.length >= 2 ? "" : "Please enter your name (at least 2 characters)." },
    { id: "cEmail",   err: "errEmail",   check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email address." },
    { id: "cSubject", err: "errSubject", check: (v) => v.length >= 3 ? "" : "Please enter a subject (at least 3 characters)." },
    { id: "cMessage", err: "errMessage", check: (v) => v.length >= 10 ? "" : "Message should be at least 10 characters." }
  ];

  // Returns true if the field is OK, and shows/clears its error message
  function validateField(field) {
    const input = document.getElementById(field.id);
    const message = field.check(input.value.trim());
    document.getElementById(field.err).textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
  }

  // Re-check a field when the user leaves it
  fields.forEach((field) => {
    document.getElementById(field.id).addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    // Check every field (don't stop at the first error)
    const allValid = fields.map(validateField).every(Boolean);
    if (!allValid) {
      status.textContent = "Please fix the highlighted fields.";
      return;
    }

    const to = $("#emailLink").textContent.trim();
    const subject = document.getElementById("cSubject").value.trim();
    const body = "Name: " + document.getElementById("cName").value.trim() +
                 "\nEmail: " + document.getElementById("cEmail").value.trim() +
                 "\n\n" + document.getElementById("cMessage").value.trim();

    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) +
                           "&body=" + encodeURIComponent(body);
    status.textContent = "Opening your email app... please press Send there.";
  });
}

/* ---------- Start everything when the page is ready ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  setupTheme();
  setupMenu();
  loadSkills();
  renderSkills();
  setupSkillForm();
  setupAchievements();
  setupProjects();
  setupCertificates();
  setupActivities();
  setupContactForm();
  setupReveal();         // after all content exists
  setupScrollEffects();
});
