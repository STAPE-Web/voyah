class ArrowsSlide extends HTMLElement {
    connectedCallback() {
        this.render();
    }
    render() {
        const img = this.getAttribute('img') || '';
        this.innerHTML = `<img src="${img}" alt="" style="width:100%; display:block;">`;
    }
}

class ArrowsSlider extends HTMLElement {
    connectedCallback() {
        this.currentIndex = 1;
        this.startX = 0;
        this.diffX = 0;
        this.isDragging = false;
        this.currentSpecs = []; // Храним текущие числа для анимации

        setTimeout(() => this.init(), 200);
    }

    init() {
        const originalSlides = Array.from(this.querySelectorAll('arrows-slide'));
        if (originalSlides.length === 0) return;

        this.innerHTML = `
            <div class="ArrowsSlider">
                <div class="List"></div>
                <div class="Slide">
                    <button class="round btn-prev"><app-icon name="chevron-left"></app-icon></button>
                    <div class="SliderViewport" style="overflow:hidden; flex:1;">
                        <div class="SliderTrack" style="display:flex; transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);"></div>
                    </div>
                    <button class="round btn-next"><app-icon name="chevron-right"></app-icon></button>
                </div>
                <div class="Box">
                    <div class="Values"></div>
                    <div class="Buttons">
                        <app-button type="outline" class="btn-more">Узнать больше</app-button>
                        <app-button type="default" onclick="location.href='/order/'">Заказать сейчас</app-button>
                    </div>
                </div>
            </div>
        `;

        this.track = this.querySelector('.SliderTrack');
        this.list = this.querySelector('.List');
        this.viewport = this.querySelector('.SliderViewport');

        const firstClone = originalSlides[0].cloneNode(true);
        const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

        this.track.appendChild(lastClone);
        originalSlides.forEach((s, i) => {
            const slideClone = s.cloneNode(true);
            this.track.appendChild(slideClone);

            const p = document.createElement('p');
            p.textContent = s.getAttribute('model');
            p.onclick = () => this.goTo(i + 1);
            this.list.appendChild(p);
        });
        this.track.appendChild(firstClone);

        this.slides = Array.from(this.track.querySelectorAll('arrows-slide'));
        this.slides.forEach(s => s.style.flex = '0 0 100%');

        this.initEvents();
        this.updatePosition(false);
        this.updateStates(false); // Первый запуск без анимации счета
    }

    // Функция анимации цифр
    animateValue(element, start, end, duration) {
        if (start === end) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.innerHTML = current;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }

    initEvents() {
        this.querySelector('.btn-next').onclick = () => this.goTo(this.currentIndex + 1);
        this.querySelector('.btn-prev').onclick = () => this.goTo(this.currentIndex - 1);

        const getX = e => e.touches ? e.touches[0].clientX : e.clientX;
        this.track.addEventListener('mousedown', e => this.start(getX(e)));
        this.track.addEventListener('touchstart', e => this.start(getX(e)), { passive: true });
        window.addEventListener('mousemove', e => this.move(getX(e)));
        window.addEventListener('touchmove', e => this.move(getX(e)), { passive: false });
        window.addEventListener('mouseup', () => this.end());
        window.addEventListener('touchend', () => this.end());
        this.track.addEventListener('transitionend', () => this.checkEdges());
    }

    start(x) {
        this.isDragging = true;
        this.startX = x;
        this.track.style.transition = 'none';
    }

    move(x) {
        if (!this.isDragging) return;
        this.diffX = x - this.startX;
        this.setTransform((this.currentIndex * -this.viewport.offsetWidth) + this.diffX);
    }

    end() {
        if (!this.isDragging) return;
        this.isDragging = false;
        if (this.diffX < -100) this.currentIndex++;
        else if (this.diffX > 100) this.currentIndex--;
        this.goTo(this.currentIndex);
        this.diffX = 0;
    }

    checkEdges() {
        if (this.currentIndex === 0) {
            this.currentIndex = this.slides.length - 2;
            this.updatePosition(false);
        }
        if (this.currentIndex === this.slides.length - 1) {
            this.currentIndex = 1;
            this.updatePosition(false);
        }
        this.updateStates(false);
    }

    goTo(index) {
        this.currentIndex = index;
        this.updatePosition(true);
        this.updateStates(true);
    }

    updatePosition(animate) {
        this.track.style.transition = animate ? 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' : 'none';
        this.setTransform(this.currentIndex * -this.viewport.offsetWidth);
    }

    setTransform(val) {
        this.track.style.transform = `translateX(${val}px)`;
    }

    updateStates(shouldAnimate) {
        let dotIdx = this.currentIndex - 1;
        if (dotIdx < 0) dotIdx = this.list.children.length - 1;
        if (dotIdx >= this.list.children.length) dotIdx = 0;

        Array.from(this.list.children).forEach((p, i) => p.classList.toggle('active', i === dotIdx));

        const currentSlide = this.slides[this.currentIndex];
        const specsAttr = currentSlide.getAttribute('specs') || "";
        const specsArray = specsAttr.split(';').filter(s => s.trim()).map(s => {
            const [v, u, l] = s.split('|').map(p => p.trim());
            return { value: parseInt(v.replace(/\s/g, '')), unit: u, label: l };
        });

        const valuesContainer = this.querySelector('.Values');

        // Рендерим структуру, если она изменилась или это первый запуск
        if (valuesContainer.children.length !== specsArray.length) {
            valuesContainer.innerHTML = specsArray.map(s => `
                <div><h5><span class="num">${s.value}</span><span class="unit"> ${s.unit}</span></h5><p>${s.label}</p></div>
            `).join('');
        }

        // Анимируем каждое число
        specsArray.forEach((spec, i) => {
            const numEl = valuesContainer.querySelectorAll('.num')[i];
            const startVal = shouldAnimate ? (this.currentSpecs[i] || 0) : spec.value;

            if (shouldAnimate) {
                this.animateValue(numEl, startVal, spec.value, 600);
            } else {
                numEl.innerHTML = spec.value;
            }
            this.currentSpecs[i] = spec.value; // Сохраняем текущее значение
        });

        this.querySelector('.btn-more').onclick = () => location.href = currentSlide.getAttribute('link');
    }
}

customElements.define('arrows-slide', ArrowsSlide);
customElements.define('arrows-slider', ArrowsSlider);
