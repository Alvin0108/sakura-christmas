// 右下角生肖挂件：柔和飘动 + 果冻弹跳 + 拖动甩摆
(function () {
  const pet = document.getElementById('sheep');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 停掉旧的 CSS 动画，只让小动物动，气泡文字不再跟着变形
  const style = document.createElement('style');
  style.textContent = '.sheep,.sheep.popping,.sheep.dizzy{animation:none!important}.sheep>svg{transform-origin:50% 90%;overflow:visible}';
  document.head.append(style);

  let s = 0, sv = 0;   // 压扁（正）/ 拉长（负）
  let r = 0, rv = 0;   // 左右倾斜角度
  let y = 0, vy = 0;   // 跳起高度
  let drag = null, moved = false, tilt = 0, wasDizzy = false, last = performance.now();

  pet.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, startX: e.clientX, startY: e.clientY };
    moved = false;
    sv += .05; // 按下去先软一下
  });
  pet.addEventListener('pointermove', e => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 5) moved = true;
    tilt = Math.max(-28, Math.min(28, (drag.x - e.clientX) * 2.2)); // 身体落后于手
    drag.x = e.clientX;
  });
  function release() {
    if (drag && moved) sv += .09;
    drag = null;
    tilt = 0;
  }
  pet.addEventListener('pointerup', release);
  pet.addEventListener('pointercancel', release);
  pet.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    if (calm) return;
    vy = -7.5;   // 起跳
    sv = -.1;    // 起跳时拉长
    rv += Math.random() < .5 ? -3 : 3;
  });

  function frame(now) {
    const dt = Math.min(2, (now - last) / 16.7);
    last = now;

    const dizzy = pet.classList.contains('dizzy');
    if (dizzy && !wasDizzy) { rv += 9; sv += .08; }
    wasDizzy = dizzy;

    // 弹簧：数值越大弹得越紧；0.9 左右的阻尼越接近 1 晃得越久
    sv = (sv - s * .16 * dt) * Math.pow(.88, dt);
    s += sv * dt;
    rv = (rv + (tilt - r) * .08 * dt) * Math.pow(.91, dt);
    r += rv * dt;
    tilt *= Math.pow(.85, dt);

    if (y < 0 || vy < 0) {
      vy += .55 * dt;
      y += vy * dt;
      if (y >= 0) {               // 落地：压扁，再小弹一次
        sv += Math.min(.14, vy * .018);
        y = 0;
        vy = vy > 4 ? -vy * .35 : 0;
      }
    }

    const idle = calm || drag || y < 0 ? 0 : 1;
    const float = Math.sin(now / 650) * 4 * idle;
    const sway = Math.sin(now / 1100) * 3 * idle;
    const breathe = Math.sin(now / 650 + 1.2) * .018 * idle;

    const art = pet.querySelector(':scope > svg'); // 生肖会更换，所以每次重新找
    if (art) art.style.transform =
      `translateY(${y + float}px) rotate(${r + sway}deg) scale(${1 + s + breathe}, ${1 - s - breathe})`;

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();