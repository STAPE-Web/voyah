class DefaultSlide extends HTMLElement {
    static get observedAttributes() {
        return ['type', 'src', 'poster', 'model', 'description'];
    }
}

class DefaultSlider extends HTMLElement {
    connectedCallback() {
        this.currentIndex = 0;
        setTimeout(() => this.init(), 200);
    }

    init() {
        const originalSlides = Array.from(this.querySelectorAll('default-slide'));
        if (originalSlides.length === 0) return;

        this.slidesData = originalSlides.map(s => ({
            type: s.getAttribute('type') || 'img',
            src: s.getAttribute('src') || '',
            poster: s.getAttribute('poster') || '',
            model: s.getAttribute('model') || '',
            description: s.getAttribute('description') || ''
        }));

        // Проверяем, есть ли описание хотя бы в одном слайде
        const hasDescription = this.slidesData.some(s => s.description.trim() !== '');

        this.innerHTML = `
            <div class="DefaultSlider">
                <div class="DisplayArea">
                    ${this.slidesData.map((s, i) => `
                        <div class="MediaItem ${i === 0 ? 'active' : ''}">
                            ${s.type === 'video'
                ? `<app-video src="${s.src}" poster="${s.poster}"></app-video>`
                : `<img src="${s.src}" alt="${s.model}" loading="lazy">`
            }
                        </div>
                    `).join('')}
                </div>
                
                <div class="Navigation">
                    <div class="NavBox">
                        <div class="List">
                            ${this.slidesData.map((s, i) => `<p data-idx="${i}">${s.model}</p>`).join('')}
                        </div>
                        <div class="LineBase">
                            <div class="ActiveLine"></div>
                        </div>
                    </div>
                    
                    ${hasDescription ? `
                        <div class="DescriptionArea">
                            ${this.slidesData.map((s, i) => {
                const formattedDesc = s.description.replace(/\|/g, '<span class="separator">|</span>');
                return `<p class="DescItem ${i === 0 ? 'active' : ''}">${formattedDesc}</p>`;
            }).join('')}
                        </div>    
                    ` : ''}
                </div>
            </div>
        `;

        this.mediaItems = this.querySelectorAll('.MediaItem');
        this.descItems = this.querySelectorAll('.DescItem'); // Будет пустым списком, если описаний нет
        this.listItems = this.querySelectorAll('.List p');
        this.activeLine = this.querySelector('.ActiveLine');
        this.listContainer = this.querySelector('.List');

        this.initEvents();
        setTimeout(() => this.update(0), 50);
    }

    initEvents() {
        this.listItems.forEach(p => {
            p.onmouseenter = () => this.update(parseInt(p.dataset.idx));
        });
        window.addEventListener('resize', () => this.update(this.currentIndex));
    }

    update(index) {
        this.currentIndex = index;

        // 1. Fade контента
        this.mediaItems.forEach((item, i) => {
            const isActive = i === index;
            item.classList.toggle('active', isActive);

            // Проверка: анимируем описание только если элементы существуют
            if (this.descItems && this.descItems[i]) {
                this.descItems[i].classList.toggle('active', isActive);
            }

            const customVideo = item.querySelector('app-video');
            if (customVideo) {
                const v = customVideo.querySelector('video');
                if (v) isActive ? v.play().catch(() => { }) : v.pause();
            }
        });

        // 2. Текст заголовка
        this.listItems.forEach((p, i) => p.classList.toggle('active', i === index));

        // 3. Линия
        const activeItem = this.listItems[index];
        if (!activeItem) return;

        const listRect = this.listContainer.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const width = itemRect.width + 15;
        const left = (itemRect.left - listRect.left) + (itemRect.width / 2) - (width / 2);

        this.activeLine.style.width = `${width}px`;
        this.activeLine.style.transform = `translateX(${left}px)`;
    }
}

customElements.define('default-slide', DefaultSlide);
customElements.define('default-slider', DefaultSlider);
