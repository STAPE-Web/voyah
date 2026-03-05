class AppFooter extends HTMLElement {
    connectedCallback() {
        this.render();
    }

    render() {
        this.innerHTML = `
            <footer class="Footer">
                <div class="MobileApp">
                    <div class="MobileApp_Info">
                        <h3>Загрузите приложение Voyah Auto, чтобы открыть для себя новый мир Voyah.</h3>
                        <p>Получите исчерпывающий обзор последних новостей от Voyah Automobile и ознакомьтесь с интересными мероприятиями для сообщества.</p>
                    </div>

                    <img class="MobileApp_Screen" src="/assets/images/footer/mobile.png" alt="" loading="lazy">

                    <div class="MobileApp_Additional">
                        <div class="MobileApp_AdditionalBox">
                            <img src="/assets/images/footer/qrcode.png" alt="" loading="lazy">
                            <div>
                                <h3>Скачать приложение</h3>
                                <p>Android 5.4.8, iOS 5.4.7, HarmonyOS 1.8.2</p>
                                <p>Политика конфиденциальности | Разрешения приложения</p>
                            </div>
                        </div>

                        <div class="MobileApp_AdditionalBox">
                            <img src="/assets/images/footer/logo.png" alt="" loading="lazy">
                            <div>
                                <h3>Мини-программа</h3>
                                <p>Официальная мини-программа WeChat</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="FooterContent">
                    <div class="FooterLinks">
                        <div>
                            <p>Бренд Voyah</p>
                            <ul>
                                <li>Бренд Voyah</li>
                            </ul>
                        </div>

                        <div>
                            <p>Модель</p>
                            <ul>
                                <li>Lantu Chasing Light L</li>
                                <li>Ланту Light</li>
                                <li>Ланту Thaishan</li>
                                <li>Voyah FREE+</li>
                                <li>Voyah FREE</li>
                                <li>Voyah Free 318</li>
                                <li>Ланту Чжиинь</li>
                                <li>Voyah DreamerL 26</li>
                                <li>Voyah Dreamer Champion Edition</li>
                                <li>Voyah Dreamer 25</li>
                                <li>Mountain Lantu Dreamer</li>
                                <li>Voyah Dreamer 24</li>
                                <li>Запишитесь на тест-драйв</li>
                            </ul>
                        </div>

                        <div>
                            <p>Торговый центр</p>
                            <ul>
                                <li>Торговый центр</li>
                            </ul>
                        </div>

                        <div>
                            <p>Воя Сервис</p>
                            <ul>
                                <li>Пользовательская служба</li>
                                <li>Ланту Энергетика</li>
                                <li>Центр размещения</li>
                                <li>Раскрытие информации о закупках</li>
                                <li>Раскрытие экологической информации</li>
                                <li>Скачать соответствующие документы</li>
                            </ul>
                        </div>

                        <div>
                            <p>О Ланту</p>
                            <ul>
                                <li>Корпоративная культура</li>
                                <li>Присоединяйтесь к нам</li>
                                <li>Привлечение партнеров</li>
                                <li>Отношения с инвесторами</li>
                            </ul>
                        </div>
                    </div>

                    <div class="FooterLegalInfo">
                        <div class="FooterContacts">
                            <p>Voyah Automobile Technology Co., Ltd.</p>
                            <p>Телефон: 400-888-8488</p>
                            <p>Почта: voyah-callcenter@voyah.com.cn</p>
                            <p>Почта: voyah-minqitousu@voyah.com.cn</p>
                        </div>

                        <div class="FooterLegal">
                            <p>Юридическое заявление</p>
                            <p>Политика использования файлов cookie</p>
                            <p>Политика конфиденциальности</p>
                            <p>Описание разрешений</p>
                        </div>

                        <div class="FooterCopyright">
                            <p>ICP: 2021016773-2</p>
                            <p>ИНН: 42010502001349</p>
                            <p>Copyright©2026 voyah.com.cn Все права защищены.</p>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('app-footer', AppFooter);
