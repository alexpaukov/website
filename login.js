(function () {
  var nav = document.querySelector('nav');
  if (!nav) return;
  var URL_ = 'https://claude.ai/artifact/9NxXfTmSWo5j4NyUuxmEPn';
  var st = document.createElement('style');
  st.textContent = '.gate{width:40px;height:40px;display:flex;align-items:center;justify-content:center;padding:0;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);cursor:pointer;transition:transform .25s,box-shadow .25s,background-color .4s,border-color .4s}' +
    '.gate:hover,.gate:focus-visible{transform:translateY(-6px) scale(1.02);background:#f3ecdd;border-color:var(--beige);box-shadow:0 12px 28px rgba(140,116,75,.25)}' +
    '.login{margin:auto;border:1px solid var(--line);border-radius:12px;padding:24px;width:min(300px,calc(100% - 32px));color:var(--ink)}' +
    '.login::backdrop{background:rgba(47,54,4,.35)}' +
    '.login form{display:flex;flex-direction:column;gap:12px}' +
    '.login input,.login button,.login a.go{font:inherit;font-size:16px;padding:10px 12px;border-radius:8px;border:1px solid var(--line);text-align:left}' +
    '.login button,.login a.go{text-align:center;cursor:pointer;text-decoration:none;background:var(--beige);border-color:var(--beige);color:#fff}' +
    '.login button.close{background:none;color:var(--soft);border-color:var(--line)}' +
    '.login p{font-size:14px;color:var(--soft);min-height:1.4em}' +
    '@media (prefers-reduced-motion:reduce){.gate{transition:none}.gate:hover{transform:none}}';
  document.head.appendChild(st);
  nav.insertAdjacentHTML('beforeend', '<button type="button" class="gate" aria-label="Log in"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="14" height="14" rx="5"/></svg></button>');
  document.body.insertAdjacentHTML('beforeend', '<dialog class="login" aria-label="Log in"><form><input name="u" placeholder="username" aria-label="Username" autocomplete="username" autocapitalize="none" required><input name="p" type="password" placeholder="password" aria-label="Password" autocomplete="current-password" required><button type="submit">log in</button><button type="button" class="close">close</button><p role="status"></p></form></dialog>');
  var box = document.querySelector('.login'), form = box.querySelector('form'), msg = box.querySelector('p');
  nav.querySelector('.gate').addEventListener('click', function () { form.reset(); msg.textContent = ''; box.showModal(); });
  box.querySelector('.close').addEventListener('click', function () { box.close(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var u = form.u.value.trim().toLowerCase(), p = form.p.value.normalize('NFC');
    /* a front door only: anyone can read this file, the books are protected by the Claude sign-in */
    if (u === 'alex' && p === '\u013e\u0165\u0161\u00ed') {
      msg.innerHTML = '<a class="go" href="' + URL_ + '" target="_blank" rel="noopener">open Business Center</a>';
      window.open(URL_, '_blank', 'noopener');
    } else {
      form.p.value = '';
      msg.textContent = 'Wrong username or password.';
    }
  });
})();
