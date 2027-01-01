'use strict';
/* ============================================================================
   THE HOMEPAGE
   Takes everything from content.js and puts it on the page, section by section.
   You don't need to edit this file to change words, pictures, films or links.
   The parts are in the same order as the page.
   ============================================================================ */

/* ---- small helpers ---- */
const onMyComputer = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
const safe = text => { const i = document.createElement('i'); i.textContent = text ?? ''; return i.innerHTML.replace(/"/g, '&quot;'); };
const press = (box, n) => $$('button', box).forEach((b, i) => b.setAttribute('aria-pressed', i === n));
const slideTo = (box, b) => { if (box.scrollWidth > box.clientWidth + 4) box.scrollTo({ left: b.offsetLeft - box.offsetLeft - 24, behavior: calm ? 'auto' : 'smooth' }); };
const isFilm = src => /\.(mp4|webm)$/i.test(src);
const isOutside = link => /^https?:/.test(link);
const coverOf = src => (SITE.films.list.find(f => f.src === src) || {}).cover || '';

/* On your own computer only: a yellow box names any picture or film that can't be found. */
if (onMyComputer) addEventListener('error', e => {
  const el = e.target, src = el.getAttribute && el.getAttribute('src');
  if (!src || !/IMG|VIDEO/.test(el.tagName)) return;
  const box = document.createElement('span');
  box.className = 'lost';
  box.textContent = 'Can’t find ' + src;
  el.replaceWith(box);
}, true);

/* ---- words: fills every data-text="..." in index.html ---- */
$$('[data-text]').forEach(el => {
  const text = el.dataset.text.split('.').reduce((o, k) => o?.[k], SITE) || '';
  el.innerHTML = safe(text).replace(/\*(.+?)\*/g, '<em>$1</em>');
  if (!text) el.hidden = true;
});
/* a section with an empty list, and its menu link, disappear */
$$('[data-needs]').forEach(el => {
  if (SITE[el.dataset.needs].list.length) return;
  el.hidden = true;
  if (el.id) $$(`.top .opt[href="#${el.id}"]`).forEach(a => { a.hidden = true; });
});

/* ---- 3 OPENING ---- */
let paused = calm;
{
  const { roles, wall: tiles, firstLine, secondsPerWord } = SITE.opening;
  const wall = $('.wall'), say = $('.say'), shade = $('.shade'), open = $('.open'), stillButton = $('#still');
  const tall = () => innerHeight > innerWidth;
  const names = roles.map(r => r.word);
  $('#hello').setAttribute('aria-label', `${firstLine} ${names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names.at(-1) : names[0]}.`);

  /* the wall of pictures */
  const picture = src => {
    if (!isFilm(src)) return `<img src="${safe(src)}" alt="" decoding="async">`;
    const cover = coverOf(src);
    return (calm || tall()) && cover ? `<img src="${safe(cover)}" alt="">`
      : `<video src="${safe(src)}" poster="${safe(cover)}" muted loop playsinline autoplay preload="metadata"></video>`;
  };
  wall.innerHTML = tiles.map((t, i) => {
    const two = Array.isArray(t.src);
    const inside = two ? t.src.map(picture).join('')
      : t.phone ? `<picture><source media="(orientation:portrait)" srcset="${safe(t.phone)}"><img src="${safe(t.src)}" alt="" decoding="async"></picture>`
      : picture(t.src);
    return `<div class="cell t-${t.kind}${two ? ' pair' : ''}" style="--x:${i % 5 - 2};--y:${(i / 5 | 0) - 2}">${inside}</div>`;
  }).join('');

  /* scrolling flies into the picture in the middle; the mouse tilts the wall */
  let mx = 0, my = 0, tx = 0, ty = 0, frame = 0;
  const paint = () => {
    frame = 0;
    tx += (mx - tx) * .09;
    ty += (my - ty) * .09;
    const p = calm ? 0 : Math.min(1, Math.max(0, scrollY / (open.offsetHeight - innerHeight)) / .9);
    const t = tall(), away = (1 - p) ** 2, start = t ? .4 : .3, size = start * (1 / start) ** (p ** 1.25);
    wall.style.transform = `translate3d(${(t ? 10 : 20) * away}vw,${(t ? -24 : -6) * away}vh,0) rotateX(${(16 - ty * 5) * away}deg) rotateY(${((t ? -22 : -26) + tx * 9) * away}deg) rotateZ(${7 * away}deg) scale(${size})`;
    const seen = Math.max(0, 1 - p / .3);
    say.style.opacity = seen;
    say.style.visibility = seen ? 'visible' : 'hidden';
    shade.style.opacity = Math.max(0, 1 - p / .55);
    head.classList.toggle('away', p > .2 && scrollY < open.offsetHeight - 90);
    if (Math.abs(mx - tx) + Math.abs(my - ty) > .002 && scrollY < innerHeight * 2) ask();
  };
  const ask = () => { frame ||= requestAnimationFrame(paint); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  if (!calm && matchMedia('(hover:hover)').matches) $('.cam').addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; ask(); });
  paint();

  /* the word changes, and the matching pictures light up */
  const box = $('.fx', say), roll = $('.roll', box);
  let n = 0, onScreen = true, now = Words.letters(roles[0].word + '.');
  roll.append(now);
  Words.play(box, roles[0].play);
  const light = () => $$('.cell', wall).forEach(c => c.classList.toggle('dim', !c.classList.contains('t-' + roles[n].lights)));
  const nextWord = () => {
    if (paused || !onScreen || document.hidden || scrollY > innerHeight * .35) return;
    n = (n + 1) % roles.length;
    Words.stop(box);
    const old = now;
    now = Words.letters(roles[n].word + '.', true);
    roll.append(now);
    now.offsetWidth;
    $$('span', old).forEach(s => s.classList.add('up'));
    $$('span', now).forEach(s => s.classList.remove('dn'));
    light();
    setTimeout(() => { old.remove(); Words.play(box, roles[n].play); }, 620);
  };
  if (!calm) {
    if (roles.length > 1) setInterval(nextWord, secondsPerWord * 1000);
    setTimeout(() => scrollY < innerHeight * .35 && light(), 1200);
  }
  addEventListener('scroll', () => { if (scrollY > innerHeight * .35) $$('.dim', wall).forEach(c => c.classList.remove('dim')); }, { passive: true });

  const films = $$('video', wall);
  new IntersectionObserver(e => { onScreen = e[0].isIntersecting; films.forEach(v => onScreen && !paused ? v.play().catch(() => {}) : v.pause()); }).observe($('.cam'));
  if (calm) stillButton.hidden = true;
  stillButton.onclick = () => {
    paused = !paused;
    document.body.classList.toggle('still', paused);
    stillButton.textContent = paused ? 'Play motion' : 'Pause motion';
    stillButton.setAttribute('aria-pressed', paused);
    films.forEach(v => paused ? v.pause() : v.play().catch(() => {}));
    $$('.strip video').forEach(v => paused ? v.pause() : v._in && v.play().catch(() => {}));
  };
}

/* ---- 4 WEBSITES ---- */
if (SITE.websites.list.length) {
  const list = SITE.websites.list, win = $('.win'), body = $('.body', win), names = $('#names');
  const phone = () => innerWidth <= 760;
  const logo = s => s.logo ? `<img src="${safe(s.logo)}" alt="">` : `<i class="mono">${safe(s.name[0])}</i>`;
  let current = -1, mode = null;
  names.innerHTML = list.map((s, i) => `<button data-s="${i}" aria-pressed="false">${logo(s)}<span>${safe(s.name)}</span></button>`).join('');
  const fit = () => {
    const f = $('iframe', body);
    if (!f) return;
    const width = phone() ? 390 : 1366, size = body.clientWidth / width;
    f.style.cssText = `width:${width}px;height:${Math.ceil(body.clientHeight / size)}px;transform:scale(${size})`;
  };
  const show = i => {
    const s = list[i];
    current = i;
    mode = phone();
    press(names, i);
    $('.abt').innerHTML = `<p><b>${safe(s.name)}</b> ${safe(s.line)}</p><div>${(s.buttons || []).map(b =>
      `<a class="btn ghost" href="${safe(b.link)}"${b.sameTab ? '' : ' target="_blank" rel="noopener"'} aria-label="${safe(b.label)}: ${safe(s.name)}">${safe(b.label)}</a>`).join('')}</div>`;
    if (!s.live) { body.innerHTML = `<img src="${safe(s.picture)}" alt="${safe(s.name)}">`; return; }
    body.innerHTML = `<iframe title="${safe(s.name)}" src="${safe(s.live)}"></iframe><div class="load">${logo(s)}<span>Opening ${safe(s.name)}</span></div>`;
    const cover = $('.load', body), ready = () => { cover.classList.add('off'); setTimeout(() => cover.remove(), 500); };
    $('iframe', body).onload = () => setTimeout(ready, 350);
    setTimeout(ready, 9000);
    fit();
  };
  names.onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.s !== current) { show(+b.dataset.s); slideTo(names, b); } };
  new ResizeObserver(() => { if (current >= 0 && mode !== phone()) show(current); else fit(); }).observe(body);
  new IntersectionObserver(e => { if (e[0].isIntersecting && current < 0) show(0); }, { rootMargin: '500px 0px' }).observe(win);
}

/* ---- the large view ---- */
const big = $('#box2');
let bigList = [], bigAt = 0;
const openBig = (i, list = bigList) => {
  bigList = list;
  bigAt = (i + list.length) % list.length;
  const item = list[bigAt];
  $('.view', big).innerHTML = isFilm(item.src) ? `<video src="${safe(item.src)}" poster="${safe(item.cover)}" controls loop playsinline></video>` : `<img src="${safe(item.src)}" alt="${safe(item.title)}">`;
  $('.bar span', big).textContent = [item.title, item.note].filter(Boolean).join('. ');
  $('video', big)?.play().catch(() => {});
  if (!big.open) big.showModal();
};
big.onclose = () => { if (!big.open) $('.view', big).innerHTML = ''; };
big.onclick = e => {
  const b = e.target.closest('[data-d]');
  if (b) +b.dataset.d ? openBig(bigAt + +b.dataset.d) : big.close();
  else if (e.target === big) big.close();
};
big.onkeydown = e => { if (e.key === 'ArrowRight') openBig(bigAt + 1); if (e.key === 'ArrowLeft') openBig(bigAt - 1); };

/* ---- 5 BRANDS ---- */
if (SITE.brands.list.length) {
  Lab.mount($('#brands'), calm);
  const brands = $$('#brands .brand'), names = $('#bnames');
  names.innerHTML = Lab.B.map(b => `<button aria-pressed="false"><i style="background:${b.bg};box-shadow:inset 0 0 0 7px ${b.bg},inset 0 0 0 20px ${b.ac}"></i><span>${b.name}</span></button>`).join('');
  const go = i => { brands.forEach((b, j) => b.classList.toggle('off', i !== j)); press(names, i); };
  $$('button', names).forEach((b, i) => { b.onclick = () => { go(i); slideTo(names, b); }; });
  go(0);
}

/* ---- 6 REAL LIFE PHOTOS ---- */
$('#wild').innerHTML = SITE.realLife.list.map(p => `<figure><div class="ph"><img src="${safe(p.src)}" alt="${safe(p.title)}" loading="lazy"></div><figcaption>${safe(p.title)}<small>${safe(p.note)}</small></figcaption></figure>`).join('');

/* ---- 7, 8, 10 and 11: the rows of GRAPHICS, POSTERS, ILLUSTRATIONS and FILMS ---- */
{
  let dragged = false;
  const playWhenSeen = new IntersectionObserver(list => list.forEach(e => {
    e.target._in = e.isIntersecting;
    e.isIntersecting && !paused ? e.target.play().catch(() => {}) : e.target.pause();
  }), { threshold: .35 });
  $$('.strip').forEach(row => {
    const list = SITE[row.dataset.list].list;
    row.innerHTML = list.map((p, i) => `<button class="tile" data-i="${i}"><span class="art">${isFilm(p.src)
      ? `<video src="${safe(p.src)}" poster="${safe(p.cover)}" muted loop playsinline preload="${p.cover ? 'none' : 'metadata'}"></video>`
      : `<img src="${safe(p.src)}" alt="" loading="lazy" decoding="async">`}</span><span class="cap">${safe(p.title)}<small>${safe(p.note)}</small></span></button>`).join('');
    $$('video', row).forEach(v => playWhenSeen.observe(v));
    row.onclick = e => { const b = e.target.closest('.tile'); if (b && !dragged) openBig(+b.dataset.i, list); };
    /* drag with the mouse */
    let from = null;
    row.onpointerdown = e => { dragged = false; if (e.pointerType === 'mouse' && !e.button) from = { x: e.clientX, left: row.scrollLeft }; };
    addEventListener('pointermove', e => {
      if (!from) return;
      if (Math.abs(e.clientX - from.x) > 6) { dragged = true; row.classList.add('drag'); }
      row.scrollLeft = from.left - (e.clientX - from.x);
    });
    addEventListener('pointerup', () => { from = null; row.classList.remove('drag'); setTimeout(() => { dragged = false; }); });
    row.ondragstart = e => e.preventDefault();
    /* arrows */
    const arrows = $$('.ar', row.previousElementSibling);
    const update = () => {
      const more = row.scrollWidth > row.clientWidth + 4;
      arrows.forEach(a => { a.hidden = !more; });
      arrows[0].disabled = row.scrollLeft < 8;
      arrows[1].disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
    };
    row.onscroll = update;
    new ResizeObserver(update).observe(row);
    arrows.forEach(a => { a.onclick = () => row.scrollBy({ left: a.dataset.go * ($('.tile', row).offsetWidth * 1.15), behavior: calm ? 'auto' : 'smooth' }); });
  });
}

/* ---- 9 POSTER MAKER ---- */
{
  const example = SITE.posterMaker.example, made = $('#made'), swatches = $('.sw');
  const inks = ['Navy', 'Wine', 'Sand', 'Forest', 'Black', 'Brown', 'Stone', 'Plum'];
  const poster = { n: example, i: 5, art: 4, pal: 2, l: '', r: '' };
  const draw = () => { made.innerHTML = Poster.draw(poster); };
  $('#pn').value = example;
  swatches.innerHTML = Poster.PAL.map((p, i) => `<button type="button" style="--b:${p[0]}" aria-label="${inks[i] || 'Colour ' + (i + 1)}" aria-pressed="${i === poster.pal}"></button>`).join('');
  $$('button', swatches).forEach((b, i) => { b.onclick = () => { poster.pal = i; press(swatches, i); draw(); }; });
  $('#pn').oninput = e => { poster.n = e.target.value.trim() || example; draw(); };
  $('#redraw').onclick = () => { poster.art = (poster.art + 1) % Poster.ART.length; poster.i = 1 + Math.floor(Math.random() * 900); draw(); };
  draw();
  /* save as a 1200 x 1600 picture */
  $('#save').onclick = async () => {
    const W = 1200, H = 1600, c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = W;
    c.height = H;
    const [paper, ink] = Poster.PAL[poster.pal], g = $('svg', made).cloneNode(true), im = new Image;
    Object.entries({ xmlns: 'http://www.w3.org/2000/svg', width: W, height: H, style: 'color:' + ink }).forEach(a => g.setAttribute(...a));
    im.src = 'data:image/svg+xml,' + encodeURIComponent(g.outerHTML);
    await im.decode();
    x.fillStyle = paper;
    x.fillRect(0, 0, W, H);
    x.drawImage(im, 0, 0);
    const size = parseFloat($('.po', made).style.getPropertyValue('--fs')) * W / 100, words = poster.n.split(/\s+/);
    const font = italic => `${italic ? 'italic ' : ''}400 ${size}px News`;
    await Promise.all([document.fonts.load(font(0)), document.fonts.load(font(1))]);
    x.fillStyle = ink;
    x.textBaseline = 'alphabetic';
    let X = W * .07, Y = H * .06 + size * .8;
    words.forEach((t, i) => {
      x.font = font(words.length > 1 && i === words.length - 1);
      const m = x.measureText(t).width;
      if (X > W * .07 && X + m > W * .93) { X = W * .07; Y += size * 1.03; }
      x.fillText(t, X, Y);
      X += m + size * .24;
    });
    const a = document.createElement('a');
    a.download = 'poster.png';
    a.href = c.toDataURL('image/png');
    a.click();
  };
}

/* ---- 12 QUOTE, and the same choices in the contact form ---- */
const needs = () => $$('#need button').filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent);
{
  const { list, add, added } = SITE.quote, me = safe(SITE.details.firstName);
  $('#need').innerHTML = list.map(s => `<button type="button" aria-pressed="false">${safe(s.name)}</button>`).join('');
  $('#picks').innerHTML = list.map(s => `<button type="button" class="want" aria-pressed="false" style="--c:${safe(s.colour)}" aria-label="${safe(s.big)}. ${safe(s.line)}"><span class="fx"><span class="kit"></span></span><span class="what">${safe(s.line)}</span><span class="pick">${safe(add)}</span></button>`).join('');
  const rows = $$('#picks .want'), chips = $$('#need button');
  rows.forEach((r, i) => $('.fx', r).prepend(Words.letters(list[i].big)));
  const sync = () => {
    const on = needs(), said = list.filter(s => on.includes(s.name)).map(s => s.sentence);
    rows.forEach((r, i) => { const yes = on.includes(list[i].name); r.setAttribute('aria-pressed', yes); $('.pick', r).textContent = yes ? added : add; });
    $('#order').innerHTML = `“${me}, I want ${said.length ? safe(said.length > 1 ? said.slice(0, -1).join(', ') + ' and ' + said.at(-1) : said[0]) + '.' : '…'}”`;
  };
  /* the row under the mouse plays. On a phone it's the row in the middle of the screen */
  const start = i => rows.forEach((r, j) => {
    const on = i === j;
    if (r.classList.contains('on') === on) return;
    r.classList.toggle('on', on);
    on ? Words.play($('.fx', r), list[i].play) : Words.stop($('.fx', r));
    if (!on) $('.kit', r).innerHTML = '';
  });
  rows.forEach((r, i) => { r.onpointerenter = e => e.pointerType === 'mouse' && start(i); r.onfocus = () => start(i); });
  $('#picks').onpointerleave = e => e.pointerType === 'mouse' && start(-1);
  if (!matchMedia('(hover:hover)').matches || innerWidth <= 760) {
    const middle = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) start(rows.indexOf(e.target)); }), { rootMargin: '-46% 0px -46% 0px' });
    rows.forEach(r => middle.observe(r));
  }
  chips.forEach((c, i) => {
    c.onclick = () => { c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); sync(); };
    rows[i].onclick = () => c.click();
  });
  sync();
}

/* ---- 13 STEPS and 14 REVIEWS ---- */
$('#steps').innerHTML = SITE.steps.list.map(s => `<li><h3>${safe(s.title)}</h3><p>${safe(s.text)}</p></li>`).join('');
$('.quotes').innerHTML = SITE.reviews.list.map(r => `<blockquote>${safe(r.text)}<cite>${safe(r.name)}, ${safe(r.role)}</cite></blockquote>`).join('');

/* ---- 16 CONTACT ---- */
{
  const { email, whatsapp, instagram, behance, firstName } = SITE.details, said = $('#said');
  $('#what').placeholder = SITE.contact.example2;
  $('#when').placeholder = SITE.contact.example3;
  $('#direct').innerHTML = [[email && 'mailto:' + email, email], [whatsapp && 'https://wa.me/' + whatsapp, 'WhatsApp'], [instagram, 'Instagram'], [behance, 'Behance']]
    .filter(l => l[0]).map(([link, name]) => `<li><a href="${safe(link)}"${isOutside(link) ? ' target="_blank" rel="noopener"' : ''}>${safe(name)}</a></li>`).join('');
  const message = () => `Hi ${firstName},\n\nI need: ${needs().join(', ') || 'Not sure yet'}\nAbout it: ${$('#what').value.trim()}\nWhen: ${$('#when').value.trim() || 'Flexible'}\n`;
  $('#brief').onsubmit = e => {
    e.preventDefault();
    location.href = `mailto:${email}?subject=${encodeURIComponent('New project')}&body=${encodeURIComponent(message())}`;
    said.textContent = 'Your email app should open. If it doesn’t, use “' + SITE.contact.copyButton + '”.';
  };
  $('#copy').onclick = async () => {
    if (!$('#brief').reportValidity()) return;
    try { await navigator.clipboard.writeText(message()); said.textContent = `Copied. Paste it into an email to ${email}.`; }
    catch { said.textContent = 'Your browser blocked copying. Please use the email button.'; }
  };
  if (whatsapp) {
    $('#wa').hidden = false;
    $('#wa').onclick = () => { if ($('#brief').reportValidity()) window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message())}`, '_blank', 'noopener'); };
  }
}
