class ColorSlide extends HTMLElement {
    static get observedAttributes() {
        return ['src', 'color-img', 'model'];
    }
}

class ColorSlider extends HTMLElement {
    connectedCallback() {
        this.currentIndex = 0;
        setTimeout(() => this.init(), 200);
    }

    init() {
        const originalSlides = Array.from(this.querySelectorAll('color-slide'));
        if (originalSlides.length === 0) return;

        this.slidesData = originalSlides.map(s => ({
            src: s.getAttribute('src') || '',
            colorImg: s.getAttribute('color-img') || '',
            model: s.getAttribute('model') || ''
        }));

        this.innerHTML = `
            <div class="ColorSlider">
                <div class="DisplayArea">
                    ${this.slidesData.map((s, i) => `
                        <div class="MediaItem ${i === 0 ? 'active' : ''}">
                            <img src="${s.src}" alt="${s.model}" loading="lazy">
                        </div>
                    `).join('')}
                </div>
                
                <div class="ColorNavigation">
                    ${this.slidesData.map((s, i) => `
                        <div class="ColorItem ${i === 0 ? 'active' : ''}" data-idx="${i}">
                            <div class="Circle">
                                <img src="${s.colorImg}" alt="">
                            </div>
                            <p>${s.model}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.mediaItems = this.querySelectorAll('.MediaItem');
        this.navItems = this.querySelectorAll('.ColorItem');

        this.initEvents();
    }

    initEvents() {
        this.navItems.forEach(item => {
            item.onclick = () => this.update(parseInt(item.dataset.idx));
        });
    }

    update(index) {
        if (this.currentIndex === index) return;

        const direction = index > this.currentIndex ? 'next' : 'prev';
        this.currentIndex = index;

        this.mediaItems.forEach((item, i) => {
            item.classList.remove('active', 'slide-next', 'slide-prev');
            if (i === index) {
                item.classList.add('active', `slide-${direction}`);
            }
        });

        this.navItems.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }
}

customElements.define('color-slide', ColorSlide);
customElements.define('color-slider', ColorSlider);
