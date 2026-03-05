class MyButton extends HTMLElement {
    static get observedAttributes() {
        return ['type', 'onclick']; // Добавили onclick в список отслеживаемых
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            if (name === 'type') this.updateButtonType(newValue);
            if (name === 'onclick') this.updateOnClick(newValue);
        }
    }

    connectedCallback() {
        setTimeout(() => this.render(), 0);
    }

    render() {
        if (this.querySelector('button')) return;

        const type = this.getAttribute('type') || 'default';
        const onclickAttr = this.getAttribute('onclick') || '';
        const content = this.innerHTML;

        this.innerHTML = `
            <button class="Button btn-${type}" ${onclickAttr ? `onclick="${onclickAttr}"` : ''}>
                ${content}
            </button>
        `;

        this.removeAttribute('onclick');
    }

    updateButtonType(newType) {
        const btn = this.querySelector('button');
        if (btn) btn.className = `Button btn-${newType}`;
    }

    updateOnClick(newHandler) {
        const btn = this.querySelector('button');
        if (btn && typeof newHandler === 'string') {
            btn.setAttribute('onclick', newHandler);
        }
    }
}

customElements.define('app-button', MyButton);
