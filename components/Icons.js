class AppIcon extends HTMLElement {
    static get observedAttributes() {
        return ['name', 'size'];
    }

    attributeChangedCallback() {
        this.render();
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const name = this.getAttribute('name');
        const size = this.getAttribute('size') || '24';
        const iconPath = `/assets/icons/${name}.png`;

        if (!name) return;

        this.innerHTML = `
            <img src="${iconPath}" 
                 alt="${name}" 
                 style="width: ${size}px; height: ${size}px; object-fit: contain; display: block;"
                 onerror="this.style.display='none'">
        `;
    }
}

customElements.define('app-icon', AppIcon);