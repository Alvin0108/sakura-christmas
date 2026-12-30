// 可爱版十二生肖：放在页面原脚本之后引入
function zodiacOf(year) {
  const i = ((year - 2020) % 12 + 12) % 12;
  const name = '鼠牛虎兔龙蛇马羊猴鸡狗猪'[i];

  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const e = (x, y, rx, ry, f, a = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${a} ${x} ${y})"/>`;
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const l = (d, s, w = 2.5) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const both = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`; // 左右对称
  const head = f => e(50, 58, 35, 32, f);
  const mouth = (y = 68) => l(`M44 ${y}q3 4 6 0q3 4 6 0`, '#6b4250');
  const nose = (y = 63) => e(50, y, 4, 3, '#6b4250');

  // [脸后面的部分, 脸上的部分]
  const art = [
    // 鼠
    [both(c(22, 30, 17, '#b9b4c9') + c(22, 30, 10, '#f5b8c4')) + head('#cdc8da'),
      e(50, 69, 17, 12, '#fff') + nose() + mouth() + both(l('M28 66L10 63M28 71L12 75', '#8d869e', 1.5))],
    // 牛
    [both(p('M28 33Q12 26 16 10Q26 22 40 27Z', '#f3d58f') + e(14, 45, 13, 8, '#c99573', 20)) + head('#d9a883'),
      p('M42 27q8 14 18 1Z', '#fff3e4') + e(50, 74, 24, 15, '#f7c3b8') + both(e(42, 72, 3, 4, '#a9656a')) + l('M44 82q6 4 12 0', '#a9656a')],
    // 虎
    [both(c(23, 32, 13, '#f5a14a') + c(23, 32, 6, '#fff1dc')) + head('#ffb45c'),
      l('M50 28v11M41 30l3 8M59 30l-3 8', '#8a4a2c', 3.5) + both(l('M17 54l10 3M18 66l9-1', '#8a4a2c', 3.5)) + e(50, 70, 18, 13, '#fff6e8') + nose() + mouth()],
    // 兔
    [both(e(34, 22, 10, 24, '#fff4ee', -10) + e(34, 23, 5, 17, '#f8b9c6', -10)) + head('#fff4ee'),
      nose(65) + mouth(69) + l('M50 66v3', '#6b4250')],
    // 龙
    [both(l('M32 32Q22 22 26 8M26 19L16 14', '#f3cf74', 6) + p('M20 45L4 40L14 55L5 66L22 66Z', '#f3cf74')) + head('#7fd1a8'),
      e(50, 72, 23, 15, '#bfead0') + both(c(42, 68, 2.5, '#4d8a6c') + l('M29 70Q14 72 10 60', '#f3cf74')) + mouth(75)],
    // 蛇
    [e(50, 84, 36, 13, '#8fc46a') + e(50, 78, 27, 10, '#a9d67f') + e(50, 52, 31, 28, '#b7e08b'),
      both(c(42, 61, 1.3, '#4f7a3a')) + mouth(65) + l('M50 72v9l-5 6M50 81l5 6', '#e8637a')],
    // 马
    [both(p('M24 40L24 8L45 30Z', '#d99a6c') + p('M29 32L29 18L38 29Z', '#f8c4b4')) + head('#e0a676'),
      p('M30 32Q40 12 62 20Q72 24 72 36Q60 28 54 40Q50 30 44 42Q40 34 30 32Z', '#7a4a3a') + e(50, 74, 22, 14, '#ffe0c4') + both(e(43, 71, 2.5, 3.5, '#9a6250')) + mouth(78)],
    // 羊
    [c(27, 33, 14, '#fffaf0') + c(43, 25, 16, '#fffaf0') + c(62, 25, 16, '#fffaf0') + c(75, 36, 13, '#fffaf0') +
      both(l('M20 40C4 30 2 56 17 54C24 52 20 43 14 47', '#d9ae68', 5)) + head('#fffaf0') + e(50, 63, 26, 22, '#f6d5bf'),
      nose(65) + mouth(70)],
    // 猴
    [both(c(14, 56, 13, '#a9745a') + c(14, 56, 7, '#f7cfae')) + head('#a9745a') + c(39, 53, 15, '#f9d9bb') + c(61, 53, 15, '#f9d9bb') + e(50, 70, 25, 17, '#f9d9bb'),
      both(c(46, 64, 1.5, '#6b4250')) + mouth(71)],
    // 鸡
    [c(38, 27, 9, '#e85d5d') + c(50, 21, 11, '#e85d5d') + c(63, 27, 9, '#e85d5d') + head('#fff6dc'),
      p('M41 63L50 57L59 63L50 72Z', '#f6a537') + e(50, 78, 5, 8, '#e85d5d')],
    // 狗
    [head('#f0c58c'),
      both(e(18, 48, 11, 23, '#a86f4c', 22)) + e(50, 71, 19, 14, '#fff1dc') + nose(64) + mouth() + e(50, 76, 4.5, 5, '#f08a96')],
    // 猪
    [both(p('M19 45L17 16L43 29Z', '#f39bb0')) + head('#ffbccb'),
      e(50, 68, 17, 12, '#f794aa') + both(e(44, 68, 3, 4.5, '#b65770')) + l('M44 83q6 4 12 0', '#b65770')]
  ][i];

  const face = both(c(37, 52, 4.5, '#2f2135') + c(38.5, 50.5, 1.5, '#fff') + e(25, 63, 6, 4, '#ff7f9977'));

  return {
    name,
    art: `<svg viewBox="0 0 100 100" aria-hidden="true">${art[0]}${face}${art[1]}</svg>`
  };
}
setZodiac(new Date().getFullYear());