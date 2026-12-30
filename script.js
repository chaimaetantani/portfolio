// Bouton pour ouvrir et fermer le menu sur téléphone
const menuToggle = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector("#menu-liens");

menuToggle.addEventListener("click", () => {
    const isOpen = menuLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Ferme le menu après un clic sur un lien
document.querySelectorAll("#menu-liens a").forEach((link) => {
    link.addEventListener("click", () => {
        menuLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Met en doré le lien de la section visible
const links = document.querySelectorAll("#menu-liens a[href^='#']");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            links.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
        }
    });
}, {
    rootMargin: "-20% 0px -60% 0px"
});

sections.forEach((section) => observer.observe(section));