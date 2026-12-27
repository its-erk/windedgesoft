(() => {
  const viewer = document.querySelector('#what-we-build');
  const projects = viewer.querySelectorAll('.studio-project');
  const controls = viewer.querySelector('.studio-controls div');
  let current = 0;
  function show(index) {
    current = (index + projects.length) % projects.length;
    projects.forEach((project, i) => { project.hidden = i !== current; });
  }
  show(0);
  controls.hidden = false;
  controls.querySelectorAll('button').forEach((button, i) => {
    button.addEventListener('click', () => show(current + (i ? 1 : -1)));
  });
})();
