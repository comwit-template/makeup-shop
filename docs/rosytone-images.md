# 로지톤 사진 기록

사진은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 나오는 사람은 실제로 없는 성인이고 제품도 실제 상품이 아닙니다. 실물의 색을 보증하지 않습니다.

파일은 `public/rosytone/`에 있습니다. 상품 사진 이름은 `{상품 id}-{종류}.webp`입니다. 목록과 상세가 같은 파일을 씁니다. 관리자로 옮기면 저장소에 작은 사진이 함께 만들어집니다.

| 종류 | 크기 | 쓰는 곳 |
| --- | --- | --- |
| `01`, `02`… | 960×1200 | 호수를 바른 사진. 목록, 상세 첫 사진, 호수 비교 |
| `01-swatch`… | 320×320 | 동그란 발색. `sheet` 사진에서 호수마다 잘라 냈습니다 |
| `sheet` | 1500×1000 | 상세페이지의 제형 |
| `steps` | 1600×800 | 바르는 순서. 세 칸이 정확히 같은 너비라 화면에서 한 칸씩 잘라 씁니다 |
| `cut` | 1000×1000 | 패키지 |
| `banner-*` | 1860×846 | 홈 배너, 메이크업 룩 |
| `look-*` | 1400×1120 | 메이크업 룩, 이벤트 대표 |
| `pair-*`, `four-*` | 1500×900, 1400×1526 | 이벤트와 매거진 본문. 호수를 바른 사진을 나란히 붙였습니다 |
| `cover-*` | 960×1056 | 매거진 대표. 바르는 순서 사진의 첫 칸을 잘랐습니다 |

## 새 사진을 만들 때

- 모델 기준 사진을 먼저 만들고 모든 작업에 참고로 붙입니다. 한 상품의 사진은 한 대화에서 이어 만들어야 얼굴, 구도, 빛이 같습니다.
- 두 번째 호수부터는 첫 사진에서 색만 바꾸게 합니다. 그래야 두 호수를 나란히 비교할 수 있습니다.
- 발색 시트에서 잰 색을 `src/lib/sample-shop/items.ts`의 견본색으로 씁니다. 바른 사진의 색이 견본색과 다르면 발색 사진을 참고로 붙여 다시 만듭니다.
- 치아, 눈동자, 손가락, 포장에 생긴 글자를 열어서 확인합니다.
- 바르는 순서 사진은 칸 사이 흰 줄을 잘라 내고 같은 너비로 붙였습니다.

## 여러 번 쓰는 문장

- **[MODEL]** the SAME fictional adult Korean woman as in the attached reference portrait (age 27, soft oval face, natural brows, brown eyes, a tiny mole under her left cheekbone, dark brown hair)
- **[STYLE]** Photorealistic high-end beauty campaign photograph, 85mm macro lens, large soft window light from the upper left, warm rosy clean tones, real skin with visible pores and fine hairs, never plastic or airbrushed. Correct anatomy: natural teeth and eyes, five fingers per hand. No text, no letters, no logo, no watermark, no border.
- **[BLANK]** Packaging is completely blank: no text, no letters, no logo, no engraving.
- **[LIPS]** Portrait 4:5 extreme close-up of the lower face only, straight-on, from just under the nose to the chin. Lips slightly parted, centered, filling about 62 percent of the frame width. Plain skin around, no hands, no hair, no product.
- **[EYE]** Portrait 4:5 extreme close-up of ONE eye (her right eye, on the left side of a face), straight-on, from above the brow to the upper cheek, eye centered and filling about 65 percent of the frame width, eyelid relaxed and half lowered so the lid colour is fully visible. No hands, no product.
- **[CHEEK]** Portrait 4:5 close-up of her face in three-quarter view, cropped from the brow to the jaw so the cheek is the subject in the center of the frame, eyes looking away, bare natural lips, hair tucked behind the ear. No hands, no product.

## model

- **face**: Portrait 4:5 beauty portrait of a fictional adult Korean woman, age 27, soft oval face, natural straight brows, warm brown eyes, full lips, a tiny mole under her left cheekbone, dark brown hair loosely tied back with a few loose strands. Bare fresh skin with almost no makeup, shoulders bare in a simple dusty rose camisole, calm direct gaze, plain muted rose backdrop (#d9a5a0). She must not resemble any celebrity. [STYLE]

## banner

- **banner-1**: Extremely wide 2.2:1 landscape campaign photograph, full bleed. [MODEL], head and bare shoulders, her face centered at 57 percent from the left, large in the frame, full hair top visible with small headroom, eyes in the upper 45 percent. Dark hair loosely swept back, a dusty rose satin slip strap. Chin lightly resting on the back of one relaxed hand, looking straight into the camera. Dried-rose velvet lips (#a8505a), soft rose flush on cheeks and lids. Backdrop is a seamless deep dusty rose wall (#c98f8b) with a soft slanted window light and a gentle shadow; the left 38 percent is empty plain wall for copy, the right 25 percent is empty wall. [STYLE]
- **banner-2**: Extremely wide 2.2:1 landscape campaign photograph, full bleed. [MODEL], close portrait, face centered at 57 percent from the left, head slightly tilted, eyelids half lowered to show wet champagne-rose glitter (#dba7a3) catching the light over the lids, glossy pink lips, damp-looking hair strands. Backdrop is a deep mulberry-brown seamless wall (#5f3238), one crisp highlight from the left; the left 38 percent is empty plain wall for copy. [STYLE]
- **banner-3**: Extremely wide 2.2:1 landscape campaign photograph, full bleed. [MODEL], head and shoulders in three-quarter view, face centered at 57 percent from the left, soft laugh with a natural closed-mouth smile, peach blush (#eda08a) across cheeks and nose, sheer peach lips. Pale peach knit top. Backdrop is a light apricot seamless wall (#f0c2ad), bright morning window light; the left 38 percent is empty plain wall for copy. [STYLE]

## looks

- **look-fig**: Landscape 5:4 beauty portrait. [MODEL], face and neck, frontal, fig purple-red blurred lips (#7d3440), rose-brown lids, curled black lashes. Dark plum backdrop, a black high-neck top. [STYLE]
- **look-red**: Landscape 5:4 beauty portrait. [MODEL], face and shoulders, profile turned slightly to camera, satin classic red lips (#a5182a), thin black eyeliner wing, pearl highlighter on the cheekbone, white shirt collar, pale grey-rose backdrop. [STYLE]
- **look-sand**: Landscape 5:4 beauty portrait. [MODEL], frontal close portrait, sand beige matte eyeshadow (#c9a48b), soft ash brown brows, cocoa tinted balm lips (#8f5145), beige ribbed top, warm beige backdrop. [STYLE]
- **look-brick**: Landscape 5:4 beauty portrait. [MODEL], head tilted back slightly, terracotta matte lips with a defined brick lip line (#b1523f), dry leaf brown lids, rust knit, terracotta backdrop with late sun light. [STYLE]
- **look-wildrose**: Landscape 5:4 beauty portrait. [MODEL], one hand near her jaw with relaxed correct fingers, strong rose flush on cheeks (#d56f7c) and matching rose lips, white cotton top, pale pink backdrop, morning light. [STYLE]

## velvet-tint

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a soft-matte blurred velvet lip tint in dried rose #a8505a. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to apricot jam coral #d5694f. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to fig plum #7d3440. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-04**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to brick brown #9c4636. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-05**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to cherry red #b81f35. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a slim frosted glass lip tint tube with a rounded matte rose cap, standing, next to its doe-foot applicator wand lying down. The visible product colour is dried rose #a8505a. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 5 thick cosmetic swatches in ONE horizontal row, in 5 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 78 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Mousse-like velvety matte lip tint, thick round smears with soft whipped ridges. Colours from left to right: (1) dried rose #a8505a; (2) apricot jam coral #d5694f; (3) fig plum #7d3440; (4) brick brown #9c4636; (5) cherry red #b81f35. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: doe-foot wand dotting tint on the center of bare lips. Panel 2: a fingertip tapping the edge of the lip to blur it. Panel 3: finished blurred velvet lips, no hand. Colour dried rose #a8505a. [BLANK] [STYLE]

## water-tint

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a sheer dewy water lip tint with a thin glassy film in peach water #e0796a. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to light rose #cf6a7c. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to cherry juice red #a81c3a. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-04**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to plum water #7e2b4c. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a small clear glass bottle of translucent lip tint with a white rounded cap, standing. The visible product colour is peach water #e0796a. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 4 thick cosmetic swatches in ONE horizontal row, in 4 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 78 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Translucent watery gel tint, glossy round puddles with light passing through. Colours from left to right: (1) peach water #e0796a; (2) light rose #cf6a7c; (3) cherry juice red #a81c3a; (4) plum water #7e2b4c. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: applicator wand drawing tint along the lower lip. Panel 2: lips pressed together. Panel 3: finished dewy stained lips. Colour peach water #e0796a. [BLANK] [STYLE]

## satin-lipstick

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a creamy satin lipstick with a soft sheen in nude beige rose #b9776a. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to dried rose #a65560. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to classic red #a5182a. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-04**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to mocha brown #7c4238. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open lipstick bullet in a smooth oval rose-gold-free matte burgundy case, cap standing beside it. The visible product colour is nude beige rose #b9776a. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 4 thick cosmetic swatches in ONE horizontal row, in 4 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 78 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Creamy satin lipstick, thick round spatula smears with a gentle sheen. Colours from left to right: (1) nude beige rose #b9776a; (2) dried rose #a65560; (3) classic red #a5182a; (4) mocha brown #7c4238. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: lipstick bullet touching the cupid's bow. Panel 2: bullet sliding along the lower lip. Panel 3: finished satin lips. Colour nude beige rose #b9776a. [BLANK] [STYLE]

## matte-lipstick

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a powdery matte lipstick in terracotta #b1523f. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to burgundy #6a1a2a. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to rosewood #965058. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open slim matte lipstick in a square petal pink case with softly rounded corners, cap lying beside it. The visible product colour is terracotta #b1523f. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Powdery matte lipstick, thick dry round smears with a chalky edge. Colours from left to right: (1) terracotta #b1523f; (2) burgundy #6a1a2a; (3) rosewood #965058. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: a flat lip brush outlining the lower lip. Panel 2: lipstick bullet filling the center. Panel 3: finished matte lips. Colour terracotta #b1523f. [BLANK] [STYLE]

## glass-gloss

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a thick mirror-shine lip gloss in clear pink #e39aa0. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip gloss tint to honey apricot #dd8a66. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip gloss tint to berry syrup #a53a55. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a chunky clear lip gloss tube with a transparent domed cap, lying diagonally. The visible product colour is clear pink #e39aa0. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Thick glossy syrup-like lip gloss, round drops with sharp highlights and tiny bubbles. Colours from left to right: (1) clear pink #e39aa0; (2) honey apricot #dd8a66; (3) berry syrup #a53a55. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: gloss applicator touching the center of the lower lip. Panel 2: applicator spreading gloss to the corner. Panel 3: finished glassy lips. Colour clear pink #e39aa0. [BLANK] [STYLE]

## tinted-balm

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a sheer tinted lip balm with a soft moist look in soft rose #c7606c. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip colour to cocoa #8f5145. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a small twist-up tinted lip balm stick, open, in a stubby cream-white rounded case. The visible product colour is soft rose #c7606c. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Soft melted lip balm, thick translucent round smears. Colours from left to right: (1) soft rose #c7606c; (2) cocoa #8f5145. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: balm stick gliding on the upper lip. Panel 2: balm stick on the lower lip. Panel 3: finished moist tinted lips. Colour soft rose #c7606c. [BLANK] [STYLE]

## single-shadow

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears one matte powder eyeshadow blended over the whole lid in sand beige #c9a48b. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour to dry leaf brown #9a6a4f. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour to dusty rose #b47c7c. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-04**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour to aubergine #6d4852. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a tiny round single eyeshadow compact, open, with a clear lid and matte powder pan. The visible product colour is sand beige #c9a48b. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 4 thick cosmetic swatches in ONE horizontal row, in 4 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 78 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Matte eyeshadow powder, crushed and pressed into thick round mounds with a fine powder texture. Colours from left to right: (1) sand beige #c9a48b; (2) dry leaf brown #9a6a4f; (3) dusty rose #b47c7c; (4) aubergine #6d4852. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: a small fluffy brush laying colour on the center of the lid. Panel 2: brush blending along the crease. Panel 3: finished lid, eye open, no brush. Colour sand beige #c9a48b. [BLANK] [STYLE]

## quad-palette

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears a soft gradient of four matching eyeshadows, lightest at the inner corner and deepest along the lash line in rose brown #a66f68. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour family to apricot brick #b8714f. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open square eyeshadow palette with exactly four pans in a two by two layout (three matte tones and one shimmer) in a petal pink case with mirror lid. The visible product colour is rose brown #a66f68. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Matte eyeshadow powder, crushed and pressed into thick round mounds with a fine powder texture. Colours from left to right: (1) rose brown #a66f68; (2) apricot brick #b8714f. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: brush laying the light base shade over the lid. Panel 2: a thin brush drawing the deepest shade along the lash line. Panel 3: finished gradient, eye open. Colour rose brown #a66f68. [BLANK] [STYLE]

## shadow-stick

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears a creamy eyeshadow stick with a satin finish over the lid in champagne #d8b594. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour to chestnut brown #6f4535. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeshadow colour to mauve #93697a. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a chunky twist-up cream eyeshadow stick, uncapped, lying diagonally, matte burgundy barrel. The visible product colour is champagne #d8b594. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Creamy satin eyeshadow, thick smooth round smears. Colours from left to right: (1) champagne #d8b594; (2) chestnut brown #6f4535; (3) mauve #93697a. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: eyeshadow stick drawing a line on the lid close to the lashes. Panel 2: a ring fingertip blending the line upward. Panel 3: finished lid, eye open. Colour champagne #d8b594. [BLANK] [STYLE]

## wet-glitter

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears wet-look liquid glitter on the center of the lid over a bare skin tone base in rose quartz #dba7a3. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the glitter colour to champagne #dcc09a. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the glitter colour to copper #bf7a55. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a small clear glass vial of liquid eye glitter with a thin wand cap in dusty rose, standing. The visible product colour is rose quartz #dba7a3. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Liquid gel packed with fine reflective glitter, thick round puddles. Colours from left to right: (1) rose quartz #dba7a3; (2) champagne #dcc09a; (3) copper #bf7a55. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: thin wand dotting liquid glitter on the center of the lid. Panel 2: a fingertip pressing it outward. Panel 3: finished sparkling lid, eye half open. Colour rose quartz #dba7a3. [BLANK] [STYLE]

## flake-glitter

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears larger glitter flakes pressed under the lower lash line and on the lid center in gold flakes #d6ad6b. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the glitter flakes colour to pink flakes #dba0ab. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a tiny open glass pot full of reflective glitter flakes, its flat lid leaning on it. The visible product colour is gold flakes #d6ad6b. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Loose reflective glitter flakes in a clear gel, thick round mounds. Colours from left to right: (1) gold flakes #d6ad6b; (2) pink flakes #dba0ab. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: a small flat brush picking up flakes near the eye. Panel 2: the brush pressing flakes on the center of the lid. Panel 3: finished lid with flakes, eye half open. Colour gold flakes #d6ad6b. [BLANK] [STYLE]

## brush-liner

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears a very thin precise eyeliner with a short natural wing in black #221d1f. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the eyeliner colour to deep brown #4d3129. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a slim brush-tip liquid eyeliner pen, uncapped, lying diagonally, matte dusty rose barrel. The visible product colour is black #221d1f. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Liquid eyeliner ink, thick round glossy smears with one brushed edge. Colours from left to right: (1) black #221d1f; (2) deep brown #4d3129. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: brush tip filling between the upper lashes. Panel 2: brush tip drawing the short wing. Panel 3: finished thin line, eye open. Colour black #221d1f. [BLANK] [STYLE]

## lash-mascara

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears mascara on long clean separated curled lashes, bare lid, eye open in black #221d1f. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; recolour ONLY the upper and lower lashes from black to a clearly visible warm chestnut brown (#6b4030), obviously lighter and browner than the black version, softly lit by the window. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open mascara: slim matte burgundy tube standing and its wand with a small curved brush lying in front. The visible product colour is black #221d1f. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Creamy mascara, thick round smears with comb-like ridges. Colours from left to right: (1) black #221d1f; (2) warm brown #4d3129. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Eye area. Panel 1: mascara brush at the lash roots of the upper lashes. Panel 2: brush combing the lower lashes. Panel 3: finished separated curled lashes, eye open. Colour black #221d1f. [BLANK] [STYLE]

## brow-pencil

- **shade-01** (첫 호수): [EYE] It is [MODEL]. She wears softly filled natural brows drawn hair by hair, bare lid, eye open in ash brown #7a685c. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the brow colour to dark brown #4f3b33. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the brow colour to red brown #7d4f40. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an ultra slim eyebrow pencil, uncapped, with a tiny spoolie on the other end, lying diagonally, petal pink barrel. The visible product colour is ash brown #7a685c. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Waxy brow pencil, dense hatched strokes built up into thick round patches. Colours from left to right: (1) ash brown #7a685c; (2) dark brown #4f3b33; (3) red brown #7d4f40. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Brow and eye area. Panel 1: spoolie combing the brow upward. Panel 2: thin pencil drawing strokes at the brow tail. Panel 3: finished natural brow. Colour ash brown #7a685c. [BLANK] [STYLE]

## lip-liner

- **shade-01** (첫 호수): [LIPS] It is [MODEL]. She wears a soft lip liner defining the contour and lightly shaded inward, matte in beige rose #ad6f68. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip liner and lip colour to rose #a14f5b. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the lip liner and lip colour to brick #8a3f35. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a slim twist-up lip liner pencil, uncapped, lying diagonally, matte rose barrel. The visible product colour is beige rose #ad6f68. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Waxy matte lip pencil, dense strokes built up into thick round patches. Colours from left to right: (1) beige rose #ad6f68; (2) rose #a14f5b; (3) brick #8a3f35. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Lower face. Panel 1: pencil drawing the cupid's bow. Panel 2: pencil drawing the lower lip line. Panel 3: finished defined lips shaded inward. Colour beige rose #ad6f68. [BLANK] [STYLE]

## powder-blush

- **shade-01** (첫 호수): [CHEEK] It is [MODEL]. She wears a soft matte powder blush clearly visible on the apple of the cheek in peach #eda08a. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush colour on the cheek to wild rose #de8791. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush to a very soft cool lilac pink (#dfa2aa leaning pink, never purple), low intensity, fully diffused with no visible edge, a fresh healthy flush that can never look like a bruise. Portrait 4:5. [STYLE]
- **shade-04**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush colour on the cheek to sunlit tan coral #cd8468. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open round powder blush compact with a softly domed powder pan and mirror lid, petal pink case. The visible product colour is peach #eda08a. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 4 thick cosmetic swatches in ONE horizontal row, in 4 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 78 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Fine powder blush, crushed and pressed into thick round mounds. Colours from left to right: (1) peach #eda08a; (2) wild rose #de8791; (3) lilac pink #cda0b5; (4) sunlit tan coral #cd8468. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Cheek in three-quarter view. Panel 1: a fluffy brush touching the apple of the cheek. Panel 2: brush sweeping toward the cheekbone. Panel 3: finished flushed cheek, no brush. Colour peach #eda08a. [BLANK] [STYLE]

## liquid-blush

- **shade-01** (첫 호수): [CHEEK] It is [MODEL]. She wears a sheer dewy liquid blush melting into the skin of the cheek, wearable and fully diffused with no visible edge in rose #df7682. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush colour on the cheek to coral #ec7e68. Same finish and same intensity. Portrait 4:5. [STYLE]
- **shade-03**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush to a soft berry rose (#b85263, a red-pink, never purple), low intensity like shade-01, fully diffused with no visible edge, a fresh healthy flush that can never look like a bruise. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a small rounded frosted glass bottle of liquid blush with a doe-foot cap in white, standing. The visible product colour is rose #df7682. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 3 thick cosmetic swatches in ONE horizontal row, in 3 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Silky liquid blush, thick glossy round puddles. Colours from left to right: (1) rose #df7682; (2) coral #ec7e68; (3) berry #b3506a. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Cheek in three-quarter view. Panel 1: applicator leaving three dots on the cheek. Panel 2: fingertips patting the dots. Panel 3: finished dewy flushed cheek. Colour rose #df7682. [BLANK] [STYLE]

## cheek-balm

- **shade-01** (첫 호수): [CHEEK] It is [MODEL]. She wears a creamy balm blush, a soft natural flush fully diffused with no visible edge in apricot #e68d70. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the blush colour on the cheek to rose #d56f7c. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a small open round pot of cream blush balm with a finger swipe in it, cream-white jar. The visible product colour is apricot #e68d70. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Creamy blush balm, thick soft round smears. Colours from left to right: (1) apricot #e68d70; (2) rose #d56f7c. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Cheek in three-quarter view. Panel 1: a fingertip dabbing balm on the apple of the cheek. Panel 2: fingertip blending outward. Panel 3: finished natural flush. Colour apricot #e68d70. [BLANK] [STYLE]

## powder-glow

- **shade-01** (첫 호수): [CHEEK] It is [MODEL]. She wears a fine pearl powder highlighter glowing on top of the cheekbone in pearl #ecd9cc. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the highlighter tone to rose gold #e3b8a6. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: an open round pressed highlighter compact with a fine pearl powder pan, matte burgundy case with mirror lid. The visible product colour is pearl #ecd9cc. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Fine pearl highlighter powder, crushed and pressed into thick round shimmering mounds. Colours from left to right: (1) pearl #ecd9cc; (2) rose gold #e3b8a6. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Cheek in three-quarter view. Panel 1: a small fan brush on the top of the cheekbone. Panel 2: brush sweeping along the cheekbone. Panel 3: finished glow. Colour pearl #ecd9cc. [BLANK] [STYLE]

## glaze-stick

- **shade-01** (첫 호수): [CHEEK] It is [MODEL]. She wears a glazed wet-look highlighter balm on the cheekbone in clear glaze ivory #efe0d0. [STYLE]
- **shade-02**: Edit of shade-01.png. Keep the same person, crop, pose, light and skin EXACTLY; change ONLY the highlighter tone to pink light #ebc4c0. Same finish and same intensity. Portrait 4:5. [STYLE]
- **cut** (패키지): Square 1:1 product still life on a seamless pale petal pink surface (#f6dedb), the product large and centered with 14 percent padding, soft natural shadow to the lower right: a twist-up highlighter stick, open, translucent balm bullet, stubby petal pink case. The visible product colour is clear glaze ivory #efe0d0. [BLANK] [STYLE]
- **sheet** (발색 시트): Landscape 3:2 top-down macro photograph on plain warm white paper. EXACTLY 2 thick cosmetic swatches in ONE horizontal row, in 2 equal columns, each swatch perfectly centered in its own column, all the same size and shape, each about 70 percent of its column wide and as tall as wide, clear white gaps between them, vertically centered. Translucent glossy highlighter balm, thick round shiny smears. Colours from left to right: (1) clear glaze ivory #efe0d0; (2) pink light #ebc4c0. The colours must match these hex values closely. No labels, no numbers, no product packaging, no hands. [STYLE]
- **steps** (바르는 순서): Wide 2:1 landscape image made of EXACTLY three equal vertical photo panels side by side, separated by thin pure white gaps, same crop, same person and same light in all three so it reads as a sequence. [MODEL]. Cheek in three-quarter view. Panel 1: highlighter stick gliding on the cheekbone. Panel 2: fingertip tapping it. Panel 3: finished glazed cheekbone. Colour clear glaze ivory #efe0d0. [BLANK] [STYLE]
