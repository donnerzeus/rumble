import WebSocket from 'ws'
const B = process.argv[2] || 'http://localhost:8787/rumble'
const { code } = await (await fetch(B + '/api/oda', { method: 'POST' })).json()
console.log('code', code)
const log = []
function client(name, pid) {
  return new Promise((res) => {
    const ws = new WebSocket(`${B.replace(/^http/, 'ws')}/ws/${code}`)
    const c = { ws, name, msgs: [] }
    ws.on('message', (d) => { const m = JSON.parse(d); c.msgs.push(m); })
    ws.on('open', () => { ws.send(JSON.stringify({ t: 'hello', pid, name })); setTimeout(() => res(c), 300) })
  })
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const a = await client('Barış', 'p1'), b = await client('Erva', 'p2')
console.log('A welcome', a.msgs.find((m) => m.t === 'welcome')?.you, 'B', b.msgs.find((m) => m.t === 'welcome')?.you)
a.ws.send(JSON.stringify({ t: 'start', game: 'duba', seed: 42 }))
await sleep(200)
b.ws.send(JSON.stringify({ t: 'input', x: 1, y: 2, down: true }))
b.ws.send(JSON.stringify({ t: 'start', game: 'x' }))
await sleep(200)
a.ws.send(JSON.stringify({ t: 'state', f: 1, pos: [1, 2] }))
a.ws.send(JSON.stringify({ t: 'ping', c: 5 }))
await sleep(300)
console.log('B got start', JSON.stringify(b.msgs.find((m) => m.t === 'start')))
console.log('A got input', JSON.stringify(a.msgs.find((m) => m.t === 'input')))
console.log('B got state', JSON.stringify(b.msgs.find((m) => m.t === 'state')))
console.log('B error', JSON.stringify(b.msgs.find((m) => m.t === 'error')))
console.log('A pong', JSON.stringify(a.msgs.find((m) => m.t === 'pong')))
// host leaves → B becomes host
a.ws.close(); await sleep(500)
console.log('B players after A left', JSON.stringify(b.msgs.filter((m) => m.t === 'players').pop()))
// A reconnects with same pid → seat 0 back
const a2 = await client('Barış', 'p1'); await sleep(200)
console.log('A2 welcome', JSON.stringify(a2.msgs.find((m) => m.t === 'welcome')))
console.log('info', await (await fetch(B + '/api/oda/' + code)).json())
// 5 players → 5th spectator
const c = await client('C', 'p3'), d = await client('D', 'p4'), e = await client('E', 'p5')
console.log('E', e.msgs.find((m) => m.t === 'welcome')?.you, JSON.stringify(e.msgs.find((m) => m.t === 'error')))
process.exit(0)
