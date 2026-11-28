// Set your profile links here (leave empty to hide the button)
const LINKS = {
  linkedin: "https://www.linkedin.com/in/karthik-a-p-019742354",
  github: "https://github.com/Karthik-A-P",
};

for (const [id, url] of Object.entries(LINKS)) {
  const el = document.getElementById(id);
  if (!el) continue;
  if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
  else el.style.display = "none";
}

document.getElementById("year").textContent = new Date().getFullYear();

// Fade-in on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
