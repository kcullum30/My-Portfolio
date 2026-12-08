/* -------------------------------------------------------
   KYRIE'S APP PORTFOLIO
   Edit the projects array below to add your own projects.
   ------------------------------------------------------- */

// Add, remove, or update project objects in this list.
// Categories must be: "Apps", "Games", "Websites", or "Other".
// To add an image, put it in assets/projects/ and enter its path
// in the image field, for example: "assets/projects/my-app.png".

const projects = [
  {
    title: "To-do List",
    category: "Apps",
    year: "JAVASCRIPT PROJECT",
    description: "Create your own to-do lists and keep track of the things you want to get done.",
    symbol: "✓",
    image: "",
    link: "apps/to-do-list/index.html"
  },
  {
    title: "Memory Card Game",
    category: "Games",
    year: "CLASS PROJECT",
    description: "A matching game where you remember the cards, flip them over, and find the matching pairs.",
    symbol: "✿",
    image: "",
    link: "apps/memory-card-game/index.html"
  },
  {
    title: "Park Activities",
    category: "Websites",
    year: "WEB DESIGN",
    description: "A slideshow featuring different activities to enjoy at the park.",
    symbol: "☼",
    image: "",
    link: "websites/park-activities-site/index.html"
  },
  {
    title: "Quote App",
    category: "Apps",
    year: "JAVASCRIPT PROJECT",
    description: "A collection of different quotes to read whenever you need a little inspiration.",
    symbol: "❝",
    image: "",
    link: "apps/quote-app/index.html"
  },
  {
    title: "Build-a-Burger",
    category: "Apps",
    year: "JAVASCRIPT PROJECT",
    description: "Build a burger, add the toppings you want, and calculate the price of your creation.",
    symbol: "🍔",
    image: "",
    link: "apps/build-a-burger/index.html"
  },
  {
    title: "Vibe",
    category: "Apps",
    year: "JAVASCRIPT PROJECT",
    description: "A social-media-style app for creating a profile and exploring a social experience.",
    symbol: "✦",
    image: "",
    link: "apps/vibe-app/index.html"
  },
  {
    title: "Spotify Music Player",
    category: "Apps",
    year: "JAVASCRIPT PROJECT",
    description: "A music player that lets you play music and switch between tracks.",
    symbol: "♫",
    image: "",
    link: "apps/spotify-music-player/index.html"
  },
  {
    title: "Tic Tac Toe",
    category: "Games",
    year: "JAVASCRIPT PROJECT",
    description: "Play tic tac toe against a robot and see who wins.",
    symbol: "✕",
    image: "",
    link: "apps/tic-tac-toe/index.html"
  },
  {
    title: "Hangman",
    category: "Games",
    year: "GAME PROJECT",
    description: "Guess the hidden word one letter at a time using the clues. A classic word game with a fresh round every time you play.",
    symbol: "Aa",
    image: "",
    link: "apps/hangman/index.html"
  }
];

// Create one project card on the page.
function createProjectCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.style.transitionDelay = `${(index % 3) * 70}ms`;

  const visual = document.createElement("div");
  visual.className = `project-visual tone-${(index % 6) + 1}`;

  if (project.image) {
    const image = document.createElement("img");
    image.className = "project-image";
    image.src = project.image;
    image.alt = `${project.title} project preview`;
    visual.appendChild(image);
  } else {
    const art = document.createElement("div");
    art.className = "project-art";
    art.textContent = project.symbol || "✳";
    visual.appendChild(art);
  }

  const info = document.createElement("div");
  info.className = "project-info";

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const category = document.createElement("span");
  category.textContent = project.category.toUpperCase();

  const year = document.createElement("span");
  year.className = "project-year";
  year.textContent = project.year || "PROJECT";

  meta.append(category, year);

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  info.append(meta, title, description);

  if (project.link) {
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View project ↗";
    info.appendChild(link);
  } else {
    const note = document.createElement("span");
    note.className = "project-link";
    note.textContent = "Project details coming soon";
    info.appendChild(note);
  }

  card.append(visual, info);
  return card;
}

// Display projects, optionally showing only one category.
function displayProjects(filter = "All") {
  const projectGrid = document.getElementById("projectGrid");
  if (!projectGrid) return;

  projectGrid.innerHTML = "";

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  filteredProjects.forEach((project, index) => {
    projectGrid.appendChild(createProjectCard(project, index));
  });

  observeRevealElements();
}

// Make the category buttons filter the project cards.
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-button");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      displayProjects(button.dataset.filter);
    });
  });
}

// Open and close the mobile navigation menu.
function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Fade content into view as the visitor scrolls down the page.
function observeRevealElements() {
  const revealElements = document.querySelectorAll(".reveal:not(.visible)");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));
}

// Add your email address here when you are ready.
// Example: const contactEmail = "hello@example.com";
const contactEmail = "";

function setupContactLink() {
  const contactLink = document.getElementById("contactLink");
  if (!contactLink) return;

  if (contactEmail.trim() !== "") {
    contactLink.href = `mailto:${contactEmail}`;
    contactLink.textContent = "Send me an email ↗";
  }
}

// Start the website features after the page has loaded.
document.addEventListener("DOMContentLoaded", () => {
  displayProjects();
  setupProjectFilters();
  setupMobileMenu();
  setupContactLink();
  observeRevealElements();
});
