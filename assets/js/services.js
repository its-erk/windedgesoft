const services = document.querySelector('#services');

function setupSales(panel) {
    const week = panel.querySelector('.week');
    const totals = [4200, 6800, 5100, 8600, 7400, 9800, 6300];
    const peak = Math.max(...totals);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    days.forEach((day, index) => {
        const bar = document.createElement('button');
        bar.type = 'button';
        bar.textContent = day;
        bar.style.setProperty('--amount', totals[index] / peak);
        bar.addEventListener('click', () => {
            for (const item of week.children) item.setAttribute('aria-pressed', String(item === bar));
            panel.querySelector('output').textContent = day + ' · KSh ' + totals[index].toLocaleString('en-KE');
        });
        week.append(bar);
    });
    week.children[3].click();
}

function setupVisits(panel) {
    const visits = [
        ['Kilifi', 'Site survey', 'Complete'],
        ['Mtwapa', 'Stock check', 'In progress'],
        ['Mombasa', 'Delivery', 'Scheduled']
    ];
    const phone = panel.querySelector('.handset');
    const [back, forward] = panel.querySelectorAll('button');
    let current = 0;

    function show(delta) {
        current = (current + delta + visits.length) % visits.length;
        const [town, task, status] = visits[current];
        phone.querySelector('strong').textContent = town;
        phone.querySelector('span').textContent = task;
        phone.querySelector('b').textContent = status;
        phone.querySelector('small').textContent = 'Visits · ' + (current + 1) + '/' + visits.length;
        if (delta && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            phone.animate([{ transform: 'translateX(' + delta * 10 + 'px)', opacity: .6 }, {}], 220);
        }
    }
    back.onclick = () => show(-1);
    forward.onclick = () => show(1);
    let start;
    phone.onpointerdown = event => {
        if (!event.isPrimary || event.button !== 0) return;
        phone.setPointerCapture(event.pointerId);
        start = event;
    };
    phone.onpointercancel = () => { start = null; };
    phone.onpointerup = event => {
        if (start?.pointerId !== event.pointerId) return;
        const dx = event.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(30, Math.abs(event.clientY - start.clientY))) show(dx < 0 ? 1 : -1);
        start = null;
    };
    show(0);
}

function setupSync(panel) {
    const button = panel.querySelector('button');
    const status = panel.querySelector('small');
    const database = panel.querySelector('.route div:last-child b');
    button.onclick = async () => {
        if (button.disabled) return;
        button.disabled = true;
        database.textContent = '0';
        status.textContent = 'Sending orders…';
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        for (const line of panel.querySelectorAll('.route i')) {
            if (!reduced) await line.animate([{backgroundPosition:'100% 0'}, {backgroundPosition:'0% 0'}], 520).finished;
            status.textContent = 'Saving orders…';
        }
        database.textContent = '3';
        status.textContent = '✓ 3 orders synced';
        button.textContent = 'Replay sync ↻';
        button.disabled = false;
    };
}

setupSales(services.querySelector('.sales'));
setupVisits(services.querySelector('.field'));
setupSync(services.querySelector('.sync'));
for (const demo of services.querySelectorAll('.play')) {
    demo.previousElementSibling.hidden = true;
    demo.hidden = false;
}
