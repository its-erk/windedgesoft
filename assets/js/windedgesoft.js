document.addEventListener("DOMContentLoaded", () => {

    /* Auto Copyright Year */
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Local review only. Keep the proposed testimonial off the published site.
    if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) || location.protocol === "file:") {
        document.querySelector(".client-quotes")?.insertAdjacentHTML("afterbegin", `
        <figure>
          <strong class="review-note">Draft for David’s review</strong>
          <blockquote>On match days, I need to publish predictions quickly. Windedgesoft made it easy for me to post a pick and for our members to find it on their phones.</blockquote>
          <figcaption><span aria-hidden="true">DG</span><div>David Gore<small>Owner, Sportivoio</small></div></figcaption>
        </figure>`);
    }

    // Navbar auto

    const navLinks = document.querySelectorAll("#mainNav [data-nav]");

    if (!navLinks.length) return;

    const currentPath = window.location.pathname;
    const currentHash = window.location.hash;

    const homePath = new URL("./", window.location.href).pathname;

    function setActiveLink(activeNav) {

        navLinks.forEach(link => {
            const isActive = link.dataset.nav === activeNav;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

    }

    // Identify the current page.
    const isHomePage = currentPath === homePath ||
    currentPath.endsWith("/index.html");

    const isAboutPage = currentPath.endsWith("/about.html");
    const isContactPage = currentPath.endsWith("/contact.html");

    // Normal pages.
    if (isAboutPage) {
        setActiveLink("about");
        return;
    }

    if (isContactPage) {
        setActiveLink("contact");
        return;
    }

    if (currentPath.endsWith("/project.html")) setActiveLink("projects");
    if (!isHomePage) return;

    // Homepage section navigation.
    const sectionLinks = [...navLinks].filter(link =>
        ["services", "projects"].includes(link.dataset.nav)
    );

    const sections = sectionLinks
    .map(link => document.getElementById(link.dataset.nav))
    .filter(Boolean);

    function activateFromHash() {

        const sectionId = window.location.hash.substring(1);

        if (sectionId && document.getElementById(sectionId)) {
            setActiveLink(sectionId);
        } else {
            setActiveLink("home");
        }

    }

    // Handle direct links and browser history.
    activateFromHash();

    window.addEventListener("hashchange", activateFromHash);

    // Detect the visible section while scrolling.
    if ("IntersectionObserver" in window && sections.length) {

        const observer = new IntersectionObserver(entries => {

            const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                b.intersectionRatio - a.intersectionRatio
            );

            if (visibleSections.length) {
                setActiveLink(visibleSections[0].target.id);
            }

        }, {
            rootMargin: "-25% 0px -60% 0px",
            threshold: [0, 0.1, 0.25, 0.5]
        });

        sections.forEach(section => observer.observe(section));

    }
});
