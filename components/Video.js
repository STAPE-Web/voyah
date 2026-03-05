class AppVideo extends HTMLElement {
    connectedCallback() {
        // Даем браузеру время проинициализироваться
        setTimeout(() => {
            if (!this.querySelector('.AppVideo')) {
                this.render();
                this.initObserver();
            }
        }, 50);
    }

    render() {
        const src = this.getAttribute('src') || '';
        const poster = this.getAttribute('poster') || '';

        this.innerHTML = `
            <div class="AppVideo">
                <video 
                    src="${src}" 
                    poster="${poster}"
                    muted 
                    loop 
                    playsinline 
                    preload="none"
                ></video>
                <div class="PlayButton">
                    <span>Воспроизвести</span>
                    <app-icon name="play" size="32"></app-icon>
                </div>
            </div>
        `;

        this.video = this.querySelector('video');
        this.btn = this.querySelector('.PlayButton');

        if (this.btn) {
            this.btn.onclick = (e) => {
                e.stopPropagation();
                this.openFullscreen();
            };
        }
    }

    initObserver() {
        if (!this.video) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // 1. Включаем загрузку
                    this.video.preload = 'auto';

                    // 2. Сбрасываем время в начало (0 сек)
                    this.video.currentTime = 0;

                    // 3. Запускаем воспроизведение
                    this.video.play().catch(() => { });

                    console.log('Video started from the beginning');
                } else {
                    // 4. Как только ушли с блока (на футер или выше) — стоп
                    this.video.pause();

                    // Опционально: сбрасываем в 0 сразу при выходе, 
                    // чтобы при следующем появлении не было "вспышки" старого кадра
                    this.video.currentTime = 0;
                }
            });
        }, {
            threshold: 0.1 // Сработает, когда хотя бы 10% видео покажется в экране
        });

        observer.observe(this);

        // Стоп при сворачивании браузера
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                this.video.pause();
            }
        });
    }


    async openFullscreen() {
        const v = this.video;
        try {
            // Включаем звук и контролы ПЕРЕД фуллскрином для iOS
            v.muted = false;
            v.controls = true;

            if (v.requestFullscreen) {
                await v.requestFullscreen();
            } else if (v.webkitEnterFullscreen) {
                await v.webkitEnterFullscreen();
            }

            v.play();

            const exitHandler = () => {
                if (!document.fullscreenElement && !document.webkitIsFullScreen) {
                    v.muted = true;
                    v.controls = false;
                    v.play();
                    document.removeEventListener('fullscreenchange', exitHandler);
                    document.removeEventListener('webkitfullscreenchange', exitHandler);
                }
            };

            document.addEventListener('fullscreenchange', exitHandler);
            document.addEventListener('webkitfullscreenchange', exitHandler);
        } catch (err) {
            console.error("Fullscreen error:", err);
        }
    }
}

// Регистрация с проверкой, чтобы не было ошибки повторного определения
if (!customElements.get('app-video')) {
    customElements.define('app-video', AppVideo);
}
