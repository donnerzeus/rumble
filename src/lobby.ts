import { renderSVG } from 'uqr'
import { ChevronLeft, Grid2x2, LogIn, Play, Share2, Trophy, X } from 'lucide'
import { button, icon, round, safe } from './ui.ts'
import type { Player } from './net.ts'

export const botNames = ['Kedi', 'Martı', 'Kurbağa', 'Tavşan']
export const seatNames = (players: Player[]) =>
  botNames.map((bot, seat) => players.find((p) => p.seat === seat)?.name ?? bot)

const nameField = (name: string) =>
  `<label class="field"><span>Adın</span><input id="name" maxlength="12" autocomplete="nickname" autocapitalize="words" enterkeyhint="done" placeholder="Adını yaz" value="${safe(name)}"></label>`

export const friendsPage = (name: string) =>
  `<section class="panel friends">${round('home', 'Ana menü', ChevronLeft)}<h2>Arkadaşlarla Oyna</h2>
 <p>En fazla 4 kişi. Boş koltukları botlar oynar.</p>${nameField(name)}
 ${button('create', 'Oda Kur', Play, 'main')}
 <div class="or">ya da odaya katıl</div>
 <form class="join"><input id="code" aria-label="Oda kodu" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="KOD">${button('join', 'Katıl', LogIn)}</form>
 <p class="problem" role="alert"></p></section>`

export const invitePage = (name: string, code: string) =>
  `<section class="panel friends">${round('home', 'Ana menü', ChevronLeft)}<div class="eyebrow">Oda ${safe(code)}</div><h2>Davet edildin!</h2>
 <p>Arkadaşların seni bekliyor.</p>${nameField(name)}
 ${button('accept', 'Odaya Katıl', LogIn, 'main')}<p class="problem" role="alert"></p></section>`

export const inviteLink = (code: string) => location.origin + location.pathname + '?oda=' + code

export function lobbyPage(room: { code: string; you: number; host: number; players: Player[] }, cupLength: number) {
  const hosting = room.you === room.host
  const seats = botNames.map((bot, seat) => {
    const p = room.players.find((q) => q.seat === seat)
    const tag = !p
      ? 'Bot'
      : seat === room.host
        ? 'Oda sahibi'
        : !p.online
          ? 'Bağlantısı koptu'
          : seat === room.you
            ? 'Sen'
            : 'Hazır'
    return `<li class="seat ${p ? '' : 'empty'} ${seat === room.you ? 'me' : ''}"><canvas data-face="${seat}" width="90" height="90"></canvas><b>${safe(p?.name ?? bot)}</b><span>${tag}</span>${
      hosting && p && seat !== room.you
        ? `<button class="kick" data-do="kick${seat}" aria-label="${safe(p.name)} adlı oyuncuyu çıkar">${icon(X, 18)}</button>`
        : ''
    }</li>`
  })
  return `<section class="panel lobby">${round('leave', 'Odadan çık', X)}<h2>Oda <span class="room-code">${safe(room.code)}</span></h2>
 <div class="code">${renderSVG(inviteLink(room.code), { border: 2, ecc: 'M' })}</div>
 ${button('share', 'Davet Linkini Paylaş', Share2)}
 <ul class="seats">${seats.join('')}</ul>
 ${
   hosting
     ? `<div class="level" role="group" aria-label="Kupa uzunluğu">${[6, 12, 24].map((n) => `<button data-do="length${n}" aria-pressed="${n === cupLength}">${n} oyun</button>`).join('')}</div>` +
       button('cup', 'Kupayı Başlat', Trophy, 'main') + button('pick', 'Oyun Seç', Grid2x2)
     : '<p class="waiting">Oda sahibi oyunu seçiyor…</p>'
 }</section>`
}
