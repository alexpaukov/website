(function () {
  var gate = document.querySelector('.gate'), box = document.querySelector('.login'), little = document.querySelector('.cat');
  if (!gate || !box) return;
  var st = document.createElement('style');
  st.textContent = '.login{overflow:hidden;padding-bottom:0}' +
    '.cop{position:relative;height:92px;margin-top:4px;overflow:hidden}' +
    '.cop .her{position:absolute;left:14px;bottom:0;width:58px;height:70px;transform:translateY(100%);transition:transform .35s cubic-bezier(.2,1.5,.4,1)}' +
    '.cop.up .her{transform:none}' +
    '.cop svg{display:block;width:100%;height:100%;overflow:visible}' +
    '.cop span.say{position:absolute;left:84px;bottom:34px;background:#f3ecdd;color:var(--ink);font-size:13px;font-weight:700;line-height:1.3;padding:8px 12px;border-radius:12px;opacity:0;transition:opacity .2s}' +
    '.cop span.say::before{content:"";position:absolute;left:-5px;bottom:9px;width:10px;height:10px;background:#f3ecdd;transform:rotate(45deg)}' +
    '.cop.up span.say{opacity:1;transition-delay:.3s}' +
    '.cop .cuffs{display:none}.cop.arrest .cuffs{display:inline}' +
    '@media (prefers-reduced-motion:reduce){.cop .her{transition:none}}';
  document.head.appendChild(st);
  box.insertAdjacentHTML('beforeend', '<div class="cop"><div class="her" aria-hidden="true"><svg viewBox="0 -4 20 24">' +
    '<path d="M13 17q7 0 4-8" fill="none" stroke="#d98a3d" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path fill="#d98a3d" d="M4 1l3 3h5l3-3v7q0 4-4 4.5l2 3.5v4h-2v-2H8v2H6v-4l2-3.500Q4 12 4 8z"/>' +
    '<circle cx="7.500" cy="7.500" r="1.100" fill="#2f2205"/><circle cx="11.500" cy="7.500" r="1.100" fill="#2f2205"/>' +
    /* police cap */
    '<path fill="#1f3a68" d="M4 3.500Q3.500-2.500 9.500-2.500T15 3.500z"/><path fill="#122443" d="M3.500 3h12v1.800h-12z"/><circle cx="9.500" cy="0.500" r="1.300" fill="#f2c14e"/>' +
    /* arms, paws and handcuffs, shown after a wrong login */
    '<g class="cuffs"><path d="M7.500 13q-4 1-4.500 3.500M11.500 13q4 1 4.500 3.500" fill="none" stroke="#d98a3d" stroke-width="2.200" stroke-linecap="round"/>' +
    '<g fill="none" stroke="#6d747c" stroke-width="1"><circle cx="3" cy="17" r="2.300"/><circle cx="16" cy="17" r="2.300"/><path d="M5.300 17.500q4.200 2.500 8.400 0" stroke-dasharray="1.400 .8"/></g></g>' +
    '</svg></div><span class="say" role="status">You’re not allowed here!</span></div>');
  var cop = box.querySelector('.cop'), say = cop.querySelector('.say'), jump, timer = 0;
  function calmDown() { cop.classList.remove('arrest'); say.textContent = 'You’re not allowed here!'; }
  box.querySelector('form').addEventListener('submit', function () {
    /* login.js has already checked the details by the time this runs */
    if (box.querySelector('form p').textContent.indexOf('Wrong') !== 0) { calmDown(); return; }
    cop.classList.add('up', 'arrest');
    say.textContent = 'You’re under arrest!';
  });
  gate.addEventListener('click', function () {
    var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    cop.classList.remove('up');
    calmDown();
    little = document.querySelector('.cat');
    if (little && !calm) {
      var down = window.innerHeight - little.getBoundingClientRect().top + 30;
      /* a little hop, then down past the bottom of the screen */
      jump = little.animate([{ transform: 'translate(0px,0px)', opacity: 1, easing: 'ease-out' },
        { transform: 'translate(10px,-34px)', opacity: 1, offset: .3, easing: 'ease-in' },
        { transform: 'translate(24px,' + down + 'px)', opacity: 1, offset: .99 },
        { transform: 'translate(24px,' + down + 'px)', opacity: 0 }], { duration: 750, fill: 'forwards' });
    }
    clearTimeout(timer);
    timer = setTimeout(function () { cop.classList.add('up'); }, calm ? 0 : 800);
  });
  box.addEventListener('close', function () {
    clearTimeout(timer);
    cop.classList.remove('up');
    if (jump) jump.cancel();
  });
})();
