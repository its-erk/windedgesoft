function setupTerminal() {
    const trigger = document.querySelector('#shell-open');
    const shell = document.querySelector('#shell');
    const input = shell.querySelector('input');
    const log = shell.querySelector('pre');
    const links = new Map([['about','about.html'], ['projects','#projects'], ['services','#services'], ['contact','#contact']]);
    trigger.hidden = false;
    trigger.onclick = () => shell.showModal();
    shell.querySelector('button').onclick = () => shell.close();
    shell.querySelector('form').onsubmit = event => {
        event.preventDefault();
        const command = input.value.trim().toLowerCase();
        input.value = '';
        if (links.has(command)) {
            shell.close();
            location.assign(links.get(command));
            return;
        }
        if (command === 'clear') log.textContent = '';
        else log.textContent += '\n$ ' + command + '\n' + (command === 'help'
            ? 'about    · Meet the studio\nprojects · Selected work\nservices · What we build\ncontact  · Get in touch\nclear    · Clear history'
            : 'Unknown command. Type help.');
        log.scrollTop = log.scrollHeight;
        input.focus();
    };
}

setupTerminal();
