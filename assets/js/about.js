(() => {
    const team = document.querySelector('.studio-people');
    const portraits = [...team.querySelectorAll('.portrait')];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;

    function lookAtPointer(event) {
        if (event.pointerType === 'touch') return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
            const bounds = portraits.map(avatar => avatar.getBoundingClientRect());
            portraits.forEach((avatar, index) => {
                const rect = bounds[index];
                const dx = event.clientX - rect.left - rect.width / 2;
                const dy = event.clientY - rect.top - rect.height / 2;
                // Keep the pupils within the whites, even at the screen edges.
                const distance = Math.max(90, Math.hypot(dx, dy));
                avatar.style.setProperty('--x', 28 * dx / distance + '%');
                avatar.style.setProperty('--y', 18 * dy / distance + '%');
            });
        });
    }

    function rest() {
        cancelAnimationFrame(frame);
        for (const avatar of portraits) {
            avatar.style.removeProperty('--x');
            avatar.style.removeProperty('--y');
        }
    }

    let visible = false;
    function updateTracking() {
        if (visible && !reduced.matches) {
            document.addEventListener('pointermove', lookAtPointer);
        } else {
            document.removeEventListener('pointermove', lookAtPointer);
            rest();
        }
    }

    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        updateTracking();
    }).observe(team);
    reduced.addEventListener('change', updateTracking);
    document.documentElement.addEventListener('pointerleave', rest);

    for (const avatar of portraits) {
        avatar.addEventListener('click', () => {
            if (reduced.matches) return;
            avatar.querySelector('.face i:last-child').animate(
                [{transform: 'scaleY(1)'}, {transform: 'scaleY(.1)'}, {transform: 'scaleY(1)'}],
                {duration: 320, easing: 'ease-in-out'}
            );
        });
    }
})();

(() => {
    const meaning = document.querySelector('.meaning');
    const values = [
        ['We look for a task your team does twice and find a way to do it once.', 'M18 34C18 28 10 27 10 17A14 14 0 1 1 38 17C38 27 30 28 30 34Z M19 40H29 M22 45H26 M24 34V21L19 16M24 21L29 16'],
        ['We check the details, from a rounded invoice total to a payment that arrives twice.', 'M24 7a17 17 0 1 0 .01 0 M24 16a8 8 0 1 0 .01 0 M24 2V12 M24 36V46 M2 24H12 M36 24H46'],
        ['We use spacing, colour and type to guide your eye to the next action.', 'M5 39C5 4 43 4 43 22S6 45 6 25S42 4 42 39']
    ];
    const words = [...document.querySelectorAll('#story .location span')].map((word, i) => {
        const button = document.createElement('button');
        button.textContent = word.textContent;
        button.setAttribute('aria-expanded', 'false');
        button.onclick = () => {
            const close = button.getAttribute('aria-expanded') === 'true';
            words.forEach(el => el.setAttribute('aria-expanded', String(!close && el === button)));
            meaning.hidden = close;
            if (close) return;
            meaning.querySelector('span').textContent = values[i][0];
            const path = meaning.querySelector('path');
            path.setAttribute('d', values[i][1]);
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
                path.animate([{strokeDashoffset:1}, {strokeDashoffset:0}], 650);
        };
        word.replaceWith(button);
        return button;
    });

    const stack = {
        PHP: ['Handles the business rules behind invoices, monitoring, predictions and member accounts.', 'Velora', 'Sentinel', 'Sportivoio', 'AviziTrack'],
        MySQL: ['Stores records such as service checks, fixtures and member transactions.', 'Sentinel', 'Sportivoio', 'AviziTrack'],
        JavaScript: ['Updates charts and dashboard controls as you work.', 'Velora', 'AviziTrack'],
        MariaDB: ['Keeps client records, invoices and payments connected.', 'Velora'],
        OpenSSL: ['Reads certificate details so teams can track expiry dates.', 'Sentinel'],
        'M-Pesa': ['Lets members pay for a subscription from their phone.', 'Sportivoio']
    };
    const tech = document.querySelector('#technology');
    const nodes = tech.querySelectorAll('button');
    const result = tech.querySelector('.tech-result');
    nodes.forEach(node => {
        node.onclick = () => {
            nodes.forEach(el => el.setAttribute('aria-pressed', String(node === el)));
            const [description, ...projects] = stack[node.textContent];
            result.querySelector('h3').textContent = node.textContent;
            result.querySelector('p').textContent = description;
            result.querySelector('div').replaceChildren(...projects.map(name => {
                const link = document.createElement('a');
                link.href = name.toLowerCase() + '-case-study.html';
                link.textContent = name + ' ↗';
                return link;
            }));
        };
    });
    nodes[0].click();
    tech.hidden = false;
})();
