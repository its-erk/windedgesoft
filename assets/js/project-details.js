// Every screenshot remains accessible as a full-size link without scripting.
const gallery = document.querySelector('.study-gallery');
const figures = [...gallery.querySelectorAll('figure')];
const controls = document.createElement('div');
controls.className = 'gallery-controls';
controls.setAttribute('role','group');
controls.setAttribute('aria-label','Choose a screenshot');
function select(index) {
    figures.forEach((figure,i) => {
        figure.hidden = i !== index;
        controls.children[i].setAttribute('aria-pressed', String(i === index));
    });
}
figures.forEach((figure,i) => {
    const button = document.createElement('button');
    const caption = figure.querySelector('figcaption');
    button.textContent = caption.textContent;
    caption.textContent = figure.querySelector('img').alt;
    button.addEventListener('click', () => select(i));
    controls.append(button);
});
gallery.prepend(controls);
select(0);
