import { shuffle, type Factory } from './engine.ts'
import { duba } from './games/duba.ts'
import { tea } from './games/tea.ts'
import { football } from './games/ball.ts'
import { race } from './games/race.ts'
import { pazar } from './games/pazar.ts'
import { roof } from './games/roof.ts'
import { kofte } from './games/kofte.ts'
import { bitpazari } from './games/bitpazari.ts'
import { fenerci } from './games/fenerci.ts'
import { sicaktas } from './games/sicaktas.ts'
import { peynirde } from './games/peynirde.ts'
import { tebesir } from './games/tebesir.ts'
import { iskele } from './games/iskele.ts'
import { misket } from './games/misket.ts'
import { hortum } from './games/hortum.ts'
import { dondurma } from './games/dondurma.ts'
import { halat } from './games/halat.ts'
import { trambolin } from './games/trambolin.ts'
import { kopru } from './games/kopru.ts'
import { caydanlik } from './games/caydanlik.ts'
import { sandal } from './games/sandal.ts'
import { karpuz } from './games/karpuz.ts'
import { firildak } from './games/firildak.ts'
import { boss } from './games/boss.ts'

export type Game = {
  id: string
  name: string
  category: string
  three?: boolean
  /** Friends share one match, simulated by the host. Other games run side by side with the same seed. */
  live?: boolean
  instruction: string
  tip: string
  create: Factory
}
export const games: Game[] = [
  {
    id: 'duba',
    live: true,
    three: true,
    name: 'Duba Kavgası',
    category: 'Hayatta kalma',
    instruction: 'Yön vermek için sürükle. Parmağını bırakınca omuz atarsın.',
    tip: 'Dubada her saniye 1 puan. Rakibini suya atarsan +3!',
    create: duba,
  },
  {
    id: 'pazar',
    three: true,
    name: 'Gece Pazarı',
    category: 'Hafıza',
    instruction: 'Tezgâhı ezberle. Işıklar sönünce üstteki ürünleri soldan sağa bul.',
    tip: 'Tezgâh dönerse sarı yıldızı takip et. Yanlış seçim 1 puan götürür.',
    create: pazar,
  },
  {
    id: 'roof',
    three: true,
    name: 'Kiremit Rallisi',
    category: 'Yarış',
    instruction: 'Basılı tut, beyaz nokta sıradaki çatıya gelince bırak.',
    tip: 'Ortaya inersen +1 puan. İki kişi aynı tenteye inerse tente yırtılır!',
    create: roof,
  },
  {
    id: 'tea',
    three: true,
    name: 'Çaylar!',
    category: 'Denge',
    instruction: 'Sarı noktayı yeşil alanda tutmak için parmağını sağa sola kaydır.',
    tip: 'İlk durakta inip puanının yarısını alabilir ya da son viraja girebilirsin.',
    create: tea,
  },
  {
    id: 'ball',
    three: true,
    name: 'Mahalle Maçı',
    category: 'Spor',
    instruction: 'Alt yarıdan yukarı kaydırarak iki şut çek. Sonra parmağınla kaleciyi yönet.',
    tip: 'Kavis çizerek falso ver. Son iki şutta topu son ana kadar takip et.',
    create: football,
  },
  {
    id: 'race',
    three: true,
    name: 'Fren Kimde?',
    category: '2’ye 2',
    instruction: 'Sarı dolmuşu sürükleyerek yönet. İkinci durak yolunda gaz ve fren sana geçer.',
    tip: 'Kasislerde 52 km/sa altına in. Son durakta direksiyon yine sende!',
    create: race,
  },
  {
    id: 'kofte',
    three: true,
    name: 'Köfte Ritmi',
    category: 'Ritim',
    instruction: 'İşaret hedefe gelince dokun! Mavi ×2 işaretinde çift dokunup tabağa kaydır.',
    tip: 'Son dört vuruşta usta susar. Ritmi kaçırırsan kedi köfteyi kapar!',
    create: kofte,
  },
  {
    id: 'bitpazari',
    three: true,
    name: 'Bit Pazarı',
    category: 'Şans',
    instruction: 'Sandıklardan birini seçip yıldızları topla. İstersen Cebe At ya da ikiye katla!',
    tip: 'Yaylı boks eldiveni çıkarsa o turdaki tüm puanların uçar!',
    create: bitpazari,
  },
  {
    id: 'fenerci',
    three: true,
    name: 'Fenerci',
    category: '1’e 3',
    instruction: 'Sürükleyerek paketi üstteki kapıya ulaştır. Işıktan kaçmak için kasalara saklan.',
    tip: 'Fener ışığında yakalanırsan paketi düşürürsün. İki paket ulaşırsa kuryeler kazanır!',
    create: fenerci,
  },
  {
    id: 'sicaktas',
    live: true,
    three: true,
    name: 'Sıcak Taş!',
    category: 'Hayatta kalma',
    instruction: 'Sürükleyerek serin taşlara kaç. Parmağını bırakınca dönen çubuğun üstünden zıpla!',
    tip: 'Üstünde durduğun çini kızarıp çöker! Rakiplerin önünü kesip onları suya düşür.',
    create: sicaktas,
  },
  {
    id: 'peynirde',
    live: true,
    three: true,
    name: 'Peynir De!',
    category: 'Poz kavgası',
    instruction: 'Flaş patlamadan sarı karenin tam ortasına koş! Bırakınca rakiplere omuz at.',
    tip: 'Tam merkez +4, kare içi +2. Güvercin sürüsüne itilirsen -1 puan!',
    create: peynirde,
  },
  {
    id: 'tebesir',
    three: true,
    name: 'Tebeşir Savaşı',
    category: 'Alan kapma',
    instruction: 'Sürükleyerek kendi bölgenin dışına çık, halka çizip geri dönerek alanı kapat!',
    tip: 'Rakiplerin açık çizgisini kesersen +4 puan ve başa dönerler. Kendi çizgini koru!',
    create: tebesir,
  },
  {
    id: 'iskele',
    three: true,
    name: 'İskele Kapmaca',
    category: 'Blöf',
    instruction: 'Gizlice bir tekne seç: Sandal (+3), Motor (+2) ya da Vapur (+1). Son saniyede değiştirebilirsin!',
    tip: 'Kapasite aşılırsa tekne batar ve kimse puan alamaz. Rakiplerin hamlesini oku!',
    create: iskele,
  },
  {
    id: 'misket',
    live: true,
    three: true,
    name: 'Misket Meydanı',
    category: 'Nişan',
    instruction: 'Aşağı çekip nişan al, bırakınca misketini fırlat! Herkes aynı anda atış yapar.',
    tip: 'Sarı merkez +4, mavi halka +2, dış daire +1. Rakibin misketini dışarı vur!',
    create: misket,
  },
  {
    id: 'hortum',
    three: true,
    name: 'Hortumu Bağla',
    category: 'Bulmaca',
    instruction: 'Borulara dokunup 90° döndür! Sol üstteki musluktan sağ alttaki alevi söndür.',
    tip: 'Ne kadar hızlı bağlarsan o kadar yüksek puan alırsın. Her çözümde yeni hat gelir!',
    create: hortum,
  },
  {
    id: 'dondurma',
    three: true,
    name: 'Dondurma Kulesi',
    category: 'Zamanlama',
    instruction: 'Sallanan Maraş dondurması külahın tam ortasına gelince dokun ve dev kuleyi diz!',
    tip: 'Tam merkez +3 ve seri bonusu, altın top +5 puan! Rakiplerin kulesi arkada yükselir.',
    create: dondurma,
  },
  {
    id: 'halat',
    live: true,
    three: true,
    name: 'Halat Çekme',
    category: '2’ye 2',
    instruction: 'İbre yeşil güç bölgesine gelince dokun ve Martı ile birlikte rakipleri havuza çek!',
    tip: 'Yeşil bölgede süper çekiş yaparsın. Rakip takımı havuza düşürürsen anında +4 yıldız!',
    create: halat,
  },
  {
    id: 'trambolin',
    live: true,
    three: true,
    name: 'Trambolin Yıldızı',
    category: 'Aksiyon',
    instruction: 'Havada sürükleyerek yıldızları kap! Parmağını bırakınca sert zıplayıp rakipleri it.',
    tip: 'Mavi mega yıldız +3, sarı yıldız +1 puan. Dikenli kırmızı balonlara çarparsan -2!',
    create: trambolin,
  },
  {
    id: 'kopru',
    three: true,
    name: 'Kapı Mı, Tuzak Mı?',
    category: 'Yarış',
    instruction: 'Alttaki dört şeritten sağlam tahtayı seçip Boğaz köprüsünden finişe koş!',
    tip: 'Sarı parlayan tahtalar ipucudur; rakiplerin bastığı yeşil tahtalar güvenli. Finiş +6!',
    create: kopru,
  },
  {
    id: 'caydanlik',
    live: true,
    three: true,
    name: 'Çaydanlık Bomba!',
    category: 'Sıcak patates',
    instruction: 'Sıcak çaydanlık sendeyse sürükle, bırakıp atılarak rakibe devret (+2)! Değilse kaç (+1/sn)!',
    tip: 'Çaydanlık kaynayıp patlarsa tutan kişi -3 puan kaybeder ve başı döner!',
    create: caydanlik,
  },
  {
    id: 'sandal',
    live: true,
    three: true,
    name: 'Sandal Yarışı',
    category: 'Yarış',
    instruction: 'SOL ve SAĞ küreklere sırayla dokunup Haliç’te 360 metrelik finişe ilk ulaş!',
    tip: 'Aynı küreğe üst üste basarsan sandalın yalpalar. Ritim tuttukça turbo hız kazanırsın!',
    create: sandal,
  },
  {
    id: 'karpuz',
    three: true,
    name: 'Karpuz Kes!',
    category: 'Refleks',
    instruction: 'Havaya fırlayan karpuz, kavun ve altın narları parmağını kaydırarak ortadan kes!',
    tip: 'Tek hamlede birden fazla meyve kesersen kombo bonusu! Dikenli bombalara sakın dokunma (-3)!',
    create: karpuz,
  },
  {
    id: 'firildak',
    live: true,
    three: true,
    name: 'Fırıldak Döner!',
    category: 'Hayatta kalma',
    instruction: 'Dönen dev panayır çarkında dengeni koru, altınları topla (+2) ve bırakıp rakipleri suya it (+3)!',
    tip: 'Düdük çalınca çark ters yöne döner! Kenardan kaymadan merkez çevresinde kal.',
    create: firildak,
  },
  {
    id: 'boss',
    three: true,
    name: 'Kaptan Gaga',
    category: 'Boss',
    instruction: 'Önce sandıklardan kaçıp simit topla, sonra Gaga’dan sıyrıl, finalde boynuna halka at!',
    tip: 'İkinci etapta bir rakibe dokunup yem simidi atabilirsin. Finalde her isabet +3!',
    create: boss,
  },
]

/** Games for a cup among friends: mostly face to face, freshly drawn each time, with the boss last. */
export function drawCup(length: number, rng: () => number) {
  const all = games.map((_, i) => i)
  if (length >= games.length) return all
  const boss = all.at(-1)!
  const rest = shuffle(all.slice(0, -1), rng)
  const together = rest.filter((i) => games[i].live).slice(0, Math.ceil((length - 1) * 0.7))
  const apart = rest.filter((i) => !games[i].live).slice(0, length - 1 - together.length)
  return [...shuffle([...together, ...apart], rng), boss]
}
