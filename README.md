# Pulse — Official Landing Page

Официальный сайт музыкального плеера **Pulse** для Windows и Android.

- **Без входа и подписок:** открываешь сайт и сразу скачиваешь плеер.
- **Файлы не хранятся в GitHub:** установщик Windows (`Pulse-Setup.exe`), портативная сборка (`Pulse.exe`) и Android APK (`Pulse-Android.apk`) раздаются напрямую с **Cloudflare Edge CDN** (`https://pulse-updates.t1nkq.workers.dev`).
- **Локализация:** мгновенное переключение RU / UA / EN.
- **Интерактивное превью:** живой плеер, кастомизация игрового оверлея, 6 виджетов Android и комнаты прослушивания прямо на странице.

## Локальный просмотр

Просто открой `index.html` в браузере или запусти любой статический сервер.

## Деплой на Cloudflare Pages

```bash
npx wrangler pages deploy . --project-name trypulse
```
