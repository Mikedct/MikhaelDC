/* ================================
   main.js
   Layout Loader + Nav Active (scroll-spy)
   ================================ */

/**
 * Load HTML layout into target element
 * @param {string} id - target element id
 * @param {string} file - html file path
 * @returns {Promise<void>}
 */
function loadLayout(id, file) {
    return fetch(file)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load ${file}`);
            }
            return response.text();
        })
        .then(html => {
            const target = document.getElementById(id);
            if (target) {
                target.innerHTML = html;
            }
        })
        .catch(error => {
            console.error(error);
        });
}

/**
 * Highlight the nav link whose section is currently in view
 */
function setActiveNav() {
    const links = document.querySelectorAll("nav ul a");
    const map = new Map();

    links.forEach(link => {
        if (!link.hash) return;
        const target = document.getElementById(link.hash.slice(1));
        if (target) map.set(target, link);
    });

    if (map.size === 0) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove("active"));
                map.get(entry.target).classList.add("active");
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    map.forEach((_, section) => observer.observe(section));
}

/**
 * Initialize after DOM ready
 */
document.addEventListener("DOMContentLoaded", () => {
    Promise.all([
        loadLayout("nav", "layout/nav.html"),
        loadLayout("footer", "layout/footer.html")
    ]).then(setActiveNav);
});