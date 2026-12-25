// The images are already redacted and watermarked. UI controls cannot prevent capture.
function enableDocumentViewer() {
    const items = document.querySelectorAll('.project-docs details');
    if (!items.length || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;

    const viewer = document.createElement('dialog');
    viewer.className = 'doc-viewer';
    viewer.setAttribute('aria-labelledby', 'doc-title');
    viewer.innerHTML = `
        <header>
            <h2 id="doc-title"></h2>
            <button type="button" class="doc-zoom" aria-pressed="false">Zoom</button>
            <button type="button" class="doc-close" aria-label="Close preview" autofocus>×</button>
        </header>
        <div class="doc-page" tabindex="0" role="region" aria-labelledby="doc-title"></div>`;
    document.body.append(viewer);
    const title = viewer.querySelector('h2');
    const page = viewer.querySelector('.doc-page');
    const zoom = viewer.querySelector('.doc-zoom');
    viewer.querySelector('.doc-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    zoom.addEventListener('click', () => {
        const enlarged = page.classList.toggle('is-zoomed');
        zoom.setAttribute('aria-pressed', String(enlarged));
        page.scrollTo(0, 0);
    });

    // Preserve native expandable content if scripting or dialog support is unavailable.
    for (const item of items) {
        const summary = item.querySelector('summary');
        const figure = item.querySelector('figure');
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.textContent = summary.textContent;
        trigger.setAttribute('aria-haspopup', 'dialog');
        trigger.title = summary.dataset.title;
        figure.querySelector('img').addEventListener('contextmenu', event => event.preventDefault());
        trigger.addEventListener('click', () => {
            title.textContent = trigger.title;
            page.classList.remove('is-zoomed');
            zoom.setAttribute('aria-pressed', 'false');
            page.replaceChildren(figure);
            viewer.showModal();
            page.scrollTo(0, 0);
        });
        item.replaceWith(trigger);
    }
}

enableDocumentViewer();
