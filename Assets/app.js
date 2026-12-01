// =========================================================
// ANAS FATIHI - PORTFOLIO SCRIPT
// =========================================================

// 1) YOUR LINKS - edit ONLY this part.
//    Leave "" (empty) when you don't have the link yet:
//    the site will show "Add your link" instead of a fake one.
const CONFIG = {
  email: "",          // example: "name@example.com"
  linkedin: "",       // example: "https://www.linkedin.com/in/your-name"
  github: "",         // example: "https://github.com/your-name"
  instagram: "",      // professional Instagram (optional)

  // Gaming / content creator accounts (Endure_AN10)
  youtube: "",
  tiktok: "",
  kick: "",
  twitch: "",
  creatorInstagram: "",

  // Project links (GitHub repo or live demo)
  smartBodyLife: "",
  fitpro: "",
  portfolio: "",
};

// 2) Fill every element that has data-link="name".
//    Works for contact rows, project links and creator platforms.
document.querySelectorAll("[data-link]").forEach((el) => {
  const name = el.dataset.link;
  const value = CONFIG[name];

  if (!value) {
    // No link yet: show a clear placeholder
    el.removeAttribute("href");
    el.classList.add("empty");
    el.textContent = "Add your link";
    return;
  }

  if (name === "email") {
    el.href = "mailto:" + value;
    el.textContent = value;
  } else {
    el.href = value;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    if (el.closest(".contact-row")) el.textContent = value.replace("https://", "");
    else if (el.closest(".project")) el.textContent = "View project";
  }
});

// 3) Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// 4) Scroll progress bar
window.addEventListener("scroll", () => {
  const scrolled = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById("progress").style.width = (height > 0 ? (scrolled / height) * 100 : 0) + "%";
});

// 5) Reveal sections when they enter the screen
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// 6) Highlight the nav link of the section you are reading
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// 7) Project cards: "Show details" button
document.querySelectorAll(".toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const details = btn.previousElementSibling;
    const isOpen = details.style.maxHeight && details.style.maxHeight !== "0px";
    details.style.maxHeight = isOpen ? "0px" : details.scrollHeight + "px";
    btn.textContent = isOpen ? "+ Show details" : "- Hide details";
    btn.setAttribute("aria-expanded", String(!isOpen));
  });
});

// 8) Footer year
document.getElementById("year").textContent = new Date().getFullYear();
