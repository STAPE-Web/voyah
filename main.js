function sendTelegram(event) {
    if (event) event.preventDefault(); // Останавливаем перезагрузку страницы

    const token = "8185479661:AAHOAADZtEkKm7HUPu10Dx50dG18bi2vUco";
    const chatId = "-1003876176861";

    const loc = document.getElementById('loc').value;
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;

    // Проверка, что поля не пустые (чтобы не слать пустой спам)
    if (!loc || !name || !phone) {
        alert("Пожалуйста, заполните все поля");
        return;
    }

    const message = `🚗 <b>Заявка на тест-драйв</b>\n📍 Локация: ${loc}\n👤 Имя: ${name}\n📞 Тел: ${phone}`;

    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: 'html'
        })
    })
        .then(response => {
            if (response.ok) {
                alert('Успешно отправлено!');
                document.getElementById('tg-form').reset();
                window.location.href = "/"
            } else {
                alert('Ошибка API. Проверьте консоль.');
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            alert('Ошибка сети.');
        });
}