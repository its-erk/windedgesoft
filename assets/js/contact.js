(() => {
    const form = document.querySelector('#contactForm');
    const steps = [...form.querySelectorAll('fieldset')];
    const progress = document.querySelector('.enquiry-progress');
    const back = document.querySelector('#cf-back');
    const next = document.querySelector('#cf-next');
    const send = document.querySelector('#cf-submit');
    const status = document.querySelector('#formStatus');
    const success = document.querySelector('#enquiry-success');
    const field = name => form.elements.namedItem(name);
    let current = 0;

    const examples = {
        'Website': 'We run a guesthouse and want visitors to compare rooms, see prices and request a booking from their phones.',
        'Web application': 'Our tutors need a shared calendar where students can book a lesson and reschedule it themselves.',
        'Business system': 'We track stock in two shops. Each manager needs to record deliveries and see which items need reordering.',
        'Mobile app': 'Our field team needs to log visits offline and sync notes when they reconnect.',
        'API integration': 'We want our checkout to match M-Pesa payments to orders and send customers a receipt.',
        'Something else': 'Our team copies orders between spreadsheets every day. We’d like help finding a simpler way.'
    };
    const message = field('message');
    const sample = document.querySelector('#service-example');
    const useExample = document.querySelector('#use-example');
    const counter = document.querySelector('#message-length');
    const originalSubject = field('subject').value;
    const originalHint = message.placeholder;
    let productExample = '';
    function updateTools() {
        counter.textContent = message.value.length + ' / ' + message.maxLength;
        useExample.hidden = message.value.length > 0;
    }
    function updateExample() {
        const example = productExample || examples[field('service').value];
        sample.hidden = !example;
        message.placeholder = example || originalHint;
        if (example) {
            const heading = document.createElement('strong');
            heading.textContent = 'Example brief';
            sample.replaceChildren(heading, example);
        }
        updateTools();
    }
    useExample.parentElement.hidden = false;
    useExample.addEventListener('click', () => {
        if (message.value) return;
        message.value = message.placeholder;
        message.focus();
        updateTools();
    });
    message.addEventListener('input', updateTools);
    form.querySelectorAll('[name="service"]').forEach(input => {
        input.addEventListener('change', () => {
            productExample = '';
            field('subject').value = originalSubject;
            document.querySelector('.enquiry-intro h1 span').textContent = 'your project.';
            updateExample();
        });
    });

    function selectedFeatures() {
        return [...form.querySelectorAll('[name="features"]:checked')].map(input => input.value).join(', ');
    }

    function showStep(index, focus = true) {
        current = index;
        send.textContent = 'Send enquiry →';
        updateExample();
        status.hidden = true;
        progress.hidden = false;
        success.hidden = true;
        form.hidden = false;
        steps.forEach((step, i) => {
            step.hidden = i !== index;
            const item = progress.children[i];
            if (i === index) item.setAttribute('aria-current', 'step');
            else item.removeAttribute('aria-current');
            item.classList.toggle('complete', i < index);
            item.querySelector('span').textContent = i < index ? '✓' : i + 1;
        });
        back.hidden = index === 0;
        next.hidden = index === steps.length - 1;
        send.hidden = !next.hidden;
        if (!send.hidden) {
            const budget = field('budget_KES').valueAsNumber;
            const amount = Number.isFinite(budget) ? 'KES ' + budget.toLocaleString('en-KE') : 'Budget open';
            document.querySelector('#brief-summary').textContent =
                [field('service').value, amount, field('timeline').value].join(' · ');
            const features = selectedFeatures();
            const summary = document.querySelector('#brief-features');
            summary.hidden = !features;
            summary.textContent = features ? 'Features — ' + features : '';
            document.querySelector('#brief-description').textContent = field('message').value.trim();
        }
        if (focus) steps[index].querySelector('legend').focus();
    }

    function validate(index) {
        const phone = field('phone').value.trim();
        field('message').setCustomValidity(field('message').value.trim().length < 10 ?
            'Tell us a little more about the project (at least 10 characters).' : '');
        field('name').setCustomValidity(field('name').value.trim().length < 2 ? 'Please enter your name.' : '');
        field('email').setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field('email').value.trim()) ?
            '' : 'Please enter a valid email address.');
        field('phone').setCustomValidity(phone && (!/^\+?[\d()\s-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7) ?
            'Enter a phone number including the area or country code.' : '');
        const invalid = [...steps[index].elements].find(input => !input.validity.valid);
        if (!invalid) return true;
        if (current !== index) showStep(index);
        invalid.reportValidity();
        return false;
    }

    function advance() {
        if (validate(current)) showStep(current + 1);
    }
    next.addEventListener('click', advance);
    back.addEventListener('click', () => showStep(current - 1));
    form.querySelectorAll('[data-edit]').forEach(button => {
        button.addEventListener('click', () => showStep(Number(button.dataset.edit)));
    });
    success.querySelector('button').addEventListener('click', () => showStep(0));

    function deliveryIssue(code) {
        switch (code) {
            case 400:
            case 422:
                return 'The form service rejected the enquiry. Check your contact details and project brief before retrying.';
            case 401:
            case 403:
                return 'The form service blocked this request. Please contact us directly.';
            case 404:
            case 405:
                return 'The enquiry form is unavailable. Please contact us directly.';
            case 408:
            case 504:
                return 'The request timed out. Delivery is uncertain. Retrying could send a duplicate.';
            case 429:
                return 'Too many attempts. Please wait a few minutes before trying again.';
            case 500:
            case 502:
            case 503:
                return 'The form service is temporarily unavailable. Please try again later.';
            case 'offline':
                return 'You’re offline. Reconnect before trying again.';
            case 'rejected':
                return 'The form service didn’t accept your enquiry. Review your details or contact us directly.';
            default:
                return 'We couldn’t confirm delivery. Check your connection. Retrying could send a duplicate.';
        }
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (send.disabled) return;
        if (current < steps.length - 1) return advance();
        if (!steps.every((_, index) => validate(index))) return;
        if (field('website').value || field('botcheck').checked) return;

        const data = new FormData(form);
        if (data.has('features')) data.set('features', selectedFeatures());
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 20000);
        status.hidden = true;
        steps.forEach(step => step.disabled = true);
        back.disabled = send.disabled = true;
        send.textContent = 'Sending…';
        let issue;
        try {
            const response = await fetch(form.action, {
                method: 'POST', body: data, headers: {Accept: 'application/json'}, signal: controller.signal
            });
            if (!response.ok) {
                issue = response.status;
                return;
            }
            const result = await response.json();
            if (result?.success !== true) {
                issue = result?.success === false ? 'rejected' : 'unconfirmed';
                return;
            }
            form.reset();
            form.hidden = progress.hidden = true;
            success.hidden = false;
            success.querySelector('h2').focus();
        } catch {
            issue = controller.signal.aborted ? 408 : navigator.onLine === false ? 'offline' : 'unconfirmed';
        } finally {
            clearTimeout(timeout);
            steps.forEach(step => step.disabled = false);
            back.disabled = send.disabled = false;
            send.textContent = issue ? 'Try again →' : 'Send enquiry →';
            if (issue) {
                status.querySelector('strong').textContent = deliveryIssue(issue);
                status.hidden = false;
                status.focus();
                status.scrollIntoView({block: "center", behavior: "instant"});
            }
        }
    });

    // Without JavaScript the complete form uses native validation and submission.
    form.noValidate = true;
    form.querySelector('.brief').hidden = false;
    const product = new URLSearchParams(location.search).get('product');
    if (product === 'velora' || product === 'sentinel') {
        const name = product === 'velora' ? 'Velora' : 'Sentinel';
        field('service').value = 'Business system';
        field('subject').value = name + ' enquiry from the Windedgesoft website';
        document.querySelector('.enquiry-intro h1 span').textContent = name + '.';
        document.querySelector('.enquiry-intro p').firstChild.textContent = 'Tell us what your team needs, or ';
        productExample = product === 'velora'
            ? 'We’d like to use Velora to issue monthly invoices and track overdue accounts.'
            : 'We’d like to use Sentinel to monitor our websites and track certificate renewals.';
        showStep(1, false);
    } else {
        showStep(0, false);
    }

    if (navigator.clipboard?.writeText) {
        const notice = document.querySelector('#copy-status');
        let clear;
        document.querySelectorAll('.direct-link button').forEach(button => {
            button.hidden = false;
            button.addEventListener('click', async () => {
                const link = button.previousElementSibling;
                try {
                    await navigator.clipboard.writeText(link.href.split(':')[1]);
                    notice.textContent = link.protocol === 'tel:' ? 'Phone number copied.' : 'Email address copied.';
                } catch {
                    notice.textContent = 'Select the contact details to copy them manually.';
                }
                clearTimeout(clear);
                clear = setTimeout(() => notice.textContent = '', 3500);
            });
        });
    }
})();
