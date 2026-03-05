class AppHeader extends HTMLElement {
    connectedCallback() {
        this.render();
        this.initScroll();
    }

    initScroll() {
        const header = this.querySelector('.Header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    getDropdownContent(name) {
        const models = [
            {
                name: "Легковой", array: [
                    { name: "Passion-L", image: "/assets/images/header/car/passion-l.png", link: "/models/passion-L/" },
                ]
            },
            {
                name: "Внедорожник", array: [
                    { name: "Titan", image: "/assets/images/header/suv/titan.png", link: "/models/titan/" },
                    { name: "Free+", image: "/assets/images/header/suv/free+.png", link: "/models/free+/" },
                    { name: "Free", image: "/assets/images/header/suv/free.png", link: "/models/free/" },
                    { name: "New Courage", image: "/assets/images/header/suv/newCourage.png", link: "/models/newCourage/" },
                ]
            },
            {
                name: "МПК", array: [
                    { name: "New Dreamer 26", image: "/assets/images/header/mrv/newDreamer26.png", link: "/models/newDreamer26/" },
                ]
            }
        ];

        switch (name) {
            case 'Модель':
                return `
                <div class="ModelsGrid">
                    ${models.map(category => `
                        <div class="CategoryGroup">
                            <h5 class="CategoryTitle">${category.name}</h5>
                            <div class="ItemsRow">
                                ${category.array.map(car => `
                                    <div class="ModelItem" onclick="location.href = '${car.link}'">
                                        <div class="ImageWrapper">
                                            <img src="${car.image}" alt="${car.name}">
                                        </div>
                                        <p>${car.name}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            case 'Voyah Сервис':
                return `<div class="Service">
                            <div class="ServiceBox">
                                <h5 class="CategoryTitle">Сервисы</h5>
                                
                                <div class="ServiceList">
                                    <div class="ServiceItem">
                                        <img src="/assets/images/header/services/1.png" alt="">
                                        <p>Пользовательский</p>
                                    </div>

                                    <div class="ServiceItem">
                                        <img src="/assets/images/header/services/2.png" alt="">
                                        <p>Ланту Энергетика</p>
                                    </div>

                                    <div class="ServiceItem">
                                        <img src="/assets/images/header/services/3.png" alt="">
                                        <p>Центр размещения</p>
                                    </div>
                                </div>
                            </div>

                            <div class="ServiceBox">
                                <h5 class="CategoryTitle">Дополнительная информация</h5>
                                <div class="SubServiceList">
                                    <a href="/">Раскрытие информации о закупках</a>
                                    <a href="/">Раскрытие экологической информации</a>
                                    <a href="/">Скачать соответствующие документы</a>
                                </div>
                            </div>
                        </div>`;
            case 'О нас':
                return `<div class="Service">
                            <div class="ServiceBox">
                                <h5 class="CategoryTitle">Полезное</h5>
                                
                                <div class="ServiceList">
                                    <div class="ServiceItem">
                                        <img src="/assets/images/header/services/4.png" alt="">
                                        <p class="Dark">Корпоротивная культура</p>
                                    </div>
                                </div>
                            </div>

                            <div class="ServiceBox">
                                <h5 class="CategoryTitle">Сотрудничать</h5>
                                <div class="SubServiceList">
                                    <a href="/">Присоединяйтесь к нам</a>
                                    <a href="/">Привлечение партнеров</a>
                                    <a href="/">Отношения с инвесторами</a>
                                </div>
                            </div>
                        </div>`;
            default:
                return `<div>Контент для ${name}</div>`;
        }
    }

    render() {
        const menuItems = [
            { name: 'Бренд Voyah', onclick: "location.href='/brand'" },
            { name: 'Модель', onclick: "console.log('models')", hasDropdown: true, isInverted: true },
            { name: 'Магазин', onclick: "location.href='/shop'" },
            { name: 'Voyah Сервис', onclick: "console.log('service')", hasDropdown: true, isInverted: true },
            { name: 'О нас', onclick: "console.log('about')", hasDropdown: true, isInverted: true }
        ];

        this.innerHTML = `
            <header class="Header">
                <div class="Nav">
                    <img src="/assets/logo.png" class="Logo" alt="Voyah Logo">
                    <ul>
                        ${menuItems.map(item => `
                            <li onclick="${item.onclick}" class="${item.hasDropdown ? 'has-dropdown' : ''}">
                                ${item.name}
                                <img src="/assets/elements/nav_brand.png" 
                                     class="BrandIcon ${item.isInverted ? 'inverted' : ''}" 
                                     alt="">
                                
                                ${item.hasDropdown ? `
                                    <div class="DropdownMenu">
                                        <div class="DropdownContent">
                                            ${this.getDropdownContent(item.name)}
                                        </div>
                                    </div>
                                ` : ''}
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div class="Buttons">
                    <app-button type="transparent" onclick="location.href = '/login'">
                        <app-icon name="user" size="20"></app-icon>
                        Авторизоваться
                    </app-button>

                    <app-button 
                        type="outline"
                        onclick="location.href = '/book/'"
                    >Запишитесь на тест-драйв</app-button>
                </div>
            </header>
        `;
    }
}

customElements.define('app-header', AppHeader);
