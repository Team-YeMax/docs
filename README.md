<div align="center">

<a href="https://github.com/Team-YeMax"><img src=".github/yemax.svg" width="128" height="128" alt="Логотип YeMax"></a>

# YeMax Docs

**Руководства по созданию плагинов и наборов иконок для YeMax Android**

[![Плагины](https://img.shields.io/badge/QuickJS-API_1-6C48DE?style=for-the-badge&logo=javascript&logoColor=white)](plugins/README.md)
[![Иконки](https://img.shields.io/badge/YeIcons-1-167D68?style=for-the-badge)](icons/README.md)
[![Iconify](https://img.shields.io/badge/Iconify-JSON-4285F4?style=for-the-badge&logo=iconify&logoColor=white)](icons/README.md#iconify-json)

**[Скачать YeMax Android](https://github.com/Team-YeMax/android/releases/latest)** · [YeMax Web](https://github.com/Team-YeMax/web) · [YeMax Desktop](https://github.com/Team-YeMax/desktop)

[Telegram-канал](https://t.me/YeMaxMod) · [Поддержка](https://t.me/YeMaxSupportBot) · [Помочь проекту](https://pay.cloudtips.ru/p/26052c7e)

</div>

---

## С чего начать

| Хочу | Руководство | Что понадобится |
| --- | --- | --- |
| Добавить команду в чат | [Первый плагин](plugins/README.md#первый-плагин) | Сборка с `plugins` в имени файла |
| Узнать, к чему есть доступ | [Разрешения и ограничения](plugins/README.md#разрешения) | Манифест плагина |
| Заменить иконки интерфейса | [Создание набора](icons/README.md#создание-yeicons) | Любая сборка YeMax Android |
| Подключить коллекцию Iconify | [Импорт JSON](icons/README.md#iconify-json) | Файл коллекции |

Примеры проверены на YeMax 3.1.0 для MAX 26.46.1. В других версиях MAX названия ресурсов могут отличаться.

## Готовые примеры

| Проект | Что можно проверить | Скачать | Исходники |
| --- | --- | --- | --- |
| LibraryKit | Вычисления, даты и поиск без интернета | [Плагин](plugins/examples/LibraryKit.yeaddon) | [Код](plugins/examples/LibraryKit/) |
| QuickKit | Счётчик, настройки и поиск в Википедии | [Плагин](plugins/examples/QuickKit.yeaddon) | [Код](plugins/examples/QuickKit/) |
| Diamond | Угловатые значки и выбор по имени файла | [Набор](icons/examples/Diamond.yeicons) · [JSON](icons/examples/Diamond.json) | [SVG](icons/examples/Diamond/) |
| Orbit | Скруглённые значки и явная привязка ресурсов | [Набор](icons/examples/Orbit.yeicons) · [JSON](icons/examples/Orbit.json) | [SVG](icons/examples/Orbit/) |

На GitHub откройте нужный файл и нажмите **Download raw file**. Сохраните исходное расширение. Для каждого набора иконок достаточно скачать один из двух форматов.

> Для первого запуска используйте **Йеменю → Плагины → Проверить команды**. В чате нажатие на подсказку сразу запускает команду и отправляет текстовый результат.
