// Mike's clothes. Every piece is drawn on the same 200 x 200 cat as mascot.js, whose body runs from x 65 to 135 and y 140 to 195, with the eyes at 73 and 127, 108.
// Each has a shape (outlined, and also drawn in white as the sticker edge) and details on top. Fixed markup only, and no ids.
// Arms move from pose to pose, so an outfit only names its sleeve color and mascot.js draws the sleeve along whichever arm there is.
const INK = '#4A353B', GOLD = '#FFCB4D', RED = '#E9575A', NAVY = '#34456B', WHITE = '#FFFDF8', STRAW = '#EBCB7E';
const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`, ln = (d, c = INK, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`, c = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`, r = (x, y, w, h, f, q = 2, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${more}/>`;
const ink = w => `stroke="${INK}" stroke-width="${w}"`, at = (x, y, a, k, body) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${body}</g>`, each = (list, f) => list.map(f).join('');
const ring = (n, f) => each(Array.from({ length: n }), (_, i) => `<g transform="rotate(${360 / n * i})">${f(i)}</g>`);

// ---- hats: between the ears, or a band that goes behind them ----
const side = body => `<g transform="translate(137 56) rotate(10)">${body}</g>`;
export const HATS = {
  'hat-mugiwara': [p('M38 61Q44 50 72 49H128Q156 50 162 61Q150 73 100 73T38 61z', STRAW) + p('M69 58C68 24 80 17 100 17S132 24 131 58Q100 69 69 58z', STRAW), p('M69.500 47Q100 58 130.500 47L131 58Q100 69 69 58z', '#3F7FB5') + ln('M78 33Q100 41 122 33M52 62Q60 67 74 68M148 62Q140 67 126 68', '#C79A45', 2.4)],
  'hat-nitto': [c(100, 20, 10, WHITE) + p('M62 60C60 32 78 24 100 24S140 32 138 60z', '#D9574F') + p('M57 55Q100 40 143 55L145 69Q100 54 55 69z', WHITE), ln('M80 33l4 9 5-9 5 9 6-9 6 9 5-9 5 9 4-9', WHITE, 3) + ln(each([66, 78, 90, 110, 122, 134], x => `M${x} ${52 - (34 - Math.abs(x - 100)) * .09}v9`), '#D8CFC2', 2)],
  'hat-beret': [p('M54 52C48 28 82 17 112 21S156 42 144 56Q102 44 62 60Q55 59 54 52z', '#6B4C8C') + p('M104 22l3-9h5l-2 9z', '#6B4C8C'), ln('M66 42Q78 30 96 28', '#9A7ABC', 4)],
  'hat-tenugui': [p('M68 39Q100 31 132 39L134 58Q100 50 66 58z', WHITE), ln('M67.500 48Q100 40 132.500 48', '#8FB3CC', 2.4) + ln('M76 38.500v15M84 37v15', '#4E86C6', 3.4)],
  'hat-hachimaki': [p('M150 76L165 63L166 76L169 89L152 84z', WHITE) + p('M43 76Q100 44 157 76L159 88Q100 57 41 88z', WHITE), c(100, 66, 5.500, RED) + c(154, 80, 5, WHITE, ink(3))],
  'hat-amabo': [p('M62 60C58 24 78 17 100 17S142 24 138 60z', '#F7C63C') + p('M42 68Q62 48 100 48T158 68Q150 79 128 72Q100 62 72 72Q50 79 42 68z', '#F7C63C'), ln('M84 24Q78 34 77 46M116 24Q122 34 123 46', '#D99A1E', 2.6) + ln('M56 65Q100 50 144 65', '#FFE28A', 3)],
  'hat-herumetto': [p('M60 60C56 16 144 16 140 60z', '#FFFDF8') + p('M52 60Q100 44 148 60L150 70Q100 55 50 70z', '#FFFDF8') + p('M91 20Q100 16 109 20L111 50Q100 48 89 50z', '#FFFDF8'), ln('M63 50Q100 38 137 50', '#2E9A5A', 5)],
  'hat-kokkubo': [p('M75 60V42C56 41 56 17 77 20C83 8 117 8 123 20C144 17 144 41 125 42V60Q100 50 75 60z', WHITE), ln('M75 47Q100 38 125 47', '#CFC8C0', 2.6) + ln('M88 22v12M100 19v13M112 22v12', '#DDD6CE', 2.6)],
  'hat-futaba': [p('M96.500 58Q98 44 97 38H103Q102 44 103.500 58z', '#7FB36A') + p('M100 40C94 20 74 17 66 26C72 43 88 47 100 40zM100 40C106 20 126 17 134 26C128 43 112 47 100 40z', '#8FC972'), ln('M76 29Q88 32 96 38M124 29Q112 32 104 38', '#5E9A4E', 2.2)],
  'hat-himawari': [side(`<g fill="#F7C63C" stroke-width="2.200">${ring(10, () => '<path d="M0-7Q-7-16 0-23Q7-16 0-7z"/>')}</g>`), side(c(0, 0, 9, '#7A4A2A', ink(2.6)) + each([[-3, -3], [3, -2], [0, 3]], ([x, y]) => c(x, y, 1.3, '#4A2A1A')))],
  'hat-momiji': [side(p('M0-24L6-12L17-15L13-4L24 2L12 6L10 17L1 11L1 22L-2 22L-1 11L-10 17L-12 6L-24 2L-13-4L-17-15L-6-12z', '#E0683C')), side(ln('M0 12V-14M0 8L14-9M0 8L-14-9', '#A83E1E', 2))],
  'hat-kasa': [p('M34 66Q74 46 100 15Q126 46 166 66Q136 76 100 76T34 66z', '#D9B36A'), ln('M100 18L62 70M100 18L82 74M100 18L118 74M100 18L138 70M78 42Q100 50 122 42M58 57Q100 68 142 57', '#AC8440', 2)],
  'hat-kitsune': [at(138, 50, 24, .92, p('M-22-14L-25-35L-7-26H7L25-35L22-14Q20 8 0 18Q-20 8-22-14z', WHITE)), at(138, 50, 24, .92, p('M-20-27l9 6-8 6zM20-27l-9 6 8 6zM0-21q-4 6 0 11q4-5 0-11z', RED) + ln('M-16-9q6-5 10 2M16-9q-6-5-10 2', '#33242A', 2.800) + p('M-3 9h6l-3 4z', '#33242A') + ln('M-19 1l9 2M19 1l-9 2', RED, 2))],
  'hat-mikan': [c(100, 41, 18, '#F59A3C') + p('M100 25Q108 11 122 15Q118 28 100 25z', '#5E9A4E'), ln('M89 34q3-5 8-6', '#FFD08A', 3) + c(100, 25, 2.400, '#3E6A35')],
  'hat-mimiate': ['<path class="m-band" d="M39 100C37 28 163 28 161 100" fill="none" stroke-width="12"/>' + c(37, 106, 17, '#F7B7C6') + c(163, 106, 17, '#F7B7C6'), ln('M39 94C40 31 160 31 161 94', '#F4EFE6', 5) + ln('M28 101q4-7 9-5t8 6M31 112q5 5 11 1M154 101q4-7 9-5t8 6M157 112q5 5 11 1', '#FFDCE4', 3)],
  'hat-kanzashi': [`<g transform="translate(137 54)">${ring(6, () => c(0, -11, 7.5, '#C8455A'))}${c(0, 0, 8, '#F7E3BC')}</g>` + p('M150 62h5v22h-5zM159 58h5v18h-5z', '#F4A9BC'), `<g transform="translate(137 54)">${ring(6, () => c(0, -10, 2.600, '#F08FA0'))}${c(0, 0, 3.600, GOLD)}</g>` + ln('M150 69h5M150 76h5M159 65h5M159 71h5', '#C8455A', 2)],
  'hat-oni': [p('M70 60L76 27L93 52zM130 60L124 27L107 52z', GOLD) + p('M58 62Q66 46 78 54Q86 42 96 51Q104 42 112 51Q122 44 128 55Q138 48 142 62Q130 70 122 63Q112 69 104 62Q96 69 88 62Q78 70 72 63Q64 69 58 62z', '#8A4A2E'), ln('M75 41l8 4M73 50l12 3M125 41l-8 4M127 50l-12 3', '#B97A1E', 3)],
  'hat-densha': [r(63, 24, 74, 30, '#2E9A5A', 8) + p('M60 52Q100 44 140 52L142 62Q100 52 58 62z', '#6B4632'), r(65, 42, 70, 5, '#fff', 0) + each([71, 85, 99, 113], x => r(x, 29, 10, 10, '#CDEBF6', 2, ink(2))) + c(131, 40, 2.600, GOLD) + ln('M92 24l6-5h6l6 5', INK, 2.400)],
};

// ---- outfits ----
const SHORT = 'M64 182Q59 142 100 140Q141 142 136 182Q118 189 100 186Q82 189 64 182z', LONG = 'M61 190Q57 142 100 140Q143 142 139 190Q120 197 100 194Q80 197 61 190z';
// Japanese clothes close left over right, which looks like a "y" from the front. The other way round is only for funerals.
const wrap = (band, w = 7) => ln('M80 147L99 166', INK, w + 4) + ln('M80 147L99 166', band, w) + ln('M121 147L90 180', INK, w + 4) + ln('M121 147L90 180', band, w);
const sash = (f, y = 168, k = '#fff3') => p(`M63.500 ${y}Q100 ${y + 7} 136.500 ${y}L137 ${y + 12}Q100 ${y + 19} 63 ${y + 12}z`, f, ink(3)) + ln(`M66 ${y + 7}Q100 ${y + 13} 134 ${y + 7}`, k, 2);
const buttons = (y0, n, x = 100, gap = 8) => each(Array.from({ length: n }), (_, i) => c(x, y0 + i * gap, 2.600, GOLD, ink(1.400)));
const lapels = (f, shirt = '#fff') => p('M86 145L100 168L114 145z', shirt, ink(2.400)) + p('M84 144L100 168L88 164L78 150zM116 144L100 168L112 164L122 150z', f, ink(2.400));
const flower = (x, y, k, f) => at(x, y, 0, k, ring(5, () => c(0, -4, 3.400, f)) + c(0, 0, 2.200, '#FFF3C4'));
export const OUTFITS = {
  'wear-ekiin': { shape: p(SHORT, NAVY), detail: lapels('#40547F') + ln('M100 168V186', '#22304E', 2.400) + buttons(172, 2, 94, 8) + buttons(172, 2, 106, 8) + ln('M70 158l10 2M130 158l-10 2', GOLD, 3), sleeve: NAVY },
  'wear-natsufuku': { shape: p(SHORT, '#F7FBFC'), detail: p('M88 144L100 158L112 144L118 152L108 162L100 158L92 162L82 152z', '#F7FBFC', ink(2.400)) + ln('M100 160V186', '#C6D4DA', 2.400) + r(110, 165, 13, 11, '#F7FBFC', 2, ink(2)) + ln('M110 169h13', INK, 2) + ln('M68 160l10 2M132 160l-10 2', NAVY, 3.400), sleeve: '#F7FBFC' },
  'wear-kappogi': { shape: p(LONG, WHITE), detail: p('M84 146Q100 166 116 146L113 144Q100 152 87 144z', '#E3EDF2', ink(2.400)) + r(85, 170, 30, 14, WHITE, 4, ink(2.400)) + ln('M85 174.500h30', '#C9D5DB', 2), sleeve: WHITE, long: true },
  'wear-epuron': { shape: p('M72 150Q66 166 65 184Q82 191 100 188Q118 191 135 184Q134 166 128 150Q114 158 100 158T72 150z', '#C8553D'), detail: ln('M76 150L70 143M124 150L130 143', '#8E3324', 4) + r(84, 168, 32, 13, '#DE7257', 4, ink(2.400)) + at(100, 174.500, 0, .5, p('M-9 0Q-5-8 4-5L12-9L10 0L12 9L4 5Q-5 8-9 0z', WHITE)) },
  'wear-samue': { shape: p(SHORT, '#4A5F78'), detail: wrap('#3A4C62', 6) + ln('M74 160v22M126 164v18', '#62789A', 1.800) + ln('M90 180l-7 5M90 180l-2 8', '#2C3A4C', 3), sleeve: '#4A5F78' },
  'wear-happi': { shape: p(SHORT, '#3E6FB0'), detail: p('M84 144L94 187H106L116 144L108 148L100 158L92 148z', '#3E6FB0') + ln('M84 145L94 186M116 145L106 186', INK, 10) + ln('M84 145L94 186M116 145L106 186', WHITE, 6) + ln('M66 178Q74 181 86 182M134 178Q126 181 114 182', WHITE, 3.400) + ln('M88 156l3 10M112 156l-3 10', RED, 3), sleeve: '#3E6FB0' },
  'wear-yukata-asagao': { shape: p(LONG, '#F4F7FB'), detail: each([[72, 160, '#6E7FD8'], [127, 158, '#C86AA8'], [75, 186, '#C86AA8'], [122, 187, '#6E7FD8'], [103, 158, '#6E7FD8']], ([x, y, f]) => flower(x, y, .86, f)) + wrap('#DCE6F2', 5) + sash('#C8455A'), sleeve: '#F4F7FB', long: true },
  'wear-yukata-shima': { shape: p(LONG, '#2F4468'), detail: ln('M70 160Q68 174 68 190M78 152v40M125 154Q127 172 127 192M133 162q1 12 1 28M112 160v32', '#8FA8CC', 1.800) + wrap('#22324F', 5) + sash('#D9B36A', 169, '#A8823A'), sleeve: '#2F4468', long: true },
  'wear-hanten': { shape: p('M60 184Q54 144 100 139Q146 144 140 184Q118 192 100 189Q82 192 60 184z', '#9C3F4A'), detail: ln('M68 158l9 9M68 170l12 12M76 152l12 13M132 158l-9 9M132 170l-12 12M124 152l-12 13M68 167l9-9M68 182l12-12M132 167l-9-9M132 182l-12-12', '#C9707A', 2) + ln('M83 145L92 188M117 145L108 188', INK, 12) + ln('M83 145L92 188M117 145L108 188', '#33303C', 8) + ln('M92 169Q100 176 108 169M98 172l-3 9M102 172l3 9', WHITE, 2.800), sleeve: '#9C3F4A' },
  'wear-haori': { shape: p(LONG, '#4B4658'), detail: p('M86 146L94 191H106L114 146L100 158z', '#B9B4C2', ink(2.400)) + ln('M89 147L99 160L111 147', WHITE, 4) + ln('M96 172Q100 178 104 172', WHITE, 3.400) + c(100, 176, 3, WHITE, ink(1.600)) + c(73, 163, 3.400, WHITE) + c(127, 163, 3.400, WHITE), sleeve: '#4B4658', long: true },
  'wear-amagappa': { shape: p('M58 188Q54 142 100 139Q146 142 142 188Q120 195 100 192Q80 195 58 188z', '#F7C63C'), detail: ln('M100 150V191', '#C98F1A', 2.600) + buttons(163, 3, 105, 9) + ln('M70 174l11 2M130 174l-11 2', '#C98F1A', 3) + p('M78 147Q100 164 122 147L116 143Q100 152 84 143z', '#FFDB6E', ink(2.400)), sleeve: '#F7C63C', long: true },
  'wear-tsunagi': { shape: p(SHORT, '#E8882B'), detail: p('M86 145L100 158L114 145L119 152L106 164L100 158L94 164L81 152z', '#F2A24E', ink(2.400)) + ln('M100 160V186', '#F7E3BC', 3) + r(72, 163, 14, 10, '#F2A24E', 2, ink(2)) + ln('M66 178Q100 186 134 178', '#FFF3C4', 4), sleeve: '#E8882B' },
  'wear-seta': { shape: p(SHORT, '#5B8F6E'), detail: ln('M66 168l6-5 6 6 6-5 6 6 6-5 6 6 6-5 6 6 6-5 6 6 6-5 2 2', WHITE, 3) + ln('M67 176Q100 184 133 176', '#F2C14E', 3) + p('M82 146Q100 162 118 146L115 142Q100 152 85 142z', '#467A5A', ink(2.400)), sleeve: '#5B8F6E' },
  'wear-paka': { shape: p(SHORT, '#8C95A6'), detail: p('M76 148Q100 170 124 148L118 142Q100 154 82 142z', '#A6AEBD', ink(2.400)) + ln('M93 160v12M107 160v12', WHITE, 2.600) + p('M82 174H118L122 185Q100 189 78 185z', '#7A8396', ink(2.400)), sleeve: '#8C95A6' },
  'wear-borda': { shape: p(SHORT, WHITE), detail: ln('M69 157Q100 166 131 157M66 166Q100 175 134 166M65 175Q100 184 135 175', '#3E6FB0', 4) + ln('M84 147Q100 158 116 147', INK, 2.400), sleeve: WHITE },
  'wear-kadigan': { shape: p(SHORT, '#E0B45C'), detail: p('M85 145L100 172L115 145z', WHITE, ink(2.400)) + ln('M100 172V186', '#A87E2A', 2.400) + each([174, 181], y => c(104, y, 2.200, '#7A5A1E')) + r(71, 170, 15, 10, '#E8C47A', 3, ink(2)) + r(115, 170, 15, 10, '#E8C47A', 3, ink(2)), sleeve: '#E0B45C' },
};

// ---- glasses ----
const lens = (shape, frame, glass, o = .28) => `<g stroke="${frame}" stroke-width="4" fill="none">${shape}</g>`.replace('fill="none"', `fill="${glass}" fill-opacity="${o}"`), arms = (f, y = 104) => ln(`M55 ${y}L42 ${y - 6}M145 ${y}L158 ${y - 6}`, f, 4), bridge = (f, y = 104) => ln(`M90 ${y}Q100 ${y - 7} 110 ${y}`, f, 4), both = f => f(73) + f(127);
export const GLASSES = {
  'megane-maru': both(x => lens(`<circle cx="${x}" cy="107" r="17.500"/>`, '#7A4A2E', '#DFF3FA')) + bridge('#7A4A2E') + arms('#7A4A2E'),
  'megane-shikaku': both(x => lens(`<rect x="${x - 18}" y="93" width="36" height="28" rx="7"/>`, '#2F3A55', '#DFF3FA')) + bridge('#2F3A55') + arms('#2F3A55'),
  'megane-sangurasu': both(x => lens(`<path d="M${x - 19} 94H${x + 19}Q${x + 20} 124 ${x} 124T${x - 19} 94z"/>`, '#33242A', '#2A2A3C', .5)) + ln('M90 97h20', '#33242A', 4.500) + arms('#33242A', 98) + ln('M61 99l7 9M115 99l7 9', '#fff8', 3),
  'megane-hoshi': both(x => lens(`<path transform="translate(${x} 108)" d="M0-23L6.500-9L21-7L10.500 3.500L13 18.500L0 11L-13 18.500L-10.500 3.500L-21-7L-6.500-9z"/>`, '#E8A11E', '#FFF3C4', .35)) + bridge('#E8A11E', 103) + ln('M53 102L42 98M147 102L158 98', '#E8A11E', 4),
  'megane-heart': both(x => lens(`<path transform="translate(${x} 106)" d="M0 19C-14 10-21 2-20-6C-19-16-5-17 0-7C5-17 19-16 20-6C21 2 14 10 0 19z"/>`, '#D9546E', '#FFD3DC', .35)) + bridge('#D9546E', 102) + ln('M53 101L42 98M147 101L158 98', '#D9546E', 4),
  'megane-rogan': both(x => lens(`<path d="M${x - 17} 112H${x + 17}Q${x + 15} 127 ${x} 127T${x - 17} 112z"/>`, '#A8782E', '#FFFDF0', .4)) + ln('M90 114Q100 107 110 114', '#A8782E', 3.600) + ln('M56 112L43 104M144 112L157 104', '#A8782E', 3.600),
  'megane-monokuru': lens('<circle cx="127" cy="107" r="18"/>', '#C98F1A', '#FFFDF0', .3) + ln('M143 116Q154 130 148 146', '#C98F1A', 2.600),
};

// ---- around the neck, in place of the collar and bell ----
const muffler = (a, b, tail) => [p('M112 152L128 186Q121 193 110 190L100 156z', tail) + p('M62 142Q100 159 138 142L141 157Q100 176 59 157z', a), b];
const cord = f => ln('M68 148Q84 158 100 161Q116 158 132 148', INK, 7) + ln('M68 148Q84 158 100 161Q116 158 132 148', f, 3.600);
export const NECKS = {
  'neck-mafura': muffler('#4E86C6', ln('M74 147l-3 15M86 151l-2 16M100 153v16M114 151l2 16M126 147l3 15', '#fff', 3.400) + ln('M107 176l14-4M110 184l13-4', '#fff', 3.400), '#3E6FA8'),
  'neck-tenugui': [p('M70 143Q100 160 130 143L133 155Q100 172 67 155z', WHITE) + p('M98 160L86 182L99 184L102 166L112 183L124 177L106 159z', WHITE), ln('M75 148l-1 9M82 151l-1 9M118 151l1 9M125 148l1 9M91 176l9 2M112 176l7-4', '#4E86C6', 3) + c(102, 161, 5, WHITE, ink(2.600))],
  'neck-nekutai': [p('M95 158H105L103 166L109 183L100 190L91 183L97 166z', '#B8342F') + p('M80 145L100 160L120 145L124 154L108 167L100 160L92 167L76 154z', '#fff'), ln('M95 176l8-6M96 184l9-7', '#F2C14E', 2.600)],
  'neck-chonekutai': [p('M100 161L80 150Q75 161 80 172zM100 161L120 150Q125 161 120 172z', '#3E5E9C') + p('M95 155h10v12H95z', '#3E5E9C'), each([[85, 158], [87, 165], [115, 158], [113, 165]], ([x, y]) => c(x, y, 1.700, '#fff'))],
  'neck-bandana': [p('M62 143Q100 160 138 143L137 152Q118 162 100 185Q82 162 63 152z', '#C9414B'), each([[78, 154], [92, 160], [108, 160], [122, 154], [100, 170], [90, 169], [110, 169]], ([x, y]) => c(x, y, 1.900, '#fff'))],
  'neck-osuzu': [p('M66 144Q100 159 134 144L133 154Q100 169 67 154z', RED) + c(100, 171, 12, GOLD), ln('M76 149l6 6M88 153l6 6M106 159l6-6M118 155l6-6', '#fff', 3) + ln('M89 170h22M100 173v6', INK, 2.800) + ln('M92 166q2-4 6-5', '#FFF0B8', 2.600)],
  'neck-omamori': [p('M91 166H109L113 172V190H87V172z', '#5E7FC0'), cord('#F4EFE6') + r(94, 172, 12, 15, '#FFF6DE', 1) + ln('M97 176h6M97 180h6M97 184h4', '#B8342F', 1.600) + c(100, 166, 2.800, '#fff', ink(1.400))],
  'neck-hanawa': [each([[68, 149], [78, 156], [89, 161], [100, 163], [111, 161], [122, 156], [132, 149]], ([x, y], i) => c(x, y, 7.500, ['#F4A9BC', '#FFE08A', '#fff'][i % 3])), each([[68, 149], [78, 156], [89, 161], [100, 163], [111, 161], [122, 156], [132, 149]], ([x, y]) => c(x, y, 2.600, '#E8882B'))],
};

// ---- bags: behind the cat, a strap under the scarf, and the bag itself on top ----
const strap = (f, d = 'M73 149Q98 158 130 176') => ln(d, INK, 8.500) + ln(d, f, 4.800), pair = f => strap(f, 'M77 146Q70 164 73 181') + strap(f, 'M123 146Q130 164 127 181');
export const BAGS = {
  'bag-shasho': { strap: strap('#7A4A2A'), shape: p('M113 168H144Q147 168 147 171V187Q147 191 143 191H116Q112 191 112 187V171Q112 168 113 168z', '#96603A'), detail: p('M112 169H147V177Q130 184 112 177z', '#A8703F', ink(2.400)) + r(126, 177, 7, 6, GOLD, 1, ink(1.800)) },
  'bag-tote': { strap: strap('#F2E3C0'), shape: p('M113 166H145L148 191H110z', '#F7EFDC'), detail: r(119, 173, 20, 10, '#2E9A5A', 3, ink(1.800)) + ln('M122 177h4M128 177h4', '#fff', 3) + c(123, 184, 1.800, INK) + c(135, 184, 1.800, INK) },
  'bag-randoseru': { behind: p('M50 158Q48 142 64 142H136Q152 142 150 158V182Q150 190 142 190H58Q50 190 50 182z', '#B5733A'), strap: pair('#96592A'), shape: '', detail: '' },
  'bag-ryukku': { behind: p('M50 166Q46 138 72 138H128Q154 138 150 166L152 184Q151 192 142 192H58Q49 192 48 184z', '#4E8A6A') + p('M143 166Q158 166 157 178T145 189z', '#3E6F55') + p('M57 166Q42 166 43 178T55 189z', '#3E6F55'), strap: pair('#F2C14E'), shape: '', detail: '' },
  'bag-furoshiki': { behind: c(151, 154, 21, '#3E7A55') + ln('M146 142q10-4 14 5q0 8-8 8q-5-1-4-6M158 166q6-4 5-10M168 150q-5 0-5 5', '#F4F7EE', 2.600), strap: '', shape: p('M70 145Q100 168 130 145L133 156Q100 177 67 156z', '#3E7A55') + p('M100 162L86 176L98 178L102 168L114 177L122 168z', '#3E7A55'), detail: ln('M78 153q4 1 5 5M122 153q-4 1-5 5', '#F4F7EE', 2.400) + c(101, 164, 5.500, '#3E7A55', ink(2.600)) },
  'bag-kamera': { strap: strap('#33343C', 'M76 147L90 170') + strap('#33343C', 'M124 147L110 170'), shape: p('M93 167L95 163H105L107 167z', '#4A4A54') + r(83, 167, 34, 20, '#4A4A54', 4), detail: r(83.500, 171, 33, 4, '#8E929A', 0) + c(100, 177, 7.500, '#DCE3E4', ink(2.400)) + c(100, 177, 4, '#3F5F80') + c(98.500, 175.500, 1.300, '#fff') + c(112, 170.500, 1.500, '#F08A3C') },
  'bag-suito': { strap: strap('#E8882B'), shape: r(121, 166, 22, 26, '#6FB3D8', 7) + r(125, 160, 14, 8, WHITE, 3), detail: ln('M122 177h20', '#fff', 3.400) + at(132, 184, 0, .5, p('M-10 4V-3Q-10-7-6-7H8Q12-5 12 4z', '#2E6F94')) },
};
