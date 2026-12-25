(function () {
  var card = document.querySelector('#projects .shop'), foot = document.querySelector('footer');
  if (!card || !foot) return;
  var style = document.createElement('style');
  style.textContent = '.shop{position:relative}' +
    '.cat{position:absolute;top:-20px;right:14px;width:20px;height:20px;pointer-events:none}' +
    '.cat svg{display:block;width:100%;height:100%;overflow:visible;fill:#d98a3d;transform-origin:50% 100%;animation:dance .7s ease-in-out infinite}' +
    '.cat .tail{fill:none;stroke:#d98a3d;stroke-width:2.4;stroke-linecap:round;transform-origin:13px 17px;animation:swish .7s ease-in-out infinite}' +
    '.cat.falling svg{animation:none;transform-origin:50% 50%}' +
    '.cat.loose{pointer-events:auto;cursor:grab;touch-action:none}.cat.loose::before{content:"";position:absolute;inset:-8px}' +
    '.cat.held{cursor:grabbing}.cat.held svg{animation:dangle .5s ease-in-out infinite;transform-origin:50% 0}' +
    '@keyframes dangle{0%,100%{transform:rotate(-14deg) scaleY(1.15)}50%{transform:rotate(14deg) scaleY(1.15)}}' +
    '.shop.active{transform:translateY(-6px) scale(1.02);background:#f3ecdd;border-color:var(--beige);box-shadow:0 12px 28px rgba(140,116,75,.25)}' +
    '@keyframes dance{0%,100%{transform:translateY(0) rotate(-12deg)}25%,75%{transform:translateY(-4px) rotate(0)}50%{transform:translateY(0) rotate(12deg)}}' +
    '@keyframes swish{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(18deg)}}' +
    '@media (prefers-reduced-motion:reduce){.cat svg,.cat .tail{animation:none}}';
  document.head.appendChild(style);
  card.insertAdjacentHTML('afterbegin', '<span class="cat" aria-hidden="true"><svg viewBox="0 0 20 20"><path class="tail" d="M13 17q7 0 4-8"/><path d="M4 1l3 3h5l3-3v7q0 4-4 4.5l2 3.5v4h-2v-2H8v2H6v-4l2-3.500Q4 12 4 8z"/><circle cx="7.500" cy="7.500" r="1.100" fill="#2f2205"/><circle cx="11.500" cy="7.500" r="1.100" fill="#2f2205"/></svg></span>');
  var cat = card.querySelector('.cat'), svg = cat.querySelector('svg');
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fallen = false;
  function floor() { return foot.offsetTop - cat.offsetHeight + 1; }
  function drop() {
    if (fallen) return;
    fallen = true;
    var left = card.offsetLeft + cat.offsetLeft, top = card.offsetTop + cat.offsetTop - 6;
    var x = window.innerWidth > 520 ? 62 : 26;
    document.body.appendChild(cat); /* no longer part of the box, so the box can't drag her */
    cat.classList.add('loose');
    cat.style.right = 'auto';
    cat.style.zIndex = 3;
    cat.style.left = (left + x) + 'px';
    cat.style.top = floor() + 'px';
    if (calm) return;
    var y = top - floor();
    cat.classList.add('falling');
    cat.animate([{ transform: 'translate(' + -x + 'px,' + y + 'px)', easing: 'ease-out' },
      { transform: 'translate(0px,' + (y - 14) + 'px)', offset: .22, easing: 'cubic-bezier(.5,0,1,.6)' },
      { transform: 'translate(0px,0px)' }], { duration: 900 }).onfinish = boom;
    spin(900);
  }
  /* quick turns about her middle for as long as she is in the air */
  function spin(ms) {
    cat.classList.add('falling');
    svg.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + 360 * Math.max(1, Math.round(ms / 300)) + 'deg)' }], { duration: ms })
      .onfinish = function () { cat.classList.remove('falling'); };
  }
  function boom() {
    var b = document.createElement('span');
    b.setAttribute('aria-hidden', 'true');
    b.style.cssText = 'position:absolute;pointer-events:none;z-index:3;width:60px;height:40px;left:' + (cat.offsetLeft + cat.offsetWidth / 2 - 30) + 'px;top:' + (floor() + cat.offsetHeight - 36) + 'px';
    b.innerHTML = '<svg viewBox="0 0 60 40" width="60" height="40" style="overflow:visible">' +
      '<g fill="#d8ccb2"><circle cx="17" cy="33" r="5"/><circle cx="11" cy="35" r="3.500"/><circle cx="43" cy="33" r="5"/><circle cx="49" cy="35" r="3.500"/></g>' +
      '<path d="M14 24L4 19M19 15L13 6M30 12V1M41 15l6-9M46 24l10-5" stroke="#e0a13c" stroke-width="2.400" stroke-linecap="round"/></svg>';
    document.body.appendChild(b);
    b.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: .5 }, { transform: 'scale(1.5)', opacity: 0 }],
      { duration: 550, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { b.remove(); };
  }
  window.addEventListener('resize', function () { if (fallen && !grab) cat.style.top = floor() + 'px'; });
  var grab = null, pause = 0;
  function overBox() {
    var cx = cat.offsetLeft + cat.offsetWidth / 2, feet = cat.offsetTop + cat.offsetHeight;
    return cx > card.offsetLeft - 10 && cx < card.offsetLeft + card.offsetWidth + 10 && feet > card.offsetTop - 60 && feet < card.offsetTop + 14;
  }
  cat.addEventListener('pointerdown', function (e) {
    if (!cat.classList.contains('loose')) return;
    e.preventDefault();
    cat.getAnimations().concat(svg.getAnimations()).forEach(function (a) { if (!a.animationName) { a.onfinish = null; a.cancel(); } });
    cat.classList.remove('falling');
    cat.classList.add('held');
    card.classList.add('active');
    grab = { x: e.pageX - cat.offsetLeft, y: e.pageY - cat.offsetTop };
    cat.setPointerCapture(e.pointerId);
  });
  cat.addEventListener('pointermove', function (e) {
    if (!grab) return;
    cat.style.left = Math.max(0, Math.min(document.documentElement.clientWidth - cat.offsetWidth, e.pageX - grab.x)) + 'px';
    cat.style.top = Math.max(0, e.pageY - grab.y) + 'px';
    cat.classList.toggle('held', !overBox()); /* just above the box she starts dancing */
  });
  function release() {
    if (!grab) return;
    grab = null;
    card.classList.remove('active');
    cat.classList.remove('held');
    if (overBox()) { /* back on top of the box, where she can fall again */
      cat.classList.remove('loose');
      cat.removeAttribute('style');
      card.insertBefore(cat, card.firstChild);
      fallen = false;
      /* 1.5 s pause: the box ignores the pointer, so she is not knocked off straight away */
      card.style.pointerEvents = 'none';
      clearTimeout(pause);
      pause = setTimeout(function () { card.style.pointerEvents = ''; }, 1500);
      return;
    }
    var height = floor() - cat.offsetTop;
    cat.style.top = floor() + 'px';
    if (calm || height < 8) return;
    cat.animate([{ transform: 'translate(0px,' + -height + 'px)' }, { transform: 'translate(0px,0px)' }],
      { duration: Math.min(700, 200 + height), easing: 'cubic-bezier(.5,0,1,.6)' }).onfinish = boom;
    spin(Math.min(700, 200 + height));
  }
  cat.addEventListener('pointerup', release);
  cat.addEventListener('pointercancel', release);
  card.addEventListener('mouseenter', drop);
  card.addEventListener('focus', drop);
})();
