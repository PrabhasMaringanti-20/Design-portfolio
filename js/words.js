'use strict';
/* ============================================================================
   THE MOVING WORDS: "designer", "developer"... and the big rows in the quote list

   Which word moves in which way is chosen in content.js (play: 'design').
   How each movement looks, its colours and its speed are in css/words.css.

     design    a crop frame stretches the letters
     code      the word is selected, scrambles into code, gets an error, gets fixed
     draw      the letters turn into outlines, then fill with ink
     print     paper unrolls behind the word and the colours slide into place
     animate   a playhead runs along a timeline and each letter jumps
   ============================================================================ */
const Words = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const CODE = '{}<>/=;()[]#*+01';

  /* the extra lines drawn around the word, one set for each movement */
  const KIT = {
    design: () => `<span class="crop"><i></i><i></i><i></i><i></i><b></b><b></b>
      <span class="cur"><svg viewBox="0 0 24 24"><path d="M3 2l17 8-7.500 2.500L10 20z" fill="#d11453" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/></svg><em>${SITE.details.firstName}</em></span></span>`,
    code: () => `<span class="caret"></span>
      <svg class="wave" viewBox="0 0 400 12" preserveAspectRatio="none"><path d="M0 6${'q5-8 10 0t10 0'.repeat(20)}"/></svg>
      <span class="fixed"></span><em class="note bad">1 error</em><em class="note good">0 errors</em>`,
    draw: () => `<svg class="path" viewBox="0 0 600 70">
      <path class="line" pathLength="1" d="M8 44C90-14 150 84 240 40S390 4 440 40s100 18 150-22"/>
      <g class="handle"><path d="M176 62 304 18"/><rect x="233" y="33" width="14" height="14"/><circle cx="176" cy="62" r="6"/><circle cx="304" cy="18" r="6"/></g>
      <rect class="tip" x="-9" y="-9" width="18" height="18"/></svg>`,
    print: () => '<span class="paper"></span><span class="marks"><i></i><i></i><i></i><i></i></span>',
    animate: () => '<span class="time"><i></i><i></i><i></i><i></i><b></b></span>',
  };

  /* split a word into letters so each one can move by itself */
  const letters = (text, hidden = false) => {
    const w = document.createElement('span'), all = [...text];
    w.className = 'w';
    w.style.setProperty('--n', all.length);
    w.innerHTML = all.map((c, i) => `<span class="${hidden ? 'dn' : ''}" style="--i:${i}">${c === '&' ? '&amp;' : c}</span>`).join('');
    return w;
  };

  const stop = box => {
    clearInterval(box._t);
    clearTimeout(box._s);
    box.querySelectorAll('.w > span[data-c]').forEach(s => { s.textContent = s.dataset.c; s.style.width = ''; s.removeAttribute('data-c'); });
    box.classList.remove('in');
  };

  /* start a movement. box holds .w (the letters) and .kit (the extra lines) */
  const play = (box, how) => {
    stop(box);
    box.dataset.play = how;
    box.querySelector('.kit').innerHTML = (KIT[how] || KIT.design)();
    box.offsetWidth;
    box.classList.add('in');
    if (how !== 'code' || calm) return;
    // letters scramble, then settle from left to right
    box._s = setTimeout(() => {
      const list = [...box.querySelectorAll('.w:last-of-type > span')].filter(s => s.textContent.trim());
      const widths = list.map(s => s.getBoundingClientRect().width);
      list.forEach((s, i) => { s.dataset.c = s.textContent; s.style.width = widths[i] + 'px'; });
      let step = 0;
      box._t = setInterval(() => {
        if (document.body.classList.contains('still') && box.closest('.say')) return;
        step++;
        list.forEach((s, i) => { s.textContent = step > 5 + i * 1.6 ? s.dataset.c : CODE[(step * 7 + i * 5) % CODE.length]; });
        if (step > 7 + list.length * 1.6) { const on = box.classList.contains('in'); stop(box); if (on) box.classList.add('in'); }
      }, 50);
    }, 900);
  };

  return { letters, play, stop };
})();
