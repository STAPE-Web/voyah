class AppNavButtons extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initScrollLogic();
    }

    render() {
        this.innerHTML = `
            <div class="NavButtons">
                <button onclick="location.href='/test-drive/'">
                    <app-icon name="car"></app-icon>
                    <p>Запишитесь на тест-драйв</p>
                </button>

                <button onclick="location.href='tel:4008888488'">
                    <app-icon name="phone"></app-icon>
                    <p>400-888-8488</p>
                </button>

                <button>
                    <app-icon name="brand"></app-icon>
                    <p>Мини-программа</p>
                </button>

                <button>
                    <app-icon name="wechat"></app-icon>
                    <p>Официальный аккаунт WeChat</p>
                </button>

                <button>
                    <app-icon name="weibo"></app-icon>
                    <p>Официальный Weibo</p>
                </button>

                <button class="BtnScrollTop" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
                    <app-icon name="chevron-top"></app-icon>
                    <p>Вернуться наверх</p>
                </button>
            </div>
        `;
    }

    initScrollLogic() {
        const btnTop = this.querySelector('.BtnScrollTop');
        if (!btnTop) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > window.innerHeight) {
                btnTop.classList.add('visible');
            } else {
                btnTop.classList.remove('visible');
            }
        });
    }
}

customElements.define('app-nav-buttons', AppNavButtons);