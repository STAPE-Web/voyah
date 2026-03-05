class AppSlide extends HTMLElement {
    static get observedAttributes() {
        return ['title', 'description', 'img', 'video', 'link'];
    }

    connectedCallback() {
        if (!this.querySelector('.SlideContent')) this.render();
    }

    render() {
        const title = this.getAttribute('title') || '';
        const description = this.getAttribute('description') || '';
        const img = this.getAttribute('img') || '';
        const video = this.getAttribute('video') || '';
        const link = this.getAttribute('link') || '#';

        this.innerHTML = `
            <img src="${img}" class="Placeholder" alt="">
            ${video ? `<video src="${video}" muted loop playsinline preload="none"></video>` : ''}
            <div class="SlideContent">
                <h1>${title}</h1>
                <p>${description}</p>
                <div class="SlideActions">
                    <app-button type="outline" onclick="location.href='${link}'">Узнать больше</app-button>
                    <app-button type="default" onclick="location.href='/order/'">Заказать сейчас</app-button>
                </div>
            </div>
        `;

        const v = this.querySelector('video');
        if (v) {
            v.oncanplay = () => v.classList.add('ready');
        }
    }
}

class AppSlider extends HTMLElement {
    connectedCallback() {
        this.currentIndex = 1;
        this.startX = 0;
        this.diffX = 0;
        this.isDragging = false;
        this.autoplayTimer = null;
        this.isInView = false; // Флаг видимости

        setTimeout(() => {
            this.init();
            this.initVisibilityObserver(); // Инициализируем слежку за скроллом
        }, 150);
    }

    initVisibilityObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                this.isInView = entry.isIntersecting;

                if (this.isInView) {
                    this.startAutoplay();
                    this.manageVideos(true);
                } else {
                    this.stopAutoplay();
                    this.manageVideos(false);
                }
            });
        }, { threshold: 0.2 }); // Считаем видимым, если открыто 20% слайдера

        observer.observe(this);

        // Пауза при сворачивании вкладки браузера
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stopAutoplay();
                this.manageVideos(false);
            } else if (this.isInView) {
                this.startAutoplay();
                this.manageVideos(true);
            }
        });
    }

    manageVideos(play) {
        const allVideos = this.querySelectorAll('video');
        allVideos.forEach(v => {
            if (play) {
                // Запускаем видео только в АКТИВНОМ слайде
                const isParentActive = v.closest('section-slide').classList.contains('active');
                if (isParentActive) v.play().catch(() => { });
            } else {
                v.pause();
            }
        });
    }

    startAutoplay() {
        this.stopAutoplay(); // Очистка старого таймера
        if (!this.isInView) return;

        this.autoplayTimer = setInterval(() => {
            this.currentIndex++;
            this.goTo(this.currentIndex);
        }, 15000);
    }

    stopAutoplay() {
        clearInterval(this.autoplayTimer);
    }

    resetAutoplay() {
        this.stopAutoplay();
        this.startAutoplay();
    }

    // ... (init, initEvents, start, move, end — без изменений)

    init() {
        const originalSlides = Array.from(this.querySelectorAll('section-slide'));
        if (originalSlides.length === 0) return;

        const track = document.createElement('div');
        track.className = 'SliderTrack';

        const firstClone = originalSlides[0].cloneNode(true);
        const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

        track.appendChild(lastClone);
        originalSlides.forEach(s => track.appendChild(s));
        track.appendChild(firstClone);

        this.innerHTML = '';
        this.appendChild(track);
        this.track = track;
        this.slides = Array.from(this.querySelectorAll('section-slide'));

        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'Dots';
        this.dots = originalSlides.map((_, i) => {
            const dot = document.createElement('div');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.onclick = (e) => {
                e.stopPropagation();
                this.resetAutoplay();
                this.goTo(i + 1);
            };
            dotsContainer.appendChild(dot);
            return dot;
        });
        this.appendChild(dotsContainer);

        this.initEvents();
        this.updatePosition(false);
        this.updateStates();
    }

    initEvents() {
        const getX = e => e.touches ? e.touches[0].clientX : e.clientX;
        this.addEventListener('mousedown', e => this.start(getX(e)));
        this.addEventListener('touchstart', e => this.start(getX(e)), { passive: true });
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
        this.stopAutoplay();
    }

    move(x) {
        if (!this.isDragging) return;
        this.diffX = x - this.startX;
        this.setTransform((this.currentIndex * -this.offsetWidth) + this.diffX);
    }

    end() {
        if (!this.isDragging) return;
        this.isDragging = false;
        const threshold = 100;
        if (this.diffX < -threshold) this.currentIndex++;
        else if (this.diffX > threshold) this.currentIndex--;
        this.goTo(this.currentIndex);
        this.startAutoplay();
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
        this.updateStates();
    }

    goTo(index) {
        this.currentIndex = index;
        this.updatePosition(true);
        this.updateStates();
    }

    updatePosition(animate) {
        this.track.style.transition = animate ? 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)' : 'none';
        this.setTransform(this.currentIndex * -this.offsetWidth);
    }

    setTransform(val) {
        this.track.style.transform = `translateX(${val}px)`;
    }

    updateStates() {
        let dotIdx = this.currentIndex - 1;
        if (dotIdx < 0) dotIdx = this.dots.length - 1;
        if (dotIdx >= this.dots.length) dotIdx = 0;

        this.dots.forEach((d, i) => d.classList.toggle('active', i === dotIdx));
        this.slides.forEach((s, i) => {
            const isActive = i === this.currentIndex;
            s.classList.toggle('active', isActive);

            // Умный запуск видео только в активном слайде
            const v = s.querySelector('video');
            if (v) {
                if (isActive && this.isInView) {
                    v.currentTime = 0; // Начинаем сначала
                    v.play().catch(() => { });
                } else {
                    v.pause();
                }
            }
        });
    }
}

customElements.define('section-slide', AppSlide);
customElements.define('section-slider', AppSlider);
