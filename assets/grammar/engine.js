/* ============ VAMOS — Gramer motoru ============
   Ünite veri dosyaları VG.unit({...}) çağırır; bu dosya sayfayı kurar.
   Alıştırma türleri: fill (boşluk), choice (seçmeli), order (sıralama),
   match (eşleştirme), write (cümle dönüştürme), free (serbest yazma).
   İlerleme: localStorage -> "vamos:grammar:<öğrenci>"
*/
(function(){
  const $ = (s, r=document)=>r.querySelector(s);
  const $$ = (s, r=document)=>Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const fmt = s => String(s==null?'':s)
      .replace(/\*\*(.+?)\*\*/g,'<b class="hl">$1</b>')
      .replace(/~~(.+?)~~/g,'<s class="wrong">$1</s>');
  const stripMarks = s => String(s).replace(/\*\*|~~/g,'').replace(/<[^>]+>/g,'');

  /* ---------- öğrenci + depolama ---------- */
  const LAST = 'vamos:lastStudent';
  function student(){ try{ return localStorage.getItem(LAST) || 'Misafir'; }catch(e){ return 'Misafir'; } }
  function storeKey(){ return 'vamos:grammar:' + student(); }
  function loadStore(){ try{ return JSON.parse(localStorage.getItem(storeKey()) || '{"u":{}}'); }catch(e){ return {u:{}}; } }
  function saveStore(st){ try{ localStorage.setItem(storeKey(), JSON.stringify(st)); }catch(e){} }
  function pickStudent(){
    let list = [];
    try{ list = JSON.parse(localStorage.getItem('vamos:students') || '[]'); }catch(e){}
    let msg = 'Öğrenci adını yaz (gramer ilerlemen bu isimle kaydedilir):';
    if(list.length) msg += '\n\nKayıtlı öğrenciler: ' + list.join(', ');
    const name = prompt(msg, student()==='Misafir' ? '' : student());
    if(!name || !name.trim()) return;
    const n = name.trim();
    try{
      localStorage.setItem(LAST, n);
      if(!list.includes(n)){ list.push(n); localStorage.setItem('vamos:students', JSON.stringify(list)); }
    }catch(e){}
    location.reload();
  }

  /* ---------- ses ---------- */
  function speak(text){
    if(!('speechSynthesis' in window)) return;
    try{
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(stripMarks(text));
      u.lang = 'es-ES'; u.rate = 0.9;
      const v = speechSynthesis.getVoices().find(v=>/^es(-|_)ES/i.test(v.lang)) || speechSynthesis.getVoices().find(v=>/^es/i.test(v.lang));
      if(v) u.voice = v;
      speechSynthesis.speak(u);
    }catch(e){}
  }
  const spk = t => `<button class="vg-spk" type="button" data-say="${esc(stripMarks(t))}" aria-label="Sesli oku">🔊</button>`;

  /* ---------- karşılaştırma yardımcıları ---------- */
  const deacc = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'');
  function normWord(s){ return String(s).trim().toLowerCase().replace(/\s+/g,' ').replace(/^[¿¡"'“(]+|[.,;:!?"'”)]+$/g,''); }
  function normSent(s){ return String(s).toLowerCase().replace(/[¿¡.,;:!?"'“”()…—–-]/g,' ').replace(/\s+/g,' ').trim(); }
  function judge(given, alts, sentence){
    const N = sentence ? normSent : normWord;
    const g = N(given);
    if(!g) return 'empty';
    for(const a of alts){ if(N(a) === g) return 'ok'; }
    for(const a of alts){ if(deacc(N(a)) === deacc(g)) return 'acc'; }
    return 'bad';
  }
  // deterministik karıştırma (sayfa her açıldığında aynı, ama orijinal sıradan farklı)
  function shuffle(arr, seed){
    const a = arr.slice(); let s = seed || 7;
    for(let i=a.length-1;i>0;i--){ s = (s*9301+49297)%233280; const j = Math.floor(s/233280*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    if(a.length>1 && a.every((x,i)=>x===arr[i])){ a.push(a.shift()); }
    return a;
  }

  /* ---------- blok çizici ---------- */
  function renderBlocks(blocks){
    return (blocks||[]).map(renderBlock).join('');
  }
  function renderExamples(ex){
    return `<ul class="vg-ex">${ex.map(e=>{
      const es = Array.isArray(e) ? e[0] : e, tr = Array.isArray(e) ? e[1] : '';
      return `<li>${spk(es)}<span class="es">${fmt(es)}</span>${tr?`<span class="tr">${fmt(tr)}</span>`:''}</li>`;
    }).join('')}</ul>`;
  }
  function renderTable(t){
    const head = t.head ? `<thead><tr>${t.head.map(h=>`<th>${fmt(h)}</th>`).join('')}</tr></thead>` : '';
    const rows = t.rows.map(r=>`<tr>${r.map((c,i)=>`<td class="${i===0 && t.firstMuted!==false ? 'first' : ''}">${fmt(c)}</td>`).join('')}</tr>`).join('');
    return `<figure class="vg-table-wrap ${t.cls||''}">${t.cap?`<figcaption>${fmt(t.cap)}</figcaption>`:''}<div class="vg-table-scroll"><table class="vg-table">${head}<tbody>${rows}</tbody></table></div>${t.note?`<p class="vg-note">${fmt(t.note)}</p>`:''}</figure>`;
  }
  function renderArt(a){
    let svg = '';
    if(a.timeline) svg = VArt.timeline(a.timeline);
    else if(a.boot) svg = VArt.boot(a.boot);
    else if(a.svg) svg = a.svg;
    else svg = VArt.scene(a.scene || a);
    return `<figure class="vg-figure">${svg}${a.cap?`<figcaption>${fmt(a.cap)}</figcaption>`:''}</figure>`;
  }
  function renderBlock(b){
    if(typeof b === 'string') return `<p class="vg-p">${fmt(b)}</p>`;
    if(b.p) return `<p class="vg-p">${fmt(b.p)}</p>`;
    if(b.h) return `<h3 class="vg-h3">${fmt(b.h)}</h3>`;
    if(b.table) return renderTable(b.table);
    if(b.tables) return `<div class="vg-tables">${b.tables.map(renderTable).join('')}</div>`;
    if(b.art) return renderArt(b.art);
    if(b.ex) return renderExamples(b.ex);
    if(b.tip) return `<div class="vg-callout tip"><span class="ic">💡</span><div>${fmt(b.tip)}</div></div>`;
    if(b.warn) return `<div class="vg-callout warn"><span class="ic">⚠️</span><div>${fmt(b.warn)}</div></div>`;
    if(b.tr) return `<div class="vg-callout trk"><span class="ic tr-badge">TR</span><div>${fmt(b.tr)}</div></div>`;
    if(b.cards) return `<div class="vg-cards">${b.cards.map(c=>`<div class="vg-card ${c.c||''}"><h4>${fmt(c.title)}</h4>${c.sub?`<div class="sub">${fmt(c.sub)}</div>`:''}<ul>${(c.items||[]).map(i=>`<li>${fmt(i)}</li>`).join('')}</ul></div>`).join('')}</div>`;
    if(b.formula) return `<div class="vg-formula">${b.formula.map(f=>`<span class="${f.startsWith('+')||f==='='?'op':'tok'}">${fmt(f)}</span>`).join('')}</div>`;
    if(b.mistakes) return `<div class="vg-mistakes">${b.mistakes.map(m=>`<div class="row"><span class="bad">✗ ${fmt(m[0])}</span><span class="good">✓ ${fmt(m[1])}</span>${m[2]?`<span class="why">${fmt(m[2])}</span>`:''}</div>`).join('')}</div>`;
    if(b.html) return b.html;
    return '';
  }

  /* ---------- alıştırma setleri ---------- */
  let SETS = [];
  function setShell(s, i, body){
    const scored = s.t !== 'free';
    return `<div class="vg-set" data-set="${i}" data-type="${s.t}">
      <div class="vg-set-head">
        <div class="vg-set-num">${String(i+1).padStart(2,'0')}</div>
        <div class="vg-set-title"><h3>${fmt(s.title)}</h3>${s.es?`<div class="es-ins">${fmt(s.es)}</div>`:''}${s.hint?`<p class="vg-set-hint">${fmt(s.hint)}</p>`:''}${s.box?`<div class="vg-wordbox">${s.box.map(w=>`<span>${fmt(w)}</span>`).join('')}</div>`:''}${s.example?`<div class="vg-set-example"><span>Örnek</span> ${fmt(s.example)}</div>`:''}</div>
        ${scored?`<div class="vg-set-score" aria-live="polite"></div>`:''}
      </div>
      <div class="vg-set-body">${body}</div>
      <div class="vg-set-foot">
        ${scored?`<button class="btn btn-gold vg-check" type="button">Kontrol et</button>
        <button class="btn btn-ghost-light vg-reset" type="button">Sıfırla</button>
        <button class="btn btn-ghost-light vg-reveal" type="button">Cevapları göster</button>`:
        `<button class="btn btn-gold vg-model" type="button">Örnek cevapları göster</button>`}
        <span class="vg-feedback"></span>
      </div></div>`;
  }
  function renderFill(s, si){
    return `<ol class="vg-items">${s.items.map((it,ii)=>{
      const parts = it.split(/\[([^\]]+)\]/);
      let html = ''; let bi = 0;
      parts.forEach((p,k)=>{
        if(k%2===0){ html += fmt(p); }
        else {
          const alts = p.split('|');
          const w = Math.max(4, Math.max(...alts.map(a=>a.length)) + 1);
          html += `<span class="vg-blank"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-alts="${esc(p)}" style="width:${(w*0.62+1.4).toFixed(1)}em" aria-label="Boşluk ${ii+1}.${++bi}"><span class="vg-sol"></span></span>`;
        }
      });
      return `<li>${html}</li>`;
    }).join('')}</ol>`;
  }
  function renderChoice(s, si){
    return `<ol class="vg-items">${s.items.map((it,ii)=>{
      if(typeof it === 'object'){
        return `<li class="mcq"><div>${fmt(it.q)}</div><div class="vg-opts" data-ans="${it.a}">${it.o.map((o,oi)=>`<button type="button" class="vg-opt" data-i="${oi}">${fmt(o)}</button>`).join('')}</div></li>`;
      }
      const html = it.split(/\{([^}]+)\}/).map((p,k)=>{
        if(k%2===0) return fmt(p);
        const opts = p.split('|'); let ans = 0;
        const clean = opts.map((o,oi)=>{ if(o.endsWith('*')){ ans = oi; return o.slice(0,-1); } return o; });
        return `<span class="vg-opts inline" data-ans="${ans}">${clean.map((o,oi)=>`<button type="button" class="vg-opt" data-i="${oi}">${esc(o)}</button>`).join('<span class="slash">/</span>')}</span>`;
      }).join('');
      return `<li>${html}</li>`;
    }).join('')}</ol>`;
  }
  function orderWords(sentence){
    let s = sentence.trim();
    let keepCase = false;
    if(s.startsWith('!')){ keepCase = true; s = s.slice(1); }
    s = s.replace(/[.]$/,'');
    const words = s.split(/\s+/);
    if(!keepCase){
      words[0] = words[0].replace(/^([¿¡]?)(\p{Lu})(?=\p{Ll})/u, (m,a,b)=>a+b.toLowerCase());
    }
    return words;
  }
  function renderOrder(s, si){
    return `<ol class="vg-items">${s.items.map((it,ii)=>{
      const main = it.split(' || ')[0];
      const words = orderWords(main);
      const sh = shuffle(words, (si+1)*31 + ii*17 + words.length);
      return `<li class="vg-order" data-alts="${esc(it)}">
        <div class="vg-order-line" aria-label="Kurduğun cümle"></div>
        <div class="vg-order-pool">${sh.map((w,wi)=>`<button type="button" class="vg-chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
        <span class="vg-sol"></span></li>`;
    }).join('')}</ol>`;
  }
  function renderMatch(s, si){
    const rights = shuffle(s.pairs.map(p=>p[1]), (si+3)*13 + s.pairs.length);
    return `<ol class="vg-items vg-match">${s.pairs.map((p,pi)=>`<li><span class="l">${fmt(p[0])}</span>
      <select data-ans="${esc(stripMarks(p[1]))}" aria-label="Eşini seç"><option value="">— seç —</option>${rights.map(r=>`<option value="${esc(stripMarks(r))}">${esc(stripMarks(r))}</option>`).join('')}</select><span class="vg-sol"></span></li>`).join('')}</ol>`;
  }
  function renderWrite(s, si){
    return `<ol class="vg-items">${s.items.map((it,ii)=>`<li class="vg-write"><div class="q">${fmt(it[0])}</div>
      <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-alts="${esc(it[1])}" aria-label="Cevap ${ii+1}"><span class="vg-sol"></span></li>`).join('')}</ol>`;
  }
  function renderFree(s, si){
    return `<ol class="vg-items">${s.items.map((it,ii)=>`<li class="vg-free"><div class="q">${fmt(it)}</div><textarea rows="2" aria-label="Serbest cevap"></textarea></li>`).join('')}</ol>
      <div class="vg-models" hidden><div class="lbl">Örnek cevaplar</div><ul>${(s.model||[]).map(m=>`<li>${spk(m)}<span>${fmt(m)}</span></li>`).join('')}</ul></div>`;
  }
  const RENDER = { fill:renderFill, choice:renderChoice, order:renderOrder, match:renderMatch, write:renderWrite, free:renderFree };

  function countItems(s){
    if(s.t==='free') return 0;
    if(s.t==='fill') return s.items.reduce((n,it)=>n + (it.match(/\[[^\]]+\]/g)||[]).length, 0);
    if(s.t==='choice') return s.items.reduce((n,it)=>n + (typeof it==='object' ? 1 : (it.match(/\{[^}]+\}/g)||[]).length), 0);
    if(s.t==='match') return s.pairs.length;
    return s.items.length;
  }

  function markEl(el, st, sol){
    el.classList.remove('ok','bad','acc');
    if(st) el.classList.add(st==='empty' ? 'bad' : st);
    const solEl = el.querySelector(':scope > .vg-sol') || (el.parentElement && el.parentElement.querySelector(':scope > .vg-sol'));
    return solEl;
  }

  function checkSet(box, reveal){
    const i = +box.dataset.set; const s = SETS[i]; let ok = 0, total = 0, accN = 0;
    if(s.t==='fill' || s.t==='write'){
      $$('input[data-alts]', box).forEach(inp=>{
        total++;
        const alts = inp.dataset.alts.split('|');
        const wrap = inp.parentElement;
        const sol = wrap.querySelector('.vg-sol');
        if(reveal){ inp.value = alts[0]; }
        const st = judge(inp.value, alts, s.t==='write');
        wrap.classList.remove('ok','bad','acc'); inp.classList.remove('ok','bad','acc');
        const cls = st==='empty' ? 'bad' : st;
        (s.t==='write' ? wrap : inp).classList.add(cls);
        if(st==='ok') ok++;
        if(st==='acc') accN++;
        sol.innerHTML = (st==='ok') ? '' : (st==='acc' ? `aksan: <b>${esc(alts[0])}</b>` : `→ <b>${esc(alts[0])}</b>`);
      });
    } else if(s.t==='choice'){
      $$('.vg-opts', box).forEach(g=>{
        total++;
        const ans = +g.dataset.ans;
        if(reveal){ $$('.vg-opt', g).forEach(b=>b.classList.toggle('sel', +b.dataset.i===ans)); }
        const sel = $('.vg-opt.sel', g);
        $$('.vg-opt', g).forEach(b=>b.classList.remove('ok','bad','show'));
        if(sel && +sel.dataset.i===ans){ sel.classList.add('ok'); ok++; }
        else { if(sel) sel.classList.add('bad'); $$('.vg-opt', g).find(b=>+b.dataset.i===ans).classList.add('show'); }
      });
    } else if(s.t==='order'){
      $$('.vg-order', box).forEach(li=>{
        total++;
        const alts = li.dataset.alts.split(' || ').map(a=>a.replace(/^!/,''));
        const line = $('.vg-order-line', li);
        if(reveal){
          const words = orderWords(li.dataset.alts.split(' || ')[0]);
          const pool = $('.vg-order-pool', li);
          $$('.vg-chip', line).forEach(c=>pool.appendChild(c));
          words.forEach(w=>{ const c = $$('.vg-chip', pool).find(c=>c.dataset.w===w); if(c) line.appendChild(c); });
        }
        const given = $$('.vg-chip', line).map(c=>c.dataset.w).join(' ');
        const st = (given && alts.some(a=>normSent(a)===normSent(given))) ? 'ok' : 'bad';
        li.classList.remove('ok','bad'); li.classList.add(st);
        $('.vg-sol', li).innerHTML = st==='ok' ? '' : `→ <b>${esc(alts[0])}</b>`;
        if(st==='ok') ok++;
      });
    } else if(s.t==='match'){
      $$('select', box).forEach(sel=>{
        total++;
        if(reveal) sel.value = sel.dataset.ans;
        const st = sel.value === sel.dataset.ans ? 'ok' : 'bad';
        const li = sel.parentElement; li.classList.remove('ok','bad'); li.classList.add(st);
        $('.vg-sol', li).innerHTML = st==='ok' ? '' : `→ <b>${esc(sel.dataset.ans)}</b>`;
        if(st==='ok') ok++;
      });
    }
    const sc = $('.vg-set-score', box);
    sc.innerHTML = `<b>${ok}</b> / ${total}`;
    sc.className = 'vg-set-score shown ' + (ok===total ? 'full' : (ok/total>=.6 ? 'mid' : 'low'));
    const fb = $('.vg-feedback', box);
    if(reveal){
      box.classList.add('revealed');
      fb.textContent = 'Cevaplar gösterildi — puan kaydedilmedi. Sıfırlayıp kendin dene.';
      return;
    }
    let msg = ok===total ? '¡Perfecto! Hepsi doğru.' : (ok/total>=.6 ? '¡Bien! Kırmızıları gözden geçir.' : 'Kuralı tekrar oku, sonra yeniden dene.');
    if(accN) msg += ` (${accN} cevapta sadece aksan eksik — İspanyolcada aksan anlamı değiştirebilir.)`;
    fb.textContent = msg;
    if(!box.classList.contains('revealed')){
      const st = loadStore(); const U = st.u[UNIT.n] = st.u[UNIT.n] || {sets:{}};
      const prev = U.sets[i];
      U.sets[i] = { best: Math.max(prev ? prev.best : 0, ok), total, last: ok };
      U.t = Date.now();
      saveStore(st);
      updateUnitScore();
      if(ok===total) confetti();
    }
  }
  function resetSet(box){
    box.classList.remove('revealed');
    $$('input', box).forEach(i=>{ i.value=''; i.classList.remove('ok','bad','acc'); });
    $$('.ok,.bad,.acc', box).forEach(e=>e.classList.remove('ok','bad','acc'));
    $$('.vg-sol', box).forEach(e=>e.innerHTML='');
    $$('.vg-opt', box).forEach(b=>b.classList.remove('sel','show','ok','bad'));
    $$('select', box).forEach(s=>s.value='');
    $$('.vg-order', box).forEach(li=>{ const pool=$('.vg-order-pool', li); $$('.vg-order-line .vg-chip', li).forEach(c=>pool.appendChild(c)); });
    const sc = $('.vg-set-score', box); if(sc){ sc.className='vg-set-score'; sc.innerHTML=''; }
    $('.vg-feedback', box).textContent = '';
  }
  function bindSets(root){
    root.addEventListener('click', e=>{
      const t = e.target.closest('button'); if(!t) return;
      const box = t.closest('.vg-set');
      if(t.classList.contains('vg-opt')){
        const g = t.closest('.vg-opts'); $$('.vg-opt', g).forEach(b=>b.classList.remove('sel','ok','bad','show')); t.classList.add('sel'); return;
      }
      if(t.classList.contains('vg-chip')){
        const li = t.closest('.vg-order');
        const line = $('.vg-order-line', li), pool = $('.vg-order-pool', li);
        (t.parentElement === pool ? line : pool).appendChild(t);
        li.classList.remove('ok','bad'); return;
      }
      if(t.classList.contains('vg-check')) return checkSet(box, false);
      if(t.classList.contains('vg-reveal')) return checkSet(box, true);
      if(t.classList.contains('vg-reset')) return resetSet(box);
      if(t.classList.contains('vg-model')){ const m = $('.vg-models', box); m.hidden = !m.hidden; t.textContent = m.hidden ? 'Örnek cevapları göster' : 'Örnek cevapları gizle'; }
    });
    root.addEventListener('keydown', e=>{
      if(e.key==='Enter' && e.target.matches('.vg-set input')){
        e.preventDefault();
        const inputs = $$('input', e.target.closest('.vg-set'));
        const k = inputs.indexOf(e.target);
        if(k < inputs.length-1) inputs[k+1].focus(); else e.target.closest('.vg-set').querySelector('.vg-check').click();
      }
    });
  }

  /* ---------- aksan çubuğu ---------- */
  function accentBar(){
    const bar = document.createElement('div');
    bar.className = 'vg-accent-bar'; bar.setAttribute('aria-hidden','true');
    bar.innerHTML = ['á','é','í','ó','ú','ñ','ü','¿','¡'].map(c=>`<button type="button" tabindex="-1">${c}</button>`).join('');
    document.body.appendChild(bar);
    let target = null;
    document.addEventListener('focusin', e=>{
      if(e.target.matches('.vg-set input[type=text], .vg-set textarea')){ target = e.target; bar.classList.add('on'); }
    });
    document.addEventListener('focusout', e=>{ setTimeout(()=>{ if(!document.activeElement || !document.activeElement.matches('.vg-set input, .vg-set textarea')) bar.classList.remove('on'); }, 150); });
    bar.addEventListener('mousedown', e=>e.preventDefault());
    bar.addEventListener('click', e=>{
      const b = e.target.closest('button'); if(!b || !target) return;
      const st = target.selectionStart ?? target.value.length, en = target.selectionEnd ?? target.value.length;
      target.value = target.value.slice(0,st) + b.textContent + target.value.slice(en);
      target.setSelectionRange(st+1, st+1); target.focus();
    });
  }

  function confetti(){
    const cols = ['#C9A227','#E4C766','#2F7D6E','#D9633B','#F6EFE1'];
    for(let i=0;i<26;i++){
      const d = document.createElement('div'); d.className='confetti-bit';
      d.style.background = cols[i%cols.length];
      d.style.setProperty('--dx', (Math.random()*360-180)+'px');
      d.style.left = (45+Math.random()*10)+'%';
      document.body.appendChild(d); setTimeout(()=>d.remove(), 1300);
    }
  }

  /* ---------- ünite sayfası ---------- */
  let UNIT = null;
  function unitTotals(u){
    const st = loadStore(); const U = st.u[u.n] || {sets:{}};
    let best = 0, total = 0, done = 0, scored = 0;
    (u.ej||[]).forEach((s,i)=>{ const n = countItems(s); if(!n) return; scored++; total += n; if(U.sets[i]){ best += U.sets[i].best; done++; } });
    return { best, total, done, scored };
  }
  function updateUnitScore(){
    const t = unitTotals(UNIT);
    const pct = t.total ? Math.round(t.best/t.total*100) : 0;
    $$('.vg-unit-score').forEach(el=>{
      el.innerHTML = `<div class="lbl">Alıştırma puanın <span>${esc(student())}</span></div><div class="vg-bar"><span style="width:${pct}%"></span></div><div class="num"><b>${t.best}</b> / ${t.total} · ${t.done}/${t.scored} set</div>`;
    });
  }
  function collectBubbles(panels){
    const out = [];
    (panels||[]).forEach((p,pi)=> (p.items||[]).forEach(it=>{ if((it.say||it.think) && it.tr) out.push({n:pi+1, es:it.say||it.think, tr:it.tr}); }));
    return out;
  }
  function render(u){
    UNIT = u;
    const idx = (window.VG_INDEX||[]);
    const meta = idx.find(m=>m.n===u.n) || {};
    const prev = idx.find(m=>m.n===u.n-1), next = idx.find(m=>m.n===u.n+1);
    document.title = `Vamos — Tema ${u.n}: ${meta.es || u.es}`;
    try{ localStorage.setItem('vamos:grammar:last', String(u.n)); }catch(e){}
    const app = $('#vg-app');
    const sections = [];
    // 01 gözlemle
    if(u.observe){
      const bubbles = collectBubbles(u.observe.panels);
      sections.push({ id:'gozlem', t:'Gözlemle', sub:'Sahnedeki konuşmalara bak. Balonlara tıklarsan cümleyi sesli dinlersin.', html:
        `<figure class="vg-figure vg-observe">${VArt.scene(u.observe)}</figure>
         ${u.observe.q?`<div class="vg-callout ask"><span class="ic">🔎</span><div>${fmt(u.observe.q)}</div></div>`:''}
         ${bubbles.length?`<details class="vg-trans"><summary>Konuşmaların Türkçesi</summary><ol>${bubbles.map(b=>`<li><span class="es">${fmt(b.es.replace(/\n/g,' '))}</span><span class="tr">${fmt(b.tr)}</span></li>`).join('')}</ol></details>`:''}`});
    }
    if(u.forma) sections.push({ id:'bicim', t:'Biçim', sub:u.formaSub || 'Önce yapıyı gör: tablolar ve kalıplar.', html: renderBlocks(u.forma) });
    if(u.uso) sections.push({ id:'kullanim', t:'Kullanım', sub:u.usoSub || 'Ne zaman, neden? Kurallar ve örnek cümleler.', html:
      u.uso.map((r,ri)=>`<article class="vg-rule"><div class="vg-rule-n">${ri+1}</div><div class="vg-rule-body"><h3>${fmt(r.h)}</h3>${r.p?`<p class="vg-p">${fmt(r.p)}</p>`:''}${r.ex?renderExamples(r.ex):''}${renderBlocks(r.blocks)}</div></article>`).join('') });
    if(u.ej){
      SETS = u.ej;
      sections.push({ id:'alistirma', t:'Alıştırmalar', sub:'Cevabını yaz ya da seç, sonra “Kontrol et”. En iyi puanın kaydedilir. Aksanlı harfler için alttaki çubuğu kullanabilirsin.', html:
        `<div class="vg-unit-score big"></div>` + u.ej.map((s,i)=>setShell(s, i, RENDER[s.t](s, i))).join('') });
    }
    if(u.resumen || u.mistakes) sections.push({ id:'ozet', t:'Özet', sub:'Dersin sonunda tek bakışta tekrar.', html:
      (u.resumen?`<ul class="vg-summary">${u.resumen.map(r=>`<li>${fmt(r)}</li>`).join('')}</ul>`:'') +
      (u.mistakes?`<h3 class="vg-h3">Sık yapılan hatalar</h3>${renderBlock({mistakes:u.mistakes})}`:'') });

    const toc = sections.map((s,i)=>`<a href="#${s.id}"><span>${String(i+1).padStart(2,'0')}</span>${s.t}</a>`).join('');
    app.innerHTML = `
      <header class="vg-hero">
        <div class="g-topic-nav"><a href="gramer.html">Gramer</a> <span>/</span> <span>${esc(meta.block||'')}</span></div>
        <div class="vg-badges"><span class="g-badge">Tema ${String(u.n).padStart(2,'0')}</span><span class="g-badge lvl">${esc(meta.level||u.level||'')}</span>${meta.page?`<span class="vg-book">Kitap · s. ${meta.page}</span>`:''}</div>
        <h1>${fmt(meta.es || u.es)}</h1>
        <p class="vg-sub">${fmt(meta.tr || u.tr)}</p>
        ${u.intro?`<p class="vg-lede">${fmt(u.intro)}</p>`:''}
        <div class="vg-hero-row"><div class="vg-toc" role="navigation" aria-label="Bölümler">${toc}</div><div class="vg-unit-score"></div></div>
      </header>
      ${sections.map((s,i)=>`<section class="vg-sec" id="${s.id}"><div class="vg-sec-head"><span class="num">${String(i+1).padStart(2,'0')}</span><div><h2>${s.t}</h2><p>${fmt(s.sub)}</p></div></div><div class="vg-sec-body">${s.html}</div></section>`).join('')}
      <div class="vg-footnav">
        ${prev?`<a href="${prev.file}" class="prev"><span>← Tema ${prev.n}</span>${esc(prev.es)}</a>`:'<span></span>'}
        <a href="gramer.html" class="all">Tüm konular</a>
        ${next?`<a href="${next.file}" class="next"><span>Tema ${next.n} →</span>${esc(next.es)}</a>`:'<span></span>'}
      </div>`;
    bindSets(app);
    updateUnitScore();
    accentBar();
  }

  /* ---------- ortak bağlamalar ---------- */
  function bindCommon(){
    document.addEventListener('click', e=>{
      const s = e.target.closest('[data-say]'); if(s){ speak(s.dataset.say); }
    });
    document.addEventListener('keydown', e=>{
      if((e.key==='Enter'||e.key===' ') && e.target.matches && e.target.matches('.va-say')){ e.preventDefault(); speak(e.target.dataset.say); }
    });
    const chip = $('#vgStudent'); if(chip){ chip.textContent = student(); chip.addEventListener('click', pickStudent); }
    const pr = $('#vgPrint'); if(pr) pr.addEventListener('click', ()=>window.print());
    if('speechSynthesis' in window){ try{ speechSynthesis.getVoices(); }catch(e){} }
  }

  /* ---------- gramer ana sayfası ---------- */
  function hub(){
    const idx = window.VG_INDEX || [];
    const st = loadStore();
    const blocks = [];
    idx.forEach(m=>{ let b = blocks.find(x=>x.name===m.block); if(!b){ b={name:m.block, desc:m.blockDesc, items:[]}; blocks.push(b); } b.items.push(m); });
    let allBest=0, allTotal=0, started=0;
    idx.forEach(m=>{ const U = st.u[m.n]; if(U){ started++; } });
    const last = +(localStorage.getItem('vamos:grammar:last')||0);
    const lastM = idx.find(m=>m.n===last);
    $('#vg-hub').innerHTML = blocks.map((b,bi)=>`
      <section class="vg-block">
        <div class="vg-block-head"><span class="mono">BLOK ${String.fromCharCode(65+bi)}</span><h2>${esc(b.name)}</h2>${b.desc?`<p>${esc(b.desc)}</p>`:''}</div>
        <div class="vg-unit-grid">${b.items.map(m=>{
          const U = st.u[m.n]; let pct = 0, lbl = 'Başlanmadı';
          if(U && m.total){ const best = Object.values(U.sets).reduce((a,s)=>a+s.best,0); pct = Math.round(best/m.total*100); lbl = `${best}/${m.total} puan`; allBest+=best; }
          allTotal += (m.total||0);
          return `<a class="vg-unit-card ${pct===100?'done':''}" href="${m.file}">
            <div class="top"><span class="n">${String(m.n).padStart(2,'0')}</span><span class="lv">${esc(m.level)}</span></div>
            <h3>${esc(m.es)}</h3><p>${esc(m.tr)}</p>
            <div class="vg-bar sm"><span style="width:${pct}%"></span></div><div class="meta">${lbl}${m.total?` · ${m.total} soru`:''}</div></a>`;
        }).join('')}</div>
      </section>`).join('');
    const pct = allTotal ? Math.round(allBest/allTotal*100) : 0;
    $('#vg-hub-stats').innerHTML = `
      <div class="vg-stat"><b>${idx.length}</b><span>ünite</span></div>
      <div class="vg-stat"><b>${idx.reduce((a,m)=>a+(m.total||0),0)}</b><span>alıştırma sorusu</span></div>
      <div class="vg-stat"><b>${started}</b><span>başlanan ünite</span></div>
      <div class="vg-stat"><b>%${pct}</b><span>genel başarı</span></div>
      ${lastM?`<a class="btn btn-gold vg-continue" href="${lastM.file}">Kaldığın yerden devam: Tema ${lastM.n} →</a>`:`<a class="btn btn-gold vg-continue" href="${idx[0]?idx[0].file:'#'}">Tema 1 ile başla →</a>`}`;
  }

  window.VG = {
    unit(def){ bindCommon(); render(def); },
    hub(){ bindCommon(); hub(); },
    _count: countItems, _judge: judge, _norm: normSent
  };
})();
