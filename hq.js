/* Shared by the Owners, Vendors and Who is here pages. No codes are written here: each phone keeps the code from its own private link. */
const HQ = (() => {
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const google = u => /^https:\/\/script\.google\.com\/(a\/)?macros\/[\w./-]+\/exec$/.test(u || '');
  const key = who => { const k = get('hq.keys') || {}; return k.u && k[who] ? { u: k.u, c: k[who] } : null; };
  /* reads a private link (#join=...) and keeps its code on this phone. Returns owner, staff, vendor or '' */
  function join(text) {
    let t = String(text || ''); if (/%23join%3D/i.test(t)) try { t = decodeURIComponent(t); } catch (e) {}   // some mail apps wrap the link
    const m = t.match(/#join=([\w%+/=-]+)/); if (!m) return '';
    try {
      const o = JSON.parse(atob(decodeURIComponent(m[1])));
      if (!google(o.u) || !/^[\w-]{8,60}$/.test(o.c) || !/^(staff|owner|vendor)$/.test(o.r)) return '';
      const k = get('hq.keys') || {}; if (k.u !== o.u) { delete k.staff; delete k.owner; delete k.vendor; delete k.voice; }
      k.u = o.u; k[o.r] = o.c; return put('hq.keys', k) ? o.r : '';
    } catch (e) { return ''; }
  }
  /* who: the codes this page may use, best first */
  async function call(who, a, more) {
    const k = [].concat(who).map(key).find(Boolean); if (!k) throw Error('join');
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 60000);
    let j; try { j = await (await fetch(k.u, { method: 'POST', body: JSON.stringify({ ...more, a, c: k.c }), signal: stop.signal })).json(); } catch (e) { throw Error(navigator.onLine === false ? 'No internet' : 'Google did not answer. Try again'); } finally { clearTimeout(t); }
    if (!j.ok) throw Error(j.error === 'code' ? 'join' : j.error || 'Something went wrong'); return j;
  }
  let tt; function toast(t) { let e = document.querySelector('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.append(e); } e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => { e.hidden = true; }, 2600); }
  async function copy(t, ok) { try { await navigator.clipboard.writeText(t); toast(ok); } catch (e) { prompt('Copy this link:', t); } }
  const date = d => { const [y, m, n] = d.split('-').map(Number); return new Date(y, m - 1, n); };
  const nice = (d, o) => date(d).toLocaleDateString('en-GB', o || { weekday: 'long', day: 'numeric', month: 'long' });
  /* the page shown when this phone has no code for it, or the code was changed */
  const locked = who => `<div class="card"><h2 style="font-size:28px;margin-bottom:8px">${who === 'owner' ? 'Owners' : who === 'vendor' ? 'Vendors' : 'Staff'}: open your link first</h2><p class="note">Tap the private link the site manager sent you. You only do this once per phone. You can also paste it here.</p><input class="in" id="joinIn" placeholder="Paste your link" aria-label="Paste your link" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="bad" id="joinNo" role="status"></p></div>`;
  function lock(box, who, go) { box.innerHTML = locked(who); document.getElementById('joinIn').oninput = e => { if (e.target.value.length < 20) return; if (join(e.target.value) === who) go(); else document.getElementById('joinNo').textContent = 'That is not the right link. Copy all of it and try again.'; }; }

  /* inside Headquarters, when this phone (or this Home Screen icon) has no link yet */
  function office(box, go) {
    box.innerHTML = '<div class="card"><h2 style="font-size:28px;margin-bottom:8px">Paste link 1 here</h2><p class="note">In your email "Kingston Headquarters: your 3 links", press and hold link 1 and copy it. Then come back and tap the button. You only do this once.</p><button class="btn pri" id="joinGo">Paste link 1</button><input class="in" id="joinIn" placeholder="Or paste it here" aria-label="Or paste it here" autocomplete="off" autocapitalize="off" spellcheck="false"><p class="bad" id="joinNo" role="status"></p></div>';
    const say = t => { document.getElementById('joinNo').textContent = t; };
    const use = t => { const r = join(t); if (r === 'staff') { parent.postMessage({ hqJoin: 1 }, location.origin); go(); } else say(r ? 'That is link ' + (r === 'owner' ? 2 : 3) + '. You need link 1.' : 'That is not link 1. Copy it again and retry.'); };
    document.getElementById('joinIn').oninput = e => { if (e.target.value.length > 19) use(e.target.value); };
    document.getElementById('joinGo').onclick = async () => { let t; try { t = await navigator.clipboard.readText(); } catch (e) { return say('Press and hold in the box, then tap Paste.'); } use(t); };
  }

  /* ---------- photos: come through the script one or two at a time, when you scroll to them ---------- */
  const seen = {}; let busy = 0; const wait = [];
  const load = (who, id) => seen[id] = seen[id] || new Promise((ok, no) => { wait.push(async () => { try { ok('data:image/jpeg;base64,' + (await call(who, 'img', { id })).data); } catch (e) { delete seen[id]; no(e); } }); next(); });
  function next() { if (busy > 1 || !wait.length) return; busy++; wait.shift()().finally(() => { busy--; next(); }); }
  function photos(box, who) {
    const io = new IntersectionObserver(l => l.forEach(x => { if (!x.isIntersecting) return; io.unobserve(x.target); const b = x.target; load(who, b.dataset.p).then(u => { b.innerHTML = '<img alt="Photo">'; b.firstChild.src = u; }, () => { b.textContent = 'No photo'; }); }), { rootMargin: '200px' });
    box.querySelectorAll('[data-p]').forEach(b => io.observe(b));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-p]'), i = b && b.querySelector('img'); if (!i) return;
    const v = document.createElement('button'); v.className = 'big'; v.setAttribute('aria-label', 'Close photo'); v.innerHTML = '<img alt="Photo">'; v.firstChild.src = i.src; v.onclick = () => v.remove(); document.body.append(v); v.focus();
  });

  /* ---------- the log ---------- */
  const STATE = { open: '<span class="st bad">Still open</span>', fixed: '<span class="st okc">Fixed</span>', bad: '' };
  const line = x => `${x.f ? `<span class="bad">For ${esc(nice(x.f, { weekday: 'short', day: 'numeric', month: 'short' }))}. </span>` : ''}${esc(x.x)}`;
  function log(items) {
    const out = [], quiet = x => /^(check|clean|clean toilet|edit)$/.test(x.k) && !x.s && !(x.p || []).length;
    for (const x of items) {                                 // many small ticks by one person, close together, become one line you can open
      const l = out[out.length - 1];
      if (l && quiet(x) && quiet(l[0]) && l[0].w === x.w && l[0].k.split(' ')[0] === x.k.split(' ')[0] && l[0].f === x.f && Math.abs(mins(l[l.length - 1]) - mins(x)) <= 20) l.push(x); else out.push([x]);
    }
    return out.map(l => { const x = l[0], t = (x.t || '').slice(0, 5), who = x.w ? ' by ' + esc(x.w) : '', head = esc(x.g) + (x.w ? ', ' + esc(x.w) : '');
      if (l.length > 2) { const word = x.k === 'edit' ? 'changes' : /^clean/.test(x.k) ? 'things cleaned' : 'steps done', first = (l[l.length - 1].t || '').slice(0, 5);
        return `<div class="ev"><time>${t}</time><div><b>${head}</b><details><summary>${l.length} ${word}${first !== t ? ', ' + first + ' to ' + t : ''}</summary><ul>${[...l].reverse().map(y => `<li>${(y.t || '').slice(0, 5)} ${line(y)}</li>`).join('')}</ul></details></div></div>`; }
      return l.map(y => `<div class="ev ${y.k === 'brief' ? 'brief' : ''}"><time>${esc((y.t || '').slice(0, 5)) || '–'}</time><div><b>${y.k === 'brief' ? 'Briefing, ' : ''}${head.startsWith(esc(y.g)) ? head : esc(y.g) + (who ? ', ' + esc(y.w) : '')}</b><p class="${y.s === 'bad' ? 'bad' : ''}">${line(y)} ${STATE[y.s] || ''}</p>${(y.p || []).length ? `<div class="pics">${y.p.map(p => `<button data-p="${esc(p)}" aria-label="Open photo">Photo</button>`).join('')}</div>` : ''}</div></div>`).join('');
    }).join('');
  }
  const mins = x => { const t = (x.t || '00:00').split(':'); return t[0] * 60 + +t[1]; };
  /* inside Headquarters the page is a tab, so its own top bar is hidden */
  const inside = window.parent !== window; if (inside) document.documentElement.classList.add('in-hq');
  const home = () => { try { localStorage.removeItem('hq.door'); } catch (e) {} location.href = '../'; };
  const HOME = '<button class="home" aria-label="Change door" id="home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg></button>';
  /* arriving with a private link: keep it, then take it out of the address bar */
  function arrive(door) { const r = join(location.hash); if (r) { history.replaceState(null, '', location.pathname + location.search); } if (!inside && r === door) put('hq.door', door); return r; }
  return { get, put, esc, key, join, call, toast, copy, nice, lock, office, photos, log, inside, home, HOME, arrive };
})();
