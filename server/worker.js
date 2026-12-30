// Rumble — donnerzeus.com/rumble
//  1) Oyunun derlenmiş dosyaları: github.com/donnerzeus/rumble reposunun "yayin" dalından sunulur.
//  2) Çok oyunculu oda sunucusu (Durable Object "Room", WebSocket):
//       POST /rumble/api/oda            → { code }            yeni oda kodu
//       GET  /rumble/api/oda/KOD        → { code, players, phase }  oda var mı / kaç kişi
//       WSS  /rumble/ws/KOD             → oda bağlantısı (protokol aşağıda)
//  Rota: donnerzeus.com/rumble*   (rumble.barisdelikaya2.workers.dev de aynı şekilde çalışır)
//
// PROTOKOL (tüm mesajlar JSON; her mesajda "t" alanı tipi verir; en fazla 16 KB)
//  İstemci → sunucu
//    {t:'hello', pid, name, avatar?}     bağlandıktan sonra ilk mesaj. pid: cihazda saklanan kalıcı kimlik
//                                         (aynı pid ile 2 dk içinde dönen oyuncu koltuğunu geri alır)
//    {t:'ping', c}                        saat eşitleme; sunucu {t:'pong', c, s:Date.now()} döner
//    {t:'lobby', ...}                     yalnızca host: lobi ayarları (seçili oyun, mod vb.), saklanır ve herkese gider
//    {t:'start', game, seed, ...}         yalnızca host: oyunu başlat; sunucu "at" (başlama zamanı, +3 sn) ekler
//    {t:'state', ...}                     yalnızca host: oyun durumu anlık görüntüsü; diğer herkese gider
//    {t:'end', ...}                       yalnızca host: tur sonucu; saklanır ve herkese gider
//    {t:'input', ...}                     oyuncu girdisi; host'a gider (sunucu "s" = koltuk ekler)
//    {t:'emote', ...}                     herkese gider (sunucu "s" ekler)
//    {t:'kick', seat}                     yalnızca host: oyuncuyu odadan çıkar
//  Sunucu → istemci
//    {t:'welcome', you, host, room, players, lobby, game, last, now}
//        you: senin koltuğun (0-3, izleyici ise -1); players: [{seat,name,avatar,online}]
//        game: süren oyun varsa son 'start' mesajı; last: son 'end' mesajı
//    {t:'players', host, players}         biri girdiğinde/çıktığında/host değiştiğinde
//    {t:'lobby'|'start'|'end'|'state'|'input'|'emote', s, ...}   aktarılan mesajlar
//    {t:'error', code, message}           ör. code:'full' (oda dolu, izleyici olarak bağlandın), 'not_host', 'too_big'
//  Kurallar: en fazla 4 oyuncu koltuğu (oyunlar 4 kişilik), fazlası izleyici. Host ilk gelen oyuncudur;
//  host düşerse en küçük koltuktaki çevrimiçi oyuncu host olur. Boş koltuklar oyunda bot olarak oynatılmalı.
//  Oda 3 saat hareketsiz kalırsa silinir.

const BASE = 'https://raw.githubusercontent.com/donnerzeus/rumble/yayin/';
const TYPES = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml',
  woff2: 'font/woff2', json: 'application/json', mp3: 'audio/mpeg', wav: 'audio/wav',
};
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE = /^[A-HJ-NP-Z2-9]{6}$/;
const SEATS = 4, MAX_SOCKETS = 16, MAX_BYTES = 16384, RECLAIM_MS = 120000, IDLE_MS = 3 * 3600 * 1000;
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' },
});
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => ALPHABET[b % 32]).join('');

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/rumble(?=\/|$)/, '') || '/';

    if (path === '/api/oda' && request.method === 'POST') return json({ code: newCode() });
    if (path === '/api/oda' && request.method === 'OPTIONS') return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, GET', 'access-control-allow-headers': 'content-type' } });
    let m = path.match(/^\/api\/oda\/([A-Za-z0-9]{6})$/);
    if (m) {
      const code = m[1].toUpperCase();
      if (!CODE.test(code)) return json({ error: 'bad_code' }, 400);
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(new Request('https://room/info?code=' + code));
    }
    m = path.match(/^\/ws\/([A-Za-z0-9]{6})$/);
    if (m) {
      const code = m[1].toUpperCase();
      if (!CODE.test(code)) return json({ error: 'bad_code' }, 400);
      if (request.headers.get('upgrade') !== 'websocket') return json({ error: 'expected_websocket' }, 426);
      const fwd = new Request('https://room/ws?code=' + code, request);
      return env.ROOMS.get(env.ROOMS.idFromName(code)).fetch(fwd);
    }

    // Statik dosyalar
    if (url.pathname === '/rumble') return Response.redirect(url.origin + '/rumble/' + url.search, 301);
    let file = path.replace(/^\//, '');
    if (!file || file.endsWith('/')) file += 'index.html';
    if (file.includes('..') || !/^[\w.\-\/]+$/.test(file)) return new Response('Bulunamadı', { status: 404 });
    const ext = file.split('.').pop().toLowerCase();
    const res = await fetch(BASE + file, { cf: { cacheTtl: ext === 'html' ? 60 : 86400, cacheEverything: true } });
    if (!res.ok) return new Response('Bulunamadı', { status: 404 });
    return new Response(res.body, { headers: {
      'content-type': TYPES[ext] || 'application/octet-stream',
      'cache-control': ext === 'html' ? 'public, max-age=60' : 'public, max-age=604800',
      'x-content-type-options': 'nosniff',
    } });
  },
};

export class Room {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  // ---- kalıcı oda durumu (hibernasyonda bellek silinebilir, bu yüzden depoda tutulur) ----
  async load() {
    if (this.room) return this.room;
    this.room = (await this.ctx.storage.get('room')) || { code: '', seats: [], host: -1, lobby: null, game: null, last: null };
    return this.room;
  }
  async save() { await this.ctx.storage.put('room', this.room); await this.ctx.storage.setAlarm(Date.now() + IDLE_MS); }

  sockets() { return this.ctx.getWebSockets(); }
  info(ws) { try { return ws.deserializeAttachment() || {}; } catch { return {}; } }
  onlineSeats() { const s = new Set(); for (const ws of this.sockets()) { if (this.gone?.has(ws)) continue; const a = this.info(ws); if (a.seat >= 0) s.add(a.seat); } return s; }
  // Host yapışkandır: host çevrimiçi olduğu sürece değişmez; düşerse en küçük çevrimiçi koltuk host olur.
  hostSeat() {
    const on = this.onlineSeats();
    if (this.room.host >= 0 && on.has(this.room.host) && this.room.seats[this.room.host]) return this.room.host;
    const seats = this.room.seats.map((p, i) => (p && on.has(i) ? i : -1)).filter((i) => i >= 0);
    this.room.host = seats.length ? Math.min(...seats) : -1;
    return this.room.host;
  }
  roster() {
    const on = this.onlineSeats();
    return this.room.seats.map((p, seat) => (p ? { seat, name: p.name, avatar: p.avatar ?? null, online: on.has(seat) } : null)).filter(Boolean);
  }
  send(ws, msg) { try { ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg)); } catch {} }
  broadcast(msg, except = null, onlySeat = null) {
    const data = JSON.stringify(msg);
    for (const ws of this.sockets()) {
      if (ws === except) continue;
      const a = this.info(ws);
      if (!a.hello || this.gone?.has(ws)) continue;
      if (onlySeat !== null && a.seat !== onlySeat) continue;
      this.send(ws, data);
    }
  }
  announce() { this.broadcast({ t: 'players', host: this.hostSeat(), players: this.roster() }); }

  async fetch(request) {
    const url = new URL(request.url);
    const room = await this.load();
    if (!room.code) { room.code = url.searchParams.get('code') || ''; await this.save(); }

    if (url.pathname === '/info') {
      return json({ code: room.code, players: this.roster().filter((p) => p.online).length, phase: room.game ? 'game' : 'lobby' });
    }
    if (this.sockets().length >= MAX_SOCKETS) return json({ error: 'room_busy' }, 503);
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ hello: false, seat: -1 });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    await this.load();
    if (typeof raw !== 'string' || raw.length > MAX_BYTES) return this.send(ws, { t: 'error', code: 'too_big', message: 'Mesaj çok büyük.' });
    let msg; try { msg = JSON.parse(raw); } catch { return; }
    if (!msg || typeof msg.t !== 'string') return;
    const a = this.info(ws);

    if (msg.t === 'ping') return this.send(ws, { t: 'pong', c: msg.c, s: Date.now() });

    if (msg.t === 'hello') {
      if (a.hello) return;
      const pid = String(msg.pid || crypto.randomUUID()).slice(0, 64);
      const name = String(msg.name || 'Oyuncu').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 20) || 'Oyuncu';
      const avatar = msg.avatar == null ? null : String(msg.avatar).slice(0, 32);
      const seats = this.room.seats;
      const on = this.onlineSeats();
      // Aynı pid'li eski bağlantıları kapat (aynı kişi yeniden bağlandı)
      for (const other of this.sockets()) if (other !== ws && this.info(other).pid === pid) { try { other.close(4000, 'replaced'); } catch {} }
      let seat = seats.findIndex((p) => p && p.pid === pid);
      if (seat < 0) {
        seat = -1;
        for (let i = 0; i < SEATS; i++) {
          const p = seats[i];
          if (!p || (!on.has(i) && Date.now() - (p.left || 0) > RECLAIM_MS)) { seat = i; break; }
        }
      }
      if (seat >= 0) seats[seat] = { pid, name, avatar, left: 0 };
      ws.serializeAttachment({ hello: true, seat, pid });
      await this.save();
      this.send(ws, { t: 'welcome', you: seat, host: this.hostSeat(), room: this.room.code, players: this.roster(), lobby: this.room.lobby, game: this.room.game, last: this.room.last, now: Date.now() });
      if (seat < 0) this.send(ws, { t: 'error', code: 'full', message: 'Oda dolu, izleyici olarak bağlandın.' });
      this.announce();
      await this.save();
      return;
    }
    if (!a.hello) return;

    const isHost = a.seat >= 0 && a.seat === this.hostSeat();
    const hostOnly = (fn) => (isHost ? fn() : this.send(ws, { t: 'error', code: 'not_host', message: 'Bunu yalnızca oda sahibi yapabilir.' }));

    switch (msg.t) {
      case 'lobby': return hostOnly(async () => { this.room.lobby = { ...msg, s: a.seat }; await this.save(); this.broadcast(this.room.lobby, ws); });
      case 'start': return hostOnly(async () => {
        const at = Date.now() + 3000;
        this.room.game = { ...msg, s: a.seat, at, players: this.roster() };
        this.room.last = null; await this.save();
        this.broadcast(this.room.game);
      });
      case 'end': return hostOnly(async () => { this.room.last = { ...msg, s: a.seat }; this.room.game = null; await this.save(); this.broadcast(this.room.last, ws); });
      case 'state': return hostOnly(() => this.broadcast({ ...msg, s: a.seat }, ws));
      case 'kick': return hostOnly(async () => {
        const seat = Number(msg.seat);
        if (!(seat >= 0 && seat < SEATS) || seat === a.seat) return;
        for (const other of this.sockets()) if (this.info(other).seat === seat) { try { other.close(4001, 'kicked'); } catch {} }
        this.room.seats[seat] = null; this.announce(); await this.save();
      });
      case 'input': {
        if (a.seat < 0) return;
        const host = this.hostSeat();
        if (host === a.seat) return;
        return this.broadcast({ ...msg, s: a.seat }, ws, host);
      }
      case 'emote': return this.broadcast({ ...msg, s: a.seat }, ws);
      default: return;
    }
  }

  async webSocketClose(ws) { await this.left(ws); }
  async webSocketError(ws) { await this.left(ws); }
  async left(ws) {
    await this.load();
    const a = this.info(ws);
    if (a.seat >= 0 && this.room.seats[a.seat] && this.room.seats[a.seat].pid === a.pid) {
      const stillHere = this.sockets().some((o) => o !== ws && this.info(o).pid === a.pid && this.info(o).hello);
      if (!stillHere) { this.room.seats[a.seat].left = Date.now(); await this.save(); }
    }
    this.gone = new Set([ws]);
    try { ws.close(1000, 'bye'); } catch {}
    this.announce();
    this.gone = null;
    await this.save();
  }

  async alarm() {
    if (this.sockets().length) { await this.ctx.storage.setAlarm(Date.now() + IDLE_MS); return; }
    await this.ctx.storage.deleteAll();
    this.room = null;
  }
}
