(function () {
  var gate = document.querySelector('.gate');
  if (!gate) return;
  var LINE = 'I don\u2019t let strangers in, sorry.';
  var st = document.createElement('style');
  st.textContent = '.peek{position:fixed;inset:0;overflow:hidden;z-index:20;pointer-events:none;visibility:hidden}' +
    '.peek.on{visibility:visible}' +
    /* her middle sits near the screen corner, so her lower half is off the page */
    '.peek .big{position:absolute;right:0;bottom:0;transform-origin:50% 68%}' +
    '.peek .big svg{display:block;width:100%;height:100%;overflow:visible;fill:#d98a3d}' +
    '.peek .big .tail{fill:none;stroke:#d98a3d;stroke-width:2.4;stroke-linecap:round}' +
    '.peek p{position:absolute;width:max-content;max-width:calc(100vw - 32px);background:#fff;border:0;box-shadow:0 6px 22px rgba(47,54,4,.16);border-radius:18px;padding:14px 30px;font:600 18px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink);text-align:left}' +
    '.peek p::after{content:"";position:absolute;right:-9px;top:50%;margin-top:-7px;width:14px;height:14px;background:#fff;transform:rotate(45deg)}' +
    '.peek p i{font-style:normal;visibility:hidden}' +
    '@media (max-width:700px){.peek p{width:calc(100vw - 32px);right:16px!important;padding:12px 16px}.peek p::after{display:none}}';
  document.head.appendChild(st);
  document.body.insertAdjacentHTML('beforeend', '<div class="peek" aria-hidden="true"><p></p><div class="big">' + "<svg viewBox=\"0 0 20 20\"><path class=\"tail\" d=\"M13 17q7 0 4-8\"/><path d=\"M4 1l3 3h5l3-3v7q0 4-4 4.5l2 3.5v4h-2v-2H8v2H6v-4l2-3.500Q4 12 4 8z\"/><circle cx=\"7.500\" cy=\"7.500\" r=\"1.100\" fill=\"#2f2205\"/><circle cx=\"11.500\" cy=\"7.500\" r=\"1.100\" fill=\"#2f2205\"/></svg>" + '</div></div>');
  var peek = document.querySelector('.peek'), p = peek.querySelector('p'), big = peek.querySelector('.big'), timer = 0, fly, from, to, shown = false;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function small() { return document.querySelector('.cat'); }
  function fade(out) { var c = small(); if (c) { c.style.transition = 'opacity .2s'; c.style.opacity = out ? 0 : ''; } }
  function show() {
    shown = true;
    var W = document.documentElement.clientWidth, H = window.innerHeight;
    var size = Math.round(Math.sqrt(W * H / 8));
    big.style.width = big.style.height = size + 'px';
    var tx = size * .36, ty = size * .18;
    to = 'translate(' + tx + 'px,' + ty + 'px) rotate(-45deg) scale(1)';
    from = to;
    var c = small();
    if (c) { /* start exactly where the little one is, at her size */
      var r = c.getBoundingClientRect();
      var dx = r.left + r.width / 2 - (W - size * .5 + tx), dy = r.top + r.height * .68 - (H - size * .32 + ty);
      from = 'translate(' + (tx + dx) + 'px,' + (ty + dy) + 'px) rotate(0deg) scale(' + 20 / size + ')';
    }
    p.style.right = Math.round(size * .95) + 'px';
    p.style.bottom = Math.round(size * .28) + 'px';
    if (fly) fly.cancel();
    peek.classList.add('on');
    fade(true);
    big.style.transform = to;
    var ms = calm ? 0 : 650;
    fly = big.animate([{ transform: from }, { transform: to }], { duration: ms, easing: 'cubic-bezier(.45,.1,.3,1.15)' });
    clearInterval(timer);
    var start = Date.now() + ms;
    function type() {
      var n = Math.max(0, Math.min(LINE.length, Math.floor((Date.now() - start) / 2000 * LINE.length)));
      p.style.visibility = Date.now() < start ? 'hidden' : '';
      /* the untyped rest stays invisible so the bubble keeps its size */
      p.innerHTML = LINE.slice(0, n) + '<i>' + LINE.slice(n) + '</i>';
      if (n === LINE.length) clearInterval(timer);
    }
    type();
    timer = setInterval(type, 30);
  }
  function hide() {
    if (!shown) return;
    shown = false;
    clearInterval(timer);
    p.style.visibility = 'hidden';
    if (fly) fly.cancel();
    fly = big.animate([{ transform: to }, { transform: from }], { duration: calm ? 0 : 300, easing: 'ease-in', fill: 'forwards' });
    fly.onfinish = function () { peek.classList.remove('on'); fade(false); };
  }
  gate.addEventListener('mouseenter', show);
  gate.addEventListener('mouseleave', hide);
  gate.addEventListener('click', hide);
})();
