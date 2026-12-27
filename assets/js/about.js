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
