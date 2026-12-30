# Rumble · Mahalle Kupası

Dikey ekrana göre tasarlanmış parti oyunu. Tek başına kırmızı bandanalı Kedi ile üç bota karşı ya da Arkadaşlarla Oyna ile en fazla dört kişi yarış. Kupa modunda her oyun bir kez gelir. Oyun Seç menüsünde normal ve zor seviyeleri ayrı ayrı oynayabilirsin.

## 3B sahneler

Yirmi dört oyunun tamamı gerçek zamanlı 3B sahneler kullanır ve tek bir WebGL 2 tuvalini paylaşır. Oyun Seç ekranındaki tüm kartlarda **3B** ve kategori rozetleri bulunur. Kupa sonunda canlı 3B ödül kürsüsü açılır. Oynamak için WebGL 2 destekli bir tarayıcı gerekir.

## Oyna

[donnerzeus.com/rumble](https://donnerzeus.com/rumble/) adresinden oyna. `npm run offline` ile üretilen `output/oyun/Rumble.html` masaüstü tarayıcısında çevrimdışı açılır; tüm görseller ve yazı tipleri dosyanın içindedir.

| Oyun | Kontrol |
|---|---|
| Duba Kavgası | Yön vermek için sürükle. Omuz atmak için bırak. Suya düştüğünde dokunup dalga gönder. |
| Gece Pazarı | Sipariş sırasını takip et. Sarı yıldız tezgâhın nasıl döndüğünü gösterir. |
| Kiremit Rallisi | Menzili artırmak için basılı tut. Sarı şeride iniş ek puan getirir. |
| Çaylar! | Parmağınla göstergeyi hedefte tut. Desteklenen güvenli bağlantılarda Eğerek oyna seçeneği de var. |
| Mahalle Maçı | İki şut için ekranın alt yarısından yukarı kavis çiz. Ardından kaleciyi sürükle. |
| Fren Kimde? | Martı’nın tarifine göre dolmuşu sür. İkinci etapta gaz ve fren sende. Kasislerde hızını 52 veya altına düşür. |
| Köfte Ritmi | İşaret hedefe gelince dokun, mavi ×2 işaretinde çift dokunup tabağa kaydır. Son dört vuruşta usta susar. |
| Bit Pazarı | Sandık seçip yıldızları topla. İstersen Cebe At ya da ikiye katla; yaylı eldivene dikkat! |
| Fenerci | Sürükleyerek paketi üstteki kapıya ulaştır, fener ışığından kaçmak için kasaların arkasına saklan. |
| Sıcak Taş! | Sürükleyerek serin çinilere kaç, bırakınca dönen çubuktan zıpla. Kızaran taş çöker! |
| Peynir De! | Flaş patlamadan Galata Meydanı’ndaki sarı fotoğraf karesinin merkezini kap, bırakınca omuz at! |
| Tebeşir Savaşı | Sürükleyerek bölgenin dışına çık, halka çizip geri dönerek alanı kapat! Rakip çizgisini kes +4! |
| İskele Kapmaca | Gizlice Sandal (+3), Motor (+2) veya Vapur (+1) seç. Kapasite aşılırsa tekne batar! |
| Misket Meydanı | Aşağı çekip bırak, 4 oyuncu aynı anda misket fırlatır. Sarı merkez +4, rakipleri dışarı vur! |
| Hortumu Bağla | Borulara dokunup 90° döndür, sol üstteki musluktan sağ alttaki alevi söndür. |
| Dondurma Kulesi | Sallanan Maraş dondurmasını külahın tam ortasına bırakıp dev kule diz! Altın top +5 puan! |
| Halat Çekme | 2’ye 2 takım oyunu: ibre yeşil güç bölgesindeyken dokunup rakipleri park havuzuna çek! |
| Trambolin Yıldızı | Havada sürükleyerek yıldızları topla, parmağını bırakınca sert zıplayıp rakipleri it! |
| Kapı Mı, Tuzak Mı? | Boğaz köprüsündeki dört şeritten sağlam tahtaları seçerek finişe koş! |
| Çaydanlık Bomba! | Kaynayan bakır çaydanlığı rakibe çarpıp devret (+2), patlamadan kurtul (+1/sn)! |
| Sandal Yarışı | Haliç’te SOL ve SAĞ küreklere sırayla basarak 360 metrelik finişe ilk ulaş! |
| Karpuz Kes! | Manavdan fırlayan karpuz, kavun ve altın narları kaydırarak kes, dikenli bombalardan kaç! |
| Fırıldak Döner! | Dönen dev panayır çarkında altın topla (+2) ve omuz atarak rakipleri suya düşür (+3)! |
| Kaptan Gaga | 3 etaplı Boss finali: sandıklardan kaçıp simit topla, Gaga’dan sıyrıl, finalde boynuna simit halkası at. |

Her mikro oyunda puan alan oyuncu 1, birinci 2 yıldız alır. Takım galibiyeti 4 yıldız getirir. Eşitlikte tur galibiyetleri, ardından ortak birincilik uygulanır. Rekor bu cihazın yerel depolamasında saklanır.

## Geliştirme

Node.js 26 ve npm ile doğrulandı.

```sh
npm ci
npm run dev
```

Normal derleme için `npm run build`, tek dosya için `npm run offline` çalıştırılır. Telefonla aynı ağdaki bilgisayardan derlenmiş sürümü sunmak için `npm run preview -- --host <yerel-IP> --port 4173` kullanılabilir. Masaüstündeki Telefonda Aç düğmesi bu adresi kodlar. Yerel HTTP üzerinden dokunmatik kontroller çalışır. Sensör seçeneği güvenli bağlam gerektirir.

Ana menüdeki Telefonda Aç QR'ı her cihazda bağımsız bir oyun açar. Oda lobisindeki QR ise arkadaşları aynı odaya alır.

## Çok oyunculu

Oda sunucusu [`server/`](server/README.md) klasöründedir ve yalnızca mesaj aktarır. Yerelde `cd server && npx wrangler dev`, ardından `npm run dev` çalıştırılır; Vite `/api` ve `/ws` isteklerini 8787 portuna yönlendirir.

- **Karşı karşıya** (Duba Kavgası, Halat Çekme, Sandal Yarışı, Çaydanlık Bomba!, Fırıldak Döner!, Sıcak Taş!, Peynir De!, Trambolin Yıldızı, Misket Meydanı): maçı oda sahibinin telefonu yürütür, saniyede 20 anlık görüntü yollar. Diğerleri dokunuşlarını gönderir ve iki görüntünün arasını doldurarak çizer. Misafirin kendi karakteri, henüz onaylanmamış dokunuşları yerelde yeniden oynatılarak gecikmesiz gösterilir (`own`).
- **Yan yana** (diğer 15 oyun): herkes aynı tohumla aynı anda kendi cihazında oynar, oda sahibi puanları birleştirir.

Bir oyunu karşı karşıya yapmak için `Match` üzerinde `snapshot` ve `apply` yazılır, dokunuşlar koltuk numarasıyla işlenir ve `src/games.ts` içinde `live: true` verilir. Odada kupa 6, 12 ya da 24 oyundur; kısa kupada oyunlar her seferinde yeniden seçilir ve Kaptan Gaga sona kalır. Oda sahibi düşerse tur iptal olur, oda sıradaki oyuncuyla sürer.

| Dosya | Görev |
|---|---|
| `src/net.ts` | Bağlantı, yeniden bağlanma, ortak saat, mesaj tipleri |
| `src/round.ts` | Yerel, oda sahibi ve misafir maç sürücüleri |
| `src/lobby.ts` | Oda ekranları |

## Yayınlama

```sh
npm run build
npx gh-pages -d dist -b yayin
```

Cloudflare'deki `rumble` Worker'ı `yayin` dalını sunar. Sunucu değişirse `server/` içinde `npx wrangler deploy` çalıştırılır.

## Doğrulama

```sh
npm run lint
npm test
npm run build
npm run offline
npm run test:three
npm run test:e2e
npm run test:offline
npm run test:rooms
```

`test:rooms` kendi oda sunucusunu açar ve 2–5 tarayıcıyla altı senaryo dener. Altı oyunluk kupanın tamamı için `ONLY=whole npm run test:rooms`, canlı adres için: `node tests/rooms.mjs https://donnerzeus.com/rumble/`

Tarayıcı testleri yerel Chrome ve Playwright kullanır. 3B testinde kamera ve kontrol katmanlarının hizası, şuttan önce topun görünürlüğü ve rövanşta aynı WebGL bağlamının kullanılması denetlenir. Kare hızı ölçümü testi çalıştıran bilgisayara aittir. Kupa testinde dokunmalar CDP üzerinden gönderilir. Pazar siparişleri, denge göstergesi, top ve bariyerler ekrandaki piksellerden okunur. Sonuçlar ve ekran görüntüleri test-results altında incelenebilir. Yerel ağ sunucusu açıkken QR kontrolü için `npm run test:qr -- http://<yerel-IP>:4173/` çalıştırılır.

[Görseller ve kaynaklar](docs/gorseller.md)
