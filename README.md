# local-utm-builder

Минимальный генератор UTM на JavaScript: без сторонних библиотек, без сетевых запросов из инструмента, без сбора введённых данных. Сохраняет обычные параметры и фрагмент URL, заменяет заданные UTM-метки, отклоняет ряд потенциальных партнёрских параметров и URL с учётными данными.

## Запуск

В каталоге проекта запустите `python3 -m http.server 8000`, затем откройте http://localhost:8000. Чтобы запустить тесты: `node --test tests.mjs`.

Пример: https://example.com/guide?lang=ru#top, source=newsletter, medium=email, campaign=december_guide.

UTM не устанавливают систему аналитики, не подтверждают продажи и не заменяют рекламную маркировку. Не вводите персональные данные.

## Онлайн-версия

[UTM-генератор на IT Practice](https://it-practice-vladiss.tw1.ru/utm-generator.html?utm_source=github&utm_medium=readme&utm_campaign=organics_pilot&utm_content=utm_builder) — бесплатный инструмент на сайте проекта, без регистрации.

## Лицензия

[MIT](LICENSE) — исходный код можно использовать и модифицировать на условиях лицензии.
