import { createElement, X, type IconNode } from 'lucide'

export const app = document.querySelector<HTMLElement>('#app')!
export const get = <T extends HTMLElement = HTMLElement>(q: string) => app.querySelector<T>(q)!
export const icon = (i: IconNode, size = 24) =>
  createElement(i, { width: size, height: size, 'stroke-width': 2.8 }).outerHTML
export const button = (id: string, text: string, i: IconNode, style = '') =>
  '<button data-do="' + id + '" class="btn ' + style + '">' + icon(i) + '<span>' + text + '</span></button>'
export const round = (id: string, label: string, i: IconNode) =>
  '<button class="round" data-do="' + id + '" aria-label="' + label + '">' + icon(i) + '</button>'
/** Names come from other people's phones. Never put one in markup without this. */
export const safe = (text: string) =>
  text.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')

export function modal(html: string, back: string) {
  if (app.querySelector('.overlay')) return
  for (const el of app.children) (el as HTMLElement).inert = true
  const section = document.createElement('div')
  section.className = 'overlay'
  section.innerHTML =
    '<section class="panel">' + (back ? round(back, 'Kapat', X) : '') + html + '</section>'
  app.append(section)
  section.querySelector('button')?.focus()
}
export function closeModal() {
  app.querySelector('.overlay')?.remove()
  for (const el of app.children) (el as HTMLElement).inert = false
}

const strip = document.createElement('div')
strip.className = 'notice'
strip.setAttribute('role', 'status')
document.body.append(strip)
let hide = 0
/** A short line above every screen. Stays until cleared when `seconds` is 0. */
export function notice(text: string, seconds = 0) {
  clearTimeout(hide)
  if (strip.textContent !== text) strip.textContent = text
  if (text && seconds) hide = window.setTimeout(notice, seconds * 1000, '')
}
