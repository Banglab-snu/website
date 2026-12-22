// Bang Lab website — draws the pages from the lists in the data/ folder.
// You normally never need to edit this file.
{
  const L = Object.assign({ members: [], alumni: [], pubs: [], news: [], gallery: [] }, window.LAB);
  const $ = id => document.getElementById(id);
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ital = s => e(s).replace(/\*(.+?)\*/g, '<i>$1</i>');
  const initials = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2);
  const yearsOf = (list, get) => [...new Set(list.map(get))].sort((a, b) => b - a);

  // ---------- people ----------
  $('members').innerHTML = L.members.map(m => `<li>
    ${m.photo ? `<img src="${e(m.photo)}" alt="${e(m.name)}" loading="lazy">` : `<i aria-hidden="true">${e(initials(m.name))}</i>`}
    <b>${e(m.name)} <span lang="ko" style="font-weight:400;white-space:nowrap">${e(m.ko || '')}</span></b>
    <small>${e(m.role)}</small>
    <a href="mailto:${e(m.email)}">${e(m.email)}</a>${m.phone ? `<small>${e(m.phone)}</small>` : ''}</li>`).join('');
  $('alumni').innerHTML = L.alumni.map(a => `<tr><td>${e(a.name)}</td><td>${e(a.role)}</td><td>${e(a.years)}</td><td>${e(a.now)}</td></tr>`).join('');

  // ---------- publications ----------
  const pubHTML = p => `<li data-s="${e((p.title + ' ' + p.authors + ' ' + p.journal + ' ' + p.year).toLowerCase())}">
    <a class="t" href="${e(p.url)}">${ital(p.title)}</a>
    <div>${p.authors.split(', ').map(a => a === 'Bang Y-J' || (p.lab || []).includes(a) ? `<strong>${e(a)}</strong>` : e(a)).join(', ')}</div>
    <div><em class="j">${e(p.journal)}</em> ${e(p.ref)}${p.note ? ' · ' + e(p.note) : ''}</div>
    ${p.links ? `<div class="x">${p.links.map(k => `<a href="${e(k.url)}">${e(k.label)}</a>`).join('')}</div>` : ''}</li>`;
  const pubYears = yearsOf(L.pubs, p => p.year);
  $('pubs').innerHTML = pubYears.map(y => `<div class="yr" id="py${y}"><b>${y}</b><ol>${L.pubs.filter(p => p.year === y).map(pubHTML).join('')}</ol></div>`).join('');
  $('pubq').addEventListener('input', ev => {
    const q = ev.target.value.trim().toLowerCase(); let any = false;
    for (const g of $('pubs').children) {
      let n = 0;
      for (const li of g.querySelectorAll('li')) { const ok = !q || li.dataset.s.includes(q); li.hidden = !ok; if (ok) n++; }
      g.hidden = !n; if (n) any = true;
    }
    $('pubnone').hidden = any;
  });
  $('homePubs').innerHTML = `<div class="yr" style="margin-top:8px"><b>${L.pubs[0] ? L.pubs[0].year : ''}</b><ol>${L.pubs.slice(0, 3).map(pubHTML).join('')}</ol></div>`;

  // ---------- news ----------
  const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const d = s => { const [y, m, dd] = s.split('-'); return m ? (dd ? `${mo[m - 1]} ${+dd}, ${y}` : `${mo[m - 1]} ${y}`) : y; };
  L.news.sort((a, b) => b.date.localeCompare(a.date)); // newest first, even if the list is out of order
  const row = n => `<li><time datetime="${e(n.date)}">${e(d(n.date))}</time><span>${e(n.text)}</span></li>`;
  $('homeNews').innerHTML = L.news.slice(0, 5).map(row).join('');
  $('newsAll').innerHTML = yearsOf(L.news, n => +n.date.slice(0, 4)).map((y, i) => {
    const items = L.news.filter(n => +n.date.slice(0, 4) === y);
    return `<details class="y"${i < 2 ? ' open' : ''}><summary>${y} <small>${items.length} item${items.length > 1 ? 's' : ''}</small></summary><ul>${items.map(row).join('')}</ul></details>`;
  }).join('');

  // ---------- gallery ----------
  const G = L.gallery;
  const fig = (g, i) => `<figure><button type="button" data-i="${i}" aria-label="Open photo: ${e(g.cap)}"><img src="img/gallery/thumb/${e(g.file)}" alt="${e(g.cap)}" loading="lazy"></button><figcaption><b>${e(g.when)}</b>${e(g.cap)}</figcaption></figure>`;
  $('galAll').innerHTML = yearsOf(G, g => g.year).map((y, k) => {
    const items = G.map((g, i) => [g, i]).filter(([g]) => g.year === y);
    return `<details class="y"${k < 2 ? ' open' : ''}><summary>${y} <small>${items.length} photo${items.length > 1 ? 's' : ''}</small></summary><div class="gal">${items.map(([g, i]) => fig(g, i)).join('')}</div></details>`;
  }).join('');
  $('homeGal').innerHTML = G.slice(0, 6).map((g, i) => `<button type="button" data-i="${i}" aria-label="Open photo: ${e(g.cap)}"><img src="img/gallery/thumb/${e(g.file)}" alt="${e(g.cap)}" loading="lazy"></button>`).join('');

  // photo viewer
  let cur = 0;
  const show = i => { cur = (i + G.length) % G.length; const g = G[cur]; $('lbi').src = 'img/gallery/' + g.file; $('lbi').alt = g.cap; $('lbc').textContent = g.when + ' · ' + g.cap; $('lb').hidden = false; };
  const hide = () => { $('lb').hidden = true; $('lbi').removeAttribute('src'); };
  document.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-i]'); if (b) return show(+b.dataset.i);
    if (ev.target.id === 'lbx' || ev.target.id === 'lb') hide();
    if (ev.target.id === 'lbp') show(cur - 1);
    if (ev.target.id === 'lbn') show(cur + 1);
  });
  document.addEventListener('keydown', ev => {
    if ($('lb').hidden) return;
    if (ev.key === 'Escape') hide(); if (ev.key === 'ArrowLeft') show(cur - 1); if (ev.key === 'ArrowRight') show(cur + 1);
  });

  // ---------- pages (banglab…/#people, #publications, …) ----------
  const pages = [...document.querySelectorAll('.page')];
  const go = () => {
    const id = location.hash.slice(1); const page = pages.find(p => p.id === id) || pages[0];
    for (const p of pages) p.hidden = p !== page;
    for (const a of $('menu').children) a.getAttribute('href') === '#' + page.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = page.id === 'home' ? 'Bang Lab' : page.querySelector('h2').textContent + ' · Bang Lab';
    scrollTo(0, 0);
  };
  addEventListener('hashchange', go); go();

  $('y').textContent = new Date().getFullYear();
}
