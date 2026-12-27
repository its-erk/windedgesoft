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

    const nav = document.querySelector('#mainNav');
    const toggle = nav.querySelector('.theme-switch');
    const menu = nav.querySelector('.product-menu');
    const root = document.documentElement;
    function applyTheme(light, initial = false) {
        // Apply all colours in the same frame, including normally animated links.
        if (!initial) {
            root.classList.add('switching-theme');
            requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('switching-theme')));
        }
        if (!initial) root.dataset.theme = light ? 'light' : 'dark';
        toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
        toggle.title = toggle.getAttribute('aria-label');
        toggle.firstElementChild.className = light ? 'fas fa-moon' : 'fas fa-sun';
        document.querySelector('meta[name="theme-color"]').content = light ? '#f8fbfc' : '#070b10';
    }
    applyTheme(root.dataset.theme === 'light', true);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
        applyTheme(root.dataset.theme !== 'light');
        try { localStorage.setItem('windedgesoft-theme', root.dataset.theme); } catch {}
    });
    addEventListener('storage', event => {
        if (event.key === 'windedgesoft-theme') applyTheme(event.newValue === 'light');
    });
    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.open) {
            menu.open = false;
            menu.querySelector('summary').focus();
        }
    });
    const links = [...nav.querySelectorAll('[data-nav]')];
    const marker = document.createElement('span');
    marker.className = 'nav-marker';
    nav.append(marker);
    const sections = ['services','projects'].map(id=>document.getElementById(id)).filter(Boolean);
    const page = location.pathname.split('/').pop();
    const fixedPage = page.startsWith('case-') ? 'projects' : {'velora.html':'products','sentinel.html':'products','project.html':'projects','about.html':'about','contact.html':'contact'}[page];
    let active;
    let pending = false;
    function update() {
        pending = false;
        const position = innerHeight * .35;
        const visible = sections.find(section=>{
            const rect = section.getBoundingClientRect();
            return rect.top <= position && rect.bottom > position;
        });
        const key = fixedPage || visible?.id || 'home';
        if (active?.dataset.nav === key) return;
        active = links.find(link=>link.dataset.nav === key);
        for (const link of links) {
            link.classList.toggle('active',link===active);
            if (link===active) link.setAttribute('aria-current',visible?'location':'page');
            else link.removeAttribute('aria-current');
        }
        placeMarker();
    }
    function placeMarker() {
        if (innerWidth < 992) return;
        const rect = active.getBoundingClientRect();
        marker.style.transform = 'translateX('+(rect.left+rect.width/2-13)+'px)';
    }
    function requestUpdate() {
        if (pending) return;
        pending = true;
        requestAnimationFrame(update);
    }
    if (sections.length && scrollY === 0) {
        active = links[0];
        active.classList.add('active');
        active.setAttribute('aria-current','page');
    }
    requestUpdate();
    if (sections.length) addEventListener('scroll',requestUpdate,{passive:true});
    addEventListener('resize',()=>{requestUpdate();if (active) placeMarker();});
    document.fonts.ready.then(() => { if (active) placeMarker(); });
    const hamburger = nav.querySelector('.navbar-toggler');
    const panel = nav.querySelector('.navbar-collapse');
    function expandNavigation(open) {
        panel.classList.toggle('show', open);
        hamburger.setAttribute('aria-expanded', String(open));
        if (!open) menu.open = false;
    }
    hamburger.addEventListener('click', () => expandNavigation(!panel.classList.contains('show')));
    document.addEventListener('click', event => {
        if (panel.classList.contains('show') && (!nav.contains(event.target) || event.target.closest('a'))) {
            expandNavigation(false);
        }
    });
    nav.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !menu.open && panel.classList.contains('show')) {
            expandNavigation(false);
            hamburger.focus();
        }
    });

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const knot = document.querySelector('#knot');
    if (knot && 'IntersectionObserver' in window) {
        const pause = document.createElement('button');
        pause.className = 'motion-toggle';
        pause.type = 'button';
        pause.setAttribute('aria-label','Pause artwork');
        pause.innerHTML = '<i class="fas fa-pause" aria-hidden="true"></i>';
        knot.after(pause);
        pause.onclick = () => {
            const paused = knot.classList.toggle('paused');
            pause.setAttribute('aria-label',paused ? 'Play artwork' : 'Pause artwork');
            pause.firstChild.className = paused ? 'fas fa-play' : 'fas fa-pause';
            knot.style.removeProperty('--tilt');
        };
        new IntersectionObserver(([entry])=>{
            knot.classList.toggle('in-view',entry.isIntersecting);
        }).observe(knot);
    }
    for (const element of document.querySelectorAll('.device-stage, #knot')) {
        element.addEventListener('pointermove',event=>{
            if (!motion.matches || element.classList.contains('paused') || event.pointerType !== 'mouse') return;
            const rect = element.getBoundingClientRect();
            const x = (event.clientX-rect.left)/rect.width-.5;
            const y = (event.clientY-rect.top)/rect.height-.5;
            element.style.setProperty('--tilt','perspective(1100px) rotateX('+(-y*7)+'deg) rotateY('+(x*9)+'deg)');
        });
        element.addEventListener('pointerleave',()=>element.style.removeProperty('--tilt'));
    }
});
