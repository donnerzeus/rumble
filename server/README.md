# Rumble oda sunucusu

Tek bir Cloudflare Worker iki iş yapar:

1. `donnerzeus.com/rumble/` altında oyunun derlenmiş dosyalarını sunar (repo içindeki `yayin` dalından).
2. Çok oyunculu odaları yönetir (Durable Object `Room`, WebSocket). Protokolün tamamı `worker.js` dosyasının başında yazıyor.

| Uç nokta | Ne yapar |
|---|---|
| `POST /rumble/api/oda` | Yeni 6 karakterlik oda kodu döner: `{ code }` |
| `GET /rumble/api/oda/KOD` | `{ code, players, phase }` (lobide mi, oyunda mı) |
| `wss://donnerzeus.com/rumble/ws/KOD` | Oda bağlantısı |

Sunucu oyun mantığı içermez; yalnızca aktarıcıdır. Oda, koltuklar (en fazla 4 oyuncu, fazlası izleyici), host seçimi (yapışkan; host düşerse en küçük çevrimiçi koltuk), 2 dakika içinde aynı `pid` ile dönen oyuncuya koltuğunu geri verme, saat eşitleme (`ping`/`pong`) ve host'a özel mesajlar (`lobby`, `start`, `state`, `end`, `kick`) burada. Oyun simülasyonu host'un cihazında koşar; diğerleri `input` gönderir, host `state` yayınlar.

## Yerel çalıştırma ve test

```sh
cd server
npm i -D wrangler ws
npx wrangler dev              # http://localhost:8787
node test.mjs                 # oda kur, iki oyuncu bağla, mesajları ve host devrini dene
```

## Yayınlama

```sh
npx wrangler login            # bir kez
npx wrangler deploy
node test.mjs https://donnerzeus.com/rumble
```

`wrangler deploy`, panelde elle kurulan `rumble` Worker'ının yerine geçer. Rota (`donnerzeus.com/rumble*`) ve `rumble.barisdelikaya2.workers.dev` aynen kalır. Kızıl Gece'nin `davet` Worker'ına ve diğer rotalara dokunmaz.
