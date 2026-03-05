class ListSlide extends HTMLElement {
    static get observedAttributes() {
        return ['model', 'items'];
    }
}

class ListSlider extends HTMLElement {
    connectedCallback() {
        this.currentIndex = 0;
        setTimeout(() => this.init(), 200);
    }

    init() {
        const originalSlides = Array.from(this.querySelectorAll('list-slide'));
        if (originalSlides.length === 0) return;

        this.slidesData = originalSlides.map(s => {
            const itemsRaw = s.getAttribute('items') || '';
            const itemsArray = itemsRaw.split(',').map(i => i.trim()).filter(i => i);
            return {
                model: s.getAttribute('model') || '',
                items: itemsArray,
                count: itemsArray.length
            };
        });

        this.innerHTML = `
            <div class="ListSlider">
                <div class="Navigation">
                    <div class="NavBox">
                        <div class="List">
                            ${this.slidesData.map((s, i) => `
                                <p data-idx="${i}">${s.model} (${s.count})</p>
                            `).join('')}
                        </div>
                        <div class="LineBase">
                            <div class="ActiveLine"></div>
                        </div>
                    </div>
                </div>

                <div class="ContentArea">
                    ${this.slidesData.map((s, i) => `
                        <div class="GridContainer ${i === 0 ? 'active' : ''}">
                            ${s.items.map(item => `<div class="GridItem">
                                <div></div>    
                                <p>${item}</p>
                            </div>`).join('')}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.listItems = this.querySelectorAll('.List p');
        this.gridContainers = this.querySelectorAll('.GridContainer');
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

        this.gridContainers.forEach((grid, i) => grid.classList.toggle('active', i === index));
        this.listItems.forEach((p, i) => p.classList.toggle('active', i === index));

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

customElements.define('list-slide', ListSlide);
customElements.define('list-slider', ListSlider);
