/* Review helper: tick to keep, ✕ to hide. Saved in this browser (localStorage). */
(() => {
  const SEL = '.cmpb,.grid>.kb,.k,.lock,.icons,.sv,.hero>.box,.tile,.lg';
  const KEY = 'zyot-pick:' + location.pathname;
  const st = JSON.parse(localStorage.getItem(KEY) || '{}');
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));
  const css = document.createElement('style');
  css.textContent = `.pk-host{position:relative}
.pk{position:absolute;right:10px;top:10px;z-index:20;display:flex;gap:6px}
.pk button{width:30px;height:30px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:rgba(10,12,16,.82);color:#eef0f3;font:600 14px Inter,sans-serif;cursor:pointer;display:grid;place-items:center}
.pk button:hover{border-color:#fff}
.pk .ok.on{background:#16a34a;border-color:#16a34a}
.pk-keep{outline:3px solid #16a34a;outline-offset:3px;border-radius:14px}
.pk-gone{display:none!important}
.pk-bar{position:fixed;right:18px;bottom:18px;z-index:99;display:flex;gap:8px;align-items:center;background:#0b0d11;border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:8px 10px 8px 16px;font:13px Inter,sans-serif;color:#c9ced8;box-shadow:0 10px 30px rgba(0,0,0,.5)}
.pk-bar button{border:0;border-radius:999px;padding:7px 14px;font:500 12.5px Inter,sans-serif;cursor:pointer;background:#eef0f3;color:#07080a}
.pk-bar button.g{background:transparent;color:#eef0f3;border:1px solid rgba(255,255,255,.25)}`;
  document.head.appendChild(css);
  const all = [...document.querySelectorAll(SEL)];
  const items = all.filter(el => !all.some(o => o !== el && o.contains(el)));
  items.forEach((el, i) => {
    const id = 'b' + i;
    el.classList.add('pk-host');
    const bar = document.createElement('div');
    bar.className = 'pk';
    bar.innerHTML = '<button class="ok" title="Keep">✓</button><button class="x" title="Delete">✕</button>';
    el.appendChild(bar);
    const ok = bar.querySelector('.ok');
    const apply = () => {
      el.classList.toggle('pk-gone', st[id] === 'del');
      el.classList.toggle('pk-keep', st[id] === 'keep');
      ok.classList.toggle('on', st[id] === 'keep');
      count();
    };
    ok.onclick = e => { e.stopPropagation(); st[id] = st[id] === 'keep' ? undefined : 'keep'; save(); apply(); };
    bar.querySelector('.x').onclick = e => { e.stopPropagation(); st[id] = 'del'; save(); apply(); };
    el._apply = apply;
  });
  const fb = document.createElement('div');
  fb.className = 'pk-bar';
  fb.innerHTML = '<span id="pkc"></span><button class="g" id="pkr">Restore deleted</button><button class="g" id="pko">Show only kept</button>';
  document.body.appendChild(fb);
  let only = false;
  function count() {
    const v = Object.values(st);
    const el = document.getElementById('pkc');
    if (el) el.textContent = `${v.filter(x => x === 'keep').length} kept · ${v.filter(x => x === 'del').length} deleted`;
  }
  document.getElementById('pkr').onclick = () => { for (const k in st) if (st[k] === 'del') delete st[k]; save(); items.forEach(e => e._apply()); };
  document.getElementById('pko').onclick = e => {
    only = !only; e.target.textContent = only ? 'Show all' : 'Show only kept';
    items.forEach((el, i) => { el._apply(); if (only && st['b' + i] !== 'keep') el.classList.add('pk-gone'); });
  };
  items.forEach(e => e._apply());
})();
