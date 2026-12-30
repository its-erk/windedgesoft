(() => {
  const modal = document.querySelector('#quick-view');
  if (!modal?.showModal) return;
  const rows = [...document.querySelectorAll('.work-row')];
  const image = modal.querySelector('img');
  const devices = modal.querySelectorAll('[data-device]');
  const action = modal.querySelector('.open-product');
  let current = 0;
  let device;

  function display(index, screen) {
    current = (index + rows.length) % rows.length;
    device = screen;
    const row = rows[current];
    const mode = devices[device].dataset.device;
    const source = row.querySelector(mode === 'mobile' ? '.phone img' : '.laptop img');
    image.dataset.frame = mode;
    modal.querySelector('.screen small').hidden = mode !== 'tablet';
    const link = row.querySelector('.work-links a');
    image.src = source.getAttribute('src');
    image.alt = source.alt;
    modal.querySelector('h2').textContent = row.querySelector('h3').textContent;
    modal.querySelector('.view-count').textContent = (current + 1) + ' / ' + rows.length;
    action.href = link.href;
    action.target = link.target || '_self';
    action.textContent = link.textContent;
    devices.forEach((button,i) => button.setAttribute('aria-pressed', i === device));
  }

  rows.forEach((row,i) => {
    const trigger = row.querySelector('.device-stage');
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-label','Quick view of ' + row.querySelector('h3').textContent);
    trigger.addEventListener('click',event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      device ??= window.innerWidth <= 640 ? 2 : 0;
      display(i,device);
      modal.showModal();
    });
  });
  devices.forEach((button,i) => button.onclick = () => display(current,i));
  modal.querySelector('.previous').onclick = () => display(current-1,device);
  modal.querySelector('.next').onclick = () => display(current+1,device);
  modal.querySelector('.dismiss').onclick = () => modal.close();
  modal.onkeydown = event => {
    if (event.key === 'ArrowRight') display(current+1,device);
    if (event.key === 'ArrowLeft') display(current-1,device);
  };
})();
