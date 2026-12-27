const featureScreen = document.querySelector('.feature-screen');
for (const feature of document.querySelectorAll('.product-features details')) {
    feature.addEventListener('toggle', () => {
        if (!feature.open) return;
        const img = featureScreen.querySelector('img');
        img.src = feature.dataset.screen;
        img.alt = feature.querySelector('summary').textContent;
        featureScreen.href = feature.querySelector('a').href;
    });
}
