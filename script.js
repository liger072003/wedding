const lanternLayer = document.getElementById("lanternLayer");
const toTopButton = document.getElementById("toTop");
const revealTargets = document.querySelectorAll(".reveal");

function createLantern() {
  const lantern = document.createElement("span");
  lantern.className = "lantern";

  const size = 34 + Math.random() * 46;
  const left = Math.random() * 100;
  const duration = 12 + Math.random() * 12;
  const delay = Math.random() * -10;

  lantern.style.left = `${left}vw`;
  lantern.style.width = `${size}px`;
  lantern.style.height = `${size * 1.35}px`;
  lantern.style.animationDuration = `${duration}s`;
  lantern.style.animationDelay = `${delay}s`;
  lantern.style.opacity = (0.45 + Math.random() * 0.45).toFixed(2);

  lanternLayer.appendChild(lantern);

  window.setTimeout(() => lantern.remove(), duration * 1000);
}

for (let i = 0; i < 16; i += 1) {
  createLantern();
}

window.setInterval(createLantern, 1800);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealTargets.forEach((target) => revealObserver.observe(target));

window.addEventListener("scroll", () => {
  if (window.scrollY > 320) {
    toTopButton.classList.add("visible");
  } else {
    toTopButton.classList.remove("visible");
  }
});

toTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
