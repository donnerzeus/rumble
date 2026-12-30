# Rumble görsel kaynakları

İllüstrasyonlar yerleşik ImageGen aracıyla bu oyun için üretildi. İlk kapak sonraki dört çalışmanın referansıdır. Sıkıştırılmış WebP dosyaları [src/artwork](../src/artwork/) klasöründe. Karakter pozlarının ve yüzlerinin koordinatları [art.ts](../src/art.ts) içinde.

| Dosya | Kullanım |
|---|---|
| istanbul.webp | Yatay kapak |
| kupa.webp | Dikey kapak |
| ekip.webp | 4 yarışçı × 4 poz |
| oyunlar.webp | Altı oyun kartı ve oyun öncesi görseller |

## 3B modeller ve hareket

[Three.js](https://github.com/mrdoob/three.js) ile çizilen dört özgün karakterin model ve eklem hareketleri [athlete.ts](../src/three/athlete.ts) içinde tanımlıdır. [model.ts](../src/three/model.ts) her hareketli parçanın geometrisini ve renklerini birleştirir. Altı oyunun tüm sahneleri kodla üretilir:

- [Duba Kavgası](../src/three/arena.ts) oyuncuların ağırlık dağılımına göre eğilen bir duba ve perspektif kamera kullanır. [Kıyı sahnesindeki](../src/three/harbour.ts) vapur, baca dumanı ve martı hareket eder. Su ve köpük renklerini küçük bir gölgelendirici hesaplar.
- [Gece Pazarı](../src/three/bazaar.ts) dönen ahşap tezgâh, açılıp kapanan kasa kapakları, 9 adet 3B yiyecek modeli ve ışıklı pazar tentesi içerir.
- [Kiremit Rallisi](../src/three/rooftops.ts) ortografik kamera kullanır. Atlayış çizgisi, baca dumanları ve bonus şeridi oyun koordinatlarına bağlıdır.
- [Çaylar!](../src/three/teabus.ts) sarı dolmuş kabini içinde Boğaz ve Kız Kulesi manzaralı, sallanan tutamaklı, 3B kedi patileri ve sallanan ince belli çay bardaklı bir sahne sunar.
- [Mahalle Maçı](../src/three/stadium.ts) topun çimin üzerindeki yüksekliğini, kalecinin konumunu, dalgalanan köşe bayraklarını ve golde coşan tribünleri şut iziyle eşleştirir.
- [Fren Kimde?](../src/three/highway.ts) kıvrılan sahil yolu, iki 3B dolmuş, açılır tavandan görünen 3B sürücüler, bariyerler, kasisler ve durak kemeriyle yarış sahnesini kurar.

Web sürümünde 3B kodu ilk oyun seçildiğinde yüklenir. Altı sahne [aynı WebGL 2 tuvalini](../src/three/stage.ts) kullanır. Dokunma, skor ve görsel ipuçları üstteki şeffaf Canvas 2D katmanında kalır.

## İncelenen kaynaklar

- [Phaser animasyon kılavuzu](https://docs.phaser.io/phaser/concepts/animations) ve [Phaser örnekleri](https://github.com/phaserjs/examples) kare dizileri ve poz geçişleri için incelendi. Rumble 2B oyunlarda kendi karelerini Canvas 2D ile çiziyor.
- [Kenney UI Pack](https://kenney.nl/assets/ui-pack) düğmeler ve göstergeler için görsel referans oldu. Oyun içindeki düğmeler CSS ve Canvas ile çizildi.
- [Web Game Development Skills](https://github.com/agioracle/web-game-development-skills) oyun mantığını çizimden ayırma ve tarayıcıda doğrulama açısından incelendi. Dışarıdan beceri kurulmadı.
- [canvas-confetti](https://github.com/catdad/canvas-confetti) kupa törenindeki yıldızlar ve konfeti için kullanılıyor. Hareketi azalt ayarında efekt kapanır.
- Simgeler [Lucide](https://lucide.dev/), yazı tipleri Fontsource üzerinden Nunito ve Bowlby One SC.

# Görsel üretim istemleri

## İstanbul yatay kapak

Create the full bleed hand-inked cover illustration for an original premium multiplayer party arcade game, very wide landscape 16:9. NO TEXT at all, no lettering, no typography, no logos, no UI or border. Energetic polished cel-shaded inked arcade game box art, joyful bold graphic shapes, richly detailed Istanbul seaside street scene, very thick near-black outlines, strong sunlight, gorgeous turquoise cyan sky with fluffy graphic white clouds, mustard yellow highlights, red-tile roofs, rich saturated blues and reds, graphic dark navy shadows, energetic perspective speed streaks. This is one uninterrupted edge-to-edge image. IMPORTANT LAYOUT: on the RIGHT portion of image, put a dynamic compact group of racers at x=70%, y=53%, taking up around 42 percent of total width, faces and paws fully inside picture, all at mid-height. Main star: an incredibly charismatic athletic ORANGE TABBY CAT with cream muzzle, dark orange stripes, red flying headband and red sports top, confident toothy mischievous grin, running and leaping right towards us, one huge paw foreshortened to camera, head slightly tilted, beautiful charismatic graphic eyes. To his right a white hungry seagull with yellow beak in blue sports jersey flying after him holding a sesame bread ring, and just to his left behind him a small cute determined green frog with sporty headband, pink rabbit far behind. Dramatic diagonal descending Istanbul street on Bosphorus, a little yellow dolmus minibus skidding behind characters, Galata Tower and seagulls and white ferry with black and yellow funnels in the distance, apartment blocks with striped awnings at right edge. A Turkish red rubber slide sandal whizzing through the air, a few yellow stars floating around the racing cats. Keep the LEFT 43 percent much simpler and almost empty sky and distant scenery (blue sea under sunny sky with a couple of white clouds at top left, Istanbul cityscape along the low horizon, rooftops at very bottom) so title can be laid on top later. Playful expressive poses, clean punchy silhouettes, warm sunny summer day, screenprint halftone shadows, premium cel animation poster, sharp high contrast, professional crisp vector-like illustration, no 3D, no gradients over artwork, no realistic rendering.

## Dikey kapak

Recompose this exact illustration to a very tall PORTRAIT 9:19 game cover background for a smartphone, edge to edge. Same orange striped cat in red jersey and red headband with toothy grin jumping and reaching forward, seagull with simit, small green frog and white bunny racers with the exact same clean bold cel-animated illustration, graphic navy outlines, saturated colors, dramatic sunny Istanbul waterfront sloped street, yellow minibus. The action and zoomed-in character faces must be centered in the middle vertical third: keep ALL the faces from 38 to 62 percent down the image. The cat is central hero and larger than anyone else. Keep the TOP 32% of the image almost empty vivid turquoise blue sky with small white clouds off to the sides, as a clear area where I will overlay a game title. Keep the bottom 27% as foreground sunlit street and speed lines, for game buttons I will put there later. Include Galata tower, yellow stars, and a flying red striped rubber slipper as small accents. NO writing, no title, no letters or words, no UI. Vertical portrait composition is essential.

## Yarışçılar

Use the four ORIGINAL animal athletes in this artwork to create an actual production 2D platformer character SPRITE SHEET. Square RGBA transparent PNG with exactly 16 isolated individual full body sprites, arranged in a perfectly even 4 COLUMN by 4 ROW invisible grid. NO scenery. No text. No borders, no background, no shadows outside characters. Four evenly spaced sprites in each row; each sprite centered inside its own square cell, with substantial transparent padding around ALL sides, no clipping and no overlap between any sprites. All characters have cute mascot proportions, oversize head 60% of height, small athletic bodies, graphic black outlines, cel-shaded highlights, clean thick contour, sports jersey, no props. Consistent character model across each row. 
ROW 1: exactly 4 poses of the orange tabby cat hero from reference, large cream muzzle, expressive eyes, bright red headband tied with flying tails, red jersey, white shoes.
ROW 2: exactly 4 poses of the white seagull from reference, gold beak, blue jersey, blue headband, yellow webbed feet.
ROW 3: exactly 4 poses of the green frog with large round eyes, white headband and lime green athletic top, white shoes.
ROW 4: exactly 4 poses of a white rabbit with pink ear lining, pink headband and pink jersey, short bent ears and white shoes.
For EVERY row: first column is ready standing position facing front, determined happy smile arms at sides. Second column: dynamic running stride toward right, near leg forward, one foot up. Third column: opposite running stride facing right, far leg forward and near arm forward. Fourth column: tumbling in air, silly stunned face eyes squeezed shut mouth open, paws in air, kicked out feet. NO MOTION LINES or other decorations. Keep each body complete and separate, poses deliberate and noticeably different. Maintain strict grid with 4 columns of equal width, equal row height, NO writing, NO other elements.

## Sahneler

Using the same bright blue and warm gold bold inked comic art style and same Istanbul setting from reference, create a precise BACKGROUND ATLAS for a professional 2D arcade game. A square illustration in an exact 2 by 2 grid of FOUR SQUARE PANELS arranged with NO gutters, NO margins, no line between panels. All four are dynamic but EMPTY environments only, unoccupied and clean. No logos or text or words, no people, no animals, no large foreground objects, no character or UI anywhere. Each panel is a completely separate background.
TOP LEFT QUADRANT: Bright breezy Istanbul Bosphorus view from just above water level. Upper 30 percent of this quadrant is sunny blue sky and puffy clouds, Galata tower rises among distant red tiled roofs at 35%, charming small white Turkish passenger ferry with yellow chimney at left in the distance at 48%, bottom half clear turquoise blue sea with crisp illustrated ripples. No foreground railing.
TOP RIGHT QUADRANT: View from HIGH among rooftops in Istanbul, looking out over rows of beautiful red-tiled roofs, chimneys, window boxes and balconies on both sides of a street, a suspension bridge and the sea in the distance, blue sky with puffy clouds in top third. A dramatic running jumping platformer game level background. No platforms in foreground. Keep distant buildings lower contrast.
BOTTOM LEFT QUADRANT: Football stadium in a colourful Istanbul neighborhood, distant skyline and red rooftops and blue sky at the top, stadium floodlights, colorful packed audience stands indicated by thousands of little dots, yellow banners and flags, stands end at halfway (50%), BOTTOM HALF an EMPTY flat straight-on green soccer pitch of mown grass with no lines and NO goals, no ball.
BOTTOM RIGHT QUADRANT: Interior of yellow Turkish commuter minibus, perspective looking toward front, cozy yellow metal frame, hand straps, blue seats on sides, road and picturesque Istanbul waterfront visible through the windshield at middle of image. There is NO driver, NO steering wheel and no passengers. DO NOT include cups or food or any character. Keep upper middle as clean bright view out of windshield.
All 4 squares full-bleed no margins. Crisp outlines, high-quality saturated cel shaded 2D game artwork, chunky dark navy inked graphic forms, matching retro sports comic, playful sunlight, avoid clutter.

## Oyun kapakları

Draw six matching arcade game cover illustrations in a STRICT rectangular atlas, landscape ~1.15:1 whole image. EXACTLY TWO columns x THREE rows. There are three equal-height rows, each panel is horizontal, 1.65:1. Each of the six panels is a different game. Edge to edge, NO gutters, NO borders, no text anywhere, NO NUMBERS, NO TYPOGRAPHY. Same stylish thick black contour vibrant graphic cel-shaded arcade art and ORIGINAL cartoon animal racer characters as reference image. Dynamic zoomed in compositions emphasizing characters' expressive faces at center of each panel, strong graphic silhouettes, exciting. 
Top-left panel: red headband orange tabby cat shoulder tackles blue jersey white seagull off a striped floating round wooden pontoon into turquoise sea, large splash. 
Top-right panel: white rabbit with pink headband in a colourful Turkish outdoor night food market with striped awning, juggling fish, cheese, red apple, shocked expression. 
Middle-left panel: green frog athlete with white headband grinning leaping between orange tiled roofs in Istanbul, sky blue. 
Middle-right panel: seen from the front, on the yellow bus, panicked orange cat with red headband balancing two large curvy glasses of Turkish red tea on a tray, tea spilling, comedic, yellow background.
Bottom-left panel: white seagull goalkeeper with blue headband and big gloves diving in front of a football goal trying to catch a fast flying black-and-white soccer ball, green field, stadium.
Bottom-right panel: a dramatic foreshortened yellow dolmus minibus with orange cat and seagull behind wheel, skidding around a corner on sunny Istanbul city street, bold speed lines.
Each illustration fills the full width and height of its own equal panel. Six clean scenes, simple readable at thumbnail size. Do not draw text or labels.
