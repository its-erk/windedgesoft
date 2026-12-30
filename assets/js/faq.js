function setupFAQ() {
    const questions = [...document.querySelectorAll('#faq details')];
    if (!questions.length) return;
    const panel = questions[0].parentElement;
    const chat = document.createElement('div');
    chat.className = 'chat';
    const reply = document.createElement('div');
    reply.setAttribute('aria-live', 'polite');
    const options = document.createElement('div');
    options.className = 'choices';
    const start = document.createElement('a');
    const enquiry = document.getElementById('contact-form-section');
    start.href = enquiry ? '#contact-form-section' : '#contact';
    start.textContent = enquiry ? 'Back to enquiry form ↑' : 'Plan a project ↓';
    questions.forEach((item, i) => {
        const question = item.querySelector('summary').textContent;
        const option = document.createElement('button');
        option.type = 'button';
        option.textContent = question;
        option.addEventListener('click', event => {
            const prompt = document.createElement('strong');
            prompt.textContent = question;
            reply.replaceChildren(prompt, item.querySelector('p').cloneNode(true));
            [...options.children].forEach((el, n) => el.setAttribute('aria-pressed', String(n === i)));
            if (event.isTrusted && reply.getBoundingClientRect().top < 80) {
                reply.scrollIntoView({block: 'center'});
            }
        });
        options.append(option);
    });
    chat.append(reply, options, start);
    panel.replaceChildren(chat);
    options.firstChild.click();
}

setupFAQ();
