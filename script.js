const toggle = document.querySelector('button');
const description = document.querySelector('#description');
const scrollLabel = document.querySelector('strong');
const back = document.querySelector('footer a');
const english = description.innerHTML;
toggle.hidden = false;
toggle.onclick = () => {
  const japanese = document.documentElement.lang === 'en';
  document.documentElement.lang = japanese ? 'ja' : 'en';
  toggle.setAttribute('aria-label', japanese ? 'Switch to English' : '日本語に切り替え');
  description.innerHTML = japanese ? 'ウェブサイトとアプリの<br>デザイン・開発を手がけています。' : english;
  scrollLabel.textContent = japanese ? '制作実績へ' : 'Scroll to explore';
  back.textContent = japanese ? 'トップへ ↑' : 'Back to top ↑';
};

// Project a stack of translucent square sheets onto a tilted plane.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
ctx.translate(800, 800);
ctx.rotate(.36);
for (let i = 0; i <= 40; i++) {
  const t = i / 40;
  ctx.save();
  ctx.translate(0, 400 - 800 * t);
  ctx.scale(1, .55);
  ctx.rotate(-.55 + t * 2.65);
  const glass = ctx.createLinearGradient(-400, -250, 400, 300);
  glass.addColorStop(0, '#ffb069ad');
  glass.addColorStop(.23, '#ff581b80');
  glass.addColorStop(.53, '#b91c0566');
  glass.addColorStop(.76, '#ff3c0080');
  glass.addColorStop(1, '#ffbc7499');
  ctx.beginPath();
  ctx.roundRect(-412, -412, 824, 824, 32);
  ctx.fillStyle = glass;
  ctx.fill();
  ctx.strokeStyle = '#942508cc';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.translate(0,-3);
  ctx.strokeStyle = '#ffdbada6';
  ctx.stroke(new Path2D('M -380 407 H 380'));
  ctx.restore();
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  canvas.animate([{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'}],
    {duration:11000, iterations:Infinity, direction:'alternate', easing:'ease-in-out'});
}
