/* ============ VAMOS — Gramer illüstrasyon motoru ============
   Çizgi roman paneli tarzında, tamamen kodla çizilen SVG sahneler.
   VArt.scene(spec)    -> svg string (karakterler, eşyalar, konuşma balonları)
   VArt.timeline(spec) -> svg string (zaman çizgisi diyagramı)
*/
(function(){
  const C = {
    ink:'#16262F', inkSoft:'#4C5E63', parch:'#F6EFE1', parch2:'#EFE5CF', gold:'#C9A227',
    goldSoft:'#E4C766', goldDeep:'#8C6A10', coral:'#D9633B', teal:'#2F7D6E', noir:'#0E1A22',
    sky:'#DCE9EC', sand:'#F3E3C3', rose:'#F1D9CF', mint:'#D8EAE3', lav:'#E3E0EE', white:'#FFFFFF'
  };
  const FONT = "Work Sans, Helvetica, Arial, sans-serif";
  const SERIF = "Fraunces, Georgia, serif";
  const MONO = "IBM Plex Mono, Menlo, monospace";

  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const plain = s => String(s).replace(/\*\*/g,'');

  /* ---------- karakter kadrosu ---------- */
  const SKIN = { a:'#F2C9A5', b:'#E2AE84', c:'#C98E62', d:'#9C6644' };
  const CAST = {
    ana:    { skin:'a', hair:'long',  hc:'#3B2A20', shirt:C.coral },
    luis:   { skin:'b', hair:'short', hc:'#2B211B', shirt:C.teal, beard:true },
    marta:  { skin:'c', hair:'curly', hc:'#1F1813', shirt:C.gold },
    javi:   { skin:'a', hair:'short', hc:'#7A4B26', shirt:'#2E4A6B' },
    sofia:  { skin:'b', hair:'pony',  hc:'#5A3A22', shirt:'#B65E8C', kid:true },
    pablo:  { skin:'a', hair:'short', hc:'#B07A3C', shirt:'#4E8FB8', kid:true },
    abuela: { skin:'a', hair:'bun',   hc:'#CFCAC2', shirt:'#7B6D9E', glasses:true },
    abuelo: { skin:'b', hair:'bald',  hc:'#CFCAC2', shirt:'#6E7F4F', mustache:true, glasses:true },
    elena:  { skin:'b', hair:'bob',   hc:'#2A1D16', shirt:'#3F7F8F' },
    carlos: { skin:'d', hair:'short', hc:'#15100D', shirt:'#C0503A', glasses:true },
    medico: { skin:'b', hair:'short', hc:'#3A2B20', shirt:'#FFFFFF', coat:true },
    camarero:{ skin:'a', hair:'short', hc:'#22180F', shirt:'#FFFFFF', bow:true },
    profe:  { skin:'a', hair:'bun',   hc:'#6B3E1F', shirt:'#2F5D50', glasses:true },
    nina:   { skin:'d', hair:'pony',  hc:'#130D0A', shirt:C.gold, kid:true }
  };

  function hairBack(h, hc){
    switch(h){
      case 'long': return `<path d="M-33,-122 Q-38,-70 -30,-62 L30,-62 Q38,-70 33,-122 Z" fill="${hc}"/>`;
      case 'bob':  return `<path d="M-34,-124 Q-38,-92 -30,-88 L30,-88 Q38,-92 34,-124 Z" fill="${hc}"/>`;
      case 'pony': return `<path d="M24,-134 Q50,-128 44,-96 Q40,-84 34,-92 Q40,-112 22,-120 Z" fill="${hc}"/>`;
      default: return '';
    }
  }
  function hairFront(h, hc){
    switch(h){
      case 'short': return `<path d="M-31,-120 Q-33,-152 0,-153 Q33,-152 31,-120 Q26,-138 8,-140 Q-14,-142 -31,-120 Z" fill="${hc}"/>`;
      case 'long':  return `<path d="M-32,-116 Q-34,-154 0,-154 Q34,-154 32,-116 Q28,-138 6,-142 Q-8,-130 -32,-116 Z" fill="${hc}"/>`;
      case 'bob':   return `<path d="M-33,-112 Q-35,-154 0,-154 Q35,-154 33,-112 Q30,-136 0,-138 Q-30,-136 -33,-112 Z" fill="${hc}"/>`;
      case 'pony':  return `<path d="M-31,-118 Q-32,-152 0,-153 Q32,-152 31,-118 Q24,-140 -2,-141 Q-20,-140 -31,-118 Z" fill="${hc}"/><circle cx="27" cy="-132" r="5" fill="${C.coral}"/>`;
      case 'bun':   return `<circle cx="0" cy="-156" r="13" fill="${hc}"/><path d="M-31,-118 Q-32,-152 0,-152 Q32,-152 31,-118 Q24,-140 0,-141 Q-24,-140 -31,-118 Z" fill="${hc}"/>`;
      case 'curly': {
        let s=''; const pts=[[-28,-128],[-22,-142],[-10,-150],[4,-152],[17,-147],[27,-136],[31,-122],[-31,-116]];
        pts.forEach(p=> s+=`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${hc}"/>`);
        return s;
      }
      case 'bald': return `<path d="M-31,-112 Q-33,-122 -27,-128 L-24,-110 Z M31,-112 Q33,-122 27,-128 L24,-110 Z" fill="${hc}"/>`;
      default: return '';
    }
  }
  function face(mood, d, skin){
    const ex = 3*d; // bakış yönü
    let eyes = `<ellipse cx="${-11+ex}" cy="-121" rx="3.2" ry="4.2" fill="${C.ink}"/><ellipse cx="${11+ex}" cy="-121" rx="3.2" ry="4.2" fill="${C.ink}"/>`;
    let brows = `<path d="M${-17+ex},-131 Q${-11+ex},-134 ${-5+ex},-131 M${5+ex},-131 Q${11+ex},-134 ${17+ex},-131" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    let mouth = '';
    const mx = ex;
    switch(mood){
      case 'talk': mouth = `<ellipse cx="${mx}" cy="-104" rx="6.5" ry="4.5" fill="#7A2E22"/><ellipse cx="${mx}" cy="-102" rx="3.5" ry="1.8" fill="#E07B6A"/>`; break;
      case 'sad': mouth = `<path d="M${mx-7},-100 Q${mx},-107 ${mx+7},-100" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        brows = `<path d="M${-17+ex},-129 L${-6+ex},-133 M${6+ex},-133 L${17+ex},-129" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`; break;
      case 'surprised': mouth = `<ellipse cx="${mx}" cy="-103" rx="4.5" ry="6" fill="#7A2E22"/>`;
        brows = `<path d="M${-17+ex},-136 Q${-11+ex},-140 ${-5+ex},-136 M${5+ex},-136 Q${11+ex},-140 ${17+ex},-136" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        eyes = `<circle cx="${-11+ex}" cy="-121" r="4.6" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><circle cx="${-11+ex}" cy="-121" r="2.2" fill="${C.ink}"/><circle cx="${11+ex}" cy="-121" r="4.6" fill="#fff" stroke="${C.ink}" stroke-width="1.4"/><circle cx="${11+ex}" cy="-121" r="2.2" fill="${C.ink}"/>`; break;
      case 'angry': mouth = `<path d="M${mx-7},-101 Q${mx},-105 ${mx+7},-101" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        brows = `<path d="M${-17+ex},-134 L${-6+ex},-129 M${6+ex},-129 L${17+ex},-134" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>`; break;
      case 'grin': mouth = `<path d="M${mx-9},-108 Q${mx},-94 ${mx+9},-108 Z" fill="#7A2E22"/><path d="M${mx-8},-107 L${mx+8},-107" stroke="#fff" stroke-width="2"/>`; break;
      case 'sleepy': eyes = `<path d="M${-15+ex},-121 Q${-11+ex},-118 ${-7+ex},-121 M${7+ex},-121 Q${11+ex},-118 ${15+ex},-121" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        mouth = `<ellipse cx="${mx}" cy="-104" rx="3" ry="2.5" fill="#7A2E22"/>`; break;
      case 'sick': mouth = `<path d="M${mx-7},-103 q3.5,-3 7,0 q3.5,3 7,0" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        brows = `<path d="M${-17+ex},-129 L${-6+ex},-133 M${6+ex},-133 L${17+ex},-129" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`; break;
      case 'neutral': mouth = `<path d="M${mx-6},-104 L${mx+6},-104" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>`; break;
      case 'wink': eyes = `<ellipse cx="${-11+ex}" cy="-121" rx="3.2" ry="4.2" fill="${C.ink}"/><path d="M${7+ex},-121 Q${11+ex},-124 ${15+ex},-121" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        mouth = `<path d="M${mx-8},-106 Q${mx},-98 ${mx+8},-106" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; break;
      default: mouth = `<path d="M${mx-8},-106 Q${mx},-98 ${mx+8},-106" stroke="${C.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
    const cheeks = (mood==='sick') ? `<ellipse cx="0" cy="-118" rx="26" ry="24" fill="#9BC48A" opacity=".28"/>` :
      `<circle cx="${-19+ex}" cy="-110" r="5" fill="#E98C7A" opacity=".35"/><circle cx="${19+ex}" cy="-110" r="5" fill="#E98C7A" opacity=".35"/>`;
    return cheeks + eyes + brows + mouth;
  }
  function arm(pose, shirt, skin){
    const st = (d)=>`<path d="${d}" stroke="${shirt}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const outline = (d)=>`<path d="${d}" stroke="rgba(0,0,0,.12)" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const hand = (x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="${skin}"/>`;
    const A = (d,x,y)=> outline(d)+st(d)+hand(x,y);
    switch(pose){
      case 'wave':  return A('M36,-66 Q60,-90 62,-134', 63,-142);
      case 'point': return A('M36,-64 Q62,-80 86,-88', 93,-90);
      case 'hold':  return A('M34,-62 Q44,-38 20,-36', 14,-38);
      case 'phone': return A('M36,-64 Q52,-92 32,-112', 30,-117);
      case 'think': return A('M34,-62 Q36,-80 12,-92', 8,-95);
      case 'head':  return A('M36,-66 Q56,-110 26,-148', 22,-150);
      case 'belly': return A('M34,-62 Q42,-34 4,-30', -2,-30);
      case 'both':  return A('M36,-66 Q60,-90 62,-134', 63,-142) + A('M-36,-66 Q-60,-90 -62,-134', -63,-142);
      case 'shrug': return A('M36,-64 Q62,-62 66,-86', 67,-92) + A('M-36,-64 Q-62,-62 -66,-86', -67,-92);
      case 'give':  return A('M34,-62 Q60,-60 84,-66', 91,-67);
      default: return '';
    }
  }
  /* karakter çizimi; (x,y)= göğüs alt-orta noktası; d = bakış yönü (1 sağ, -1 sol) */
  function character(o){
    const base = Object.assign({}, CAST[o.ch] || CAST.ana, o);
    const skin = SKIN[base.skin] || base.skin;
    const s = (base.s || 1) * (base.kid ? .8 : 1);
    const d = base.flip ? -1 : 1;
    let g = '';
    g += hairBack(base.hair, base.hc);
    // gövde
    g += `<path d="M-46,4 L-46,-48 Q-46,-78 -16,-82 L16,-82 Q46,-78 46,-48 L46,4 Z" fill="${base.shirt}" stroke="rgba(0,0,0,.12)" stroke-width="2"/>`;
    if(base.coat){ g += `<path d="M-46,4 L-46,-48 Q-46,-78 -16,-82 L-4,-82 L-4,4 Z M46,4 L46,-48 Q46,-78 16,-82 L4,-82 L4,4 Z" fill="#fff" stroke="#D5D5D5" stroke-width="2"/><path d="M-16,-80 Q-22,-50 -6,-40 Q6,-34 4,-22" stroke="${C.inkSoft}" stroke-width="3" fill="none"/><circle cx="4" cy="-20" r="5" fill="${C.inkSoft}"/><rect x="-36" y="-48" width="20" height="4" rx="2" fill="${C.teal}"/>`; }
    if(base.bow){ g += `<path d="M-10,-82 L0,-76 L10,-82 L10,-70 L0,-76 L-10,-70 Z" fill="${C.ink}"/><rect x="-46" y="-30" width="92" height="34" fill="${C.ink}" opacity=".9"/>`; }
    if(base.tie){ g += `<path d="M-5,-82 L5,-82 L7,-40 L0,-30 L-7,-40 Z" fill="${C.coral}"/>`; }
    // cep / yaka detayı
    if(!base.coat && !base.bow && !base.tie){ g += `<path d="M-14,-82 Q0,-68 14,-82" stroke="rgba(0,0,0,.15)" stroke-width="2" fill="none"/>`; }
    // boyun + baş
    g += `<rect x="-9" y="-94" width="18" height="16" rx="4" fill="${skin}"/><rect x="-9" y="-94" width="18" height="6" fill="rgba(0,0,0,.08)"/>`;
    g += `<circle cx="-30" cy="-118" r="6.5" fill="${skin}"/><circle cx="30" cy="-118" r="6.5" fill="${skin}"/>`;
    g += `<circle cx="0" cy="-120" r="31" fill="${skin}"/>`;
    g += face(base.mood||'smile', 1, skin);
    g += hairFront(base.hair, base.hc);
    if(base.beard){ g += `<path d="M-27,-112 Q-26,-86 0,-84 Q26,-86 27,-112 Q20,-96 0,-96 Q-20,-96 -27,-112 Z" fill="${base.hc}" opacity=".9"/><path d="M${-6+3},-104 Q3,-100 ${6+3},-104" stroke="#fff" stroke-width="0" fill="none"/>`; }
    if(base.mustache){ g += `<path d="M-12,-109 Q0,-115 12,-109 Q6,-106 0,-108 Q-6,-106 -12,-109 Z" fill="${base.hc}"/>`; }
    if(base.glasses){ g += `<g fill="none" stroke="${C.ink}" stroke-width="2"><circle cx="-8" cy="-121" r="8"/><circle cx="14" cy="-121" r="8"/><path d="M0,-122 L6,-122 M-16,-122 L-28,-125"/></g>`; }
    if(base.hat==='chef'){ g += `<path d="M-24,-146 Q-34,-176 -12,-174 Q-4,-192 12,-176 Q34,-178 24,-146 Z" fill="#fff" stroke="#D5D5D5" stroke-width="2"/>`; }
    if(base.hat==='cap'){ g += `<path d="M-31,-136 Q-30,-160 0,-160 Q30,-160 31,-136 Z" fill="${base.capc||C.teal}"/><path d="M8,-138 L52,-136 Q50,-130 8,-131 Z" fill="${base.capc||C.teal}"/>`; }
    g += arm(base.pose, base.coat ? '#fff' : base.shirt, skin);
    let prop = '';
    if(base.pose==='hold' && base.holds){ prop = `<g transform="translate(14,-50)">${PROPS[base.holds] ? PROPS[base.holds]({s:.7}) : ''}</g>`; }
    if(base.pose==='phone'){ prop = `<rect x="22" y="-136" width="13" height="24" rx="3" fill="${C.ink}" transform="rotate(-12 28 -124)"/>`; }
    if(base.pose==='give' && base.holds){ prop = `<g transform="translate(96,-74)">${PROPS[base.holds] ? PROPS[base.holds]({s:.7}) : ''}</g>`; }
    return `<g transform="translate(${o.x},${o.y}) scale(${s*d},${s})">${g}${prop}</g>`;
  }
  function mouthPos(o, panelH){
    const base = Object.assign({}, CAST[o.ch] || CAST.ana, o);
    const s = (base.s || 1) * (base.kid ? .8 : 1);
    const d = base.flip ? -1 : 1;
    const y = (o.y!=null ? o.y : panelH);
    return { x:o.x + 3*d*s, y:y - 104*s, top:y - 160*s, d, s };
  }

  /* ---------- eşyalar (her biri 0,0 merkezli, s ölçekli) ---------- */
  const g = (s, inner)=>`<g transform="scale(${s||1})">${inner}</g>`;
  const PROPS = {
    keys: o=>g(o.s,`<circle cx="-8" cy="0" r="9" fill="none" stroke="${C.gold}" stroke-width="4"/><path d="M0,0 L22,0 M14,0 L14,7 M20,0 L20,6" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`),
    book: o=>g(o.s,`<rect x="-22" y="-16" width="44" height="30" rx="3" fill="${o.c||C.teal}"/><rect x="-18" y="-12" width="36" height="22" fill="none" stroke="#fff" stroke-opacity=".5"/><rect x="-22" y="10" width="44" height="5" fill="${C.parch2}"/>`),
    phone: o=>g(o.s,`<rect x="-11" y="-20" width="22" height="40" rx="4" fill="${C.ink}"/><rect x="-8" y="-15" width="16" height="27" fill="#8FC0C9"/>`),
    table: o=>g(o.s,`<rect x="${-(o.w||120)/2}" y="-8" width="${o.w||120}" height="10" rx="3" fill="#A9794A"/><rect x="${-(o.w||120)/2+10}" y="2" width="8" height="40" fill="#8A5E37"/><rect x="${(o.w||120)/2-18}" y="2" width="8" height="40" fill="#8A5E37"/>`),
    house: o=>g(o.s,`<rect x="-36" y="-30" width="72" height="56" fill="#F3E0C0" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-44,-28 L0,-64 L44,-28 Z" fill="${C.coral}"/><rect x="-10" y="0" width="20" height="26" fill="#8A5E37"/><rect x="-28" y="-18" width="14" height="14" fill="#9CC9D3"/><rect x="14" y="-18" width="14" height="14" fill="#9CC9D3"/>`),
    museum: o=>g(o.s,`<path d="M-50,-34 L0,-60 L50,-34 Z" fill="${C.parch2}" stroke="${C.inkSoft}" stroke-width="2"/><rect x="-50" y="-34" width="100" height="8" fill="#E4DAC2"/><g fill="#EDE3CC" stroke="${C.inkSoft}" stroke-width="1.5"><rect x="-42" y="-26" width="10" height="44"/><rect x="-18" y="-26" width="10" height="44"/><rect x="8" y="-26" width="10" height="44"/><rect x="32" y="-26" width="10" height="44"/></g><rect x="-54" y="18" width="108" height="8" fill="#E4DAC2" stroke="${C.inkSoft}" stroke-width="1.5"/>`),
    bank: o=>g(o.s,`<rect x="-48" y="-40" width="96" height="70" fill="#E9E2D2" stroke="${C.inkSoft}" stroke-width="2"/><rect x="-48" y="-52" width="96" height="14" fill="${C.teal}"/><text x="0" y="-41" text-anchor="middle" font-family="${MONO}" font-size="10" fill="#fff">BANCO</text><rect x="-14" y="-6" width="28" height="36" fill="#6B4A2E"/><rect x="-30" y="-22" width="60" height="14" rx="3" fill="${C.coral}"/><text x="0" y="-12" text-anchor="middle" font-family="${MONO}" font-size="9" fill="#fff">CERRADO</text>`),
    fridge: o=>g(o.s,`<rect x="-34" y="-70" width="68" height="120" rx="6" fill="#F4F6F6" stroke="${C.inkSoft}" stroke-width="2"/><rect x="-28" y="-64" width="56" height="108" fill="#FFFDF6"/><path d="M-28,-26 L28,-26 M-28,10 L28,10" stroke="#CFD8D8" stroke-width="2"/><ellipse cx="-12" cy="-34" rx="7" ry="9" fill="#F3EBD3" stroke="#D6C9A8"/><rect x="6" y="-52" width="9" height="26" rx="3" fill="#C9A227"/><rect x="18" y="-52" width="9" height="26" rx="3" fill="#C9A227"/><rect x="-16" y="-14" width="16" height="24" rx="2" fill="#fff" stroke="#9CC9D3" stroke-width="2"/><text x="-8" y="2" text-anchor="middle" font-size="7" font-family="${MONO}" fill="#4E8FB8">LECHE</text>`),
    clock: o=>{ const h=(o.h||3)%12, m=o.m||0; const ma=(m/60)*360, ha=((h+m/60)/12)*360;
      return g(o.s,`<circle r="26" fill="#fff" stroke="${C.ink}" stroke-width="3"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*Math.PI/180;return `<circle cx="${Math.sin(a)*20}" cy="${-Math.cos(a)*20}" r="1.6" fill="${C.ink}"/>`}).join('')}<path d="M0,0 L${Math.sin(ha*Math.PI/180)*12},${-Math.cos(ha*Math.PI/180)*12}" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/><path d="M0,0 L${Math.sin(ma*Math.PI/180)*18},${-Math.cos(ma*Math.PI/180)*18}" stroke="${C.coral}" stroke-width="2.5" stroke-linecap="round"/><circle r="2.5" fill="${C.ink}"/>`); },
    calendar: o=>g(o.s,`<rect x="-28" y="-26" width="56" height="54" rx="5" fill="#fff" stroke="${C.ink}" stroke-width="2"/><rect x="-28" y="-26" width="56" height="15" rx="5" fill="${C.coral}"/><text x="0" y="-15" text-anchor="middle" font-family="${MONO}" font-size="9" fill="#fff">${esc(o.top||'MARZO')}</text><text x="0" y="18" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="24" fill="${C.ink}">${esc(o.text||'16')}</text>`),
    cup: o=>g(o.s,`<path d="M-14,-12 L14,-12 L11,14 L-11,14 Z" fill="${o.c||'#fff'}" stroke="${C.inkSoft}" stroke-width="2"/><path d="M14,-6 Q24,-4 14,8" fill="none" stroke="${C.inkSoft}" stroke-width="2.5"/><path d="M-5,-18 q3,-6 0,-12 M5,-18 q3,-6 0,-12" stroke="${C.mist||'#9FB3B8'}" stroke-width="2" fill="none"/>`),
    sun: o=>g(o.s,`<circle r="16" fill="${C.goldSoft}"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M${Math.cos(a*Math.PI/180)*21},${Math.sin(a*Math.PI/180)*21} L${Math.cos(a*Math.PI/180)*29},${Math.sin(a*Math.PI/180)*29}" stroke="${C.gold}" stroke-width="3.5" stroke-linecap="round"/>`).join('')}`),
    cloud: o=>g(o.s,`<g fill="${o.c||'#fff'}" stroke="#C7D3D6" stroke-width="2"><ellipse cx="0" cy="0" rx="34" ry="16"/><circle cx="-12" cy="-10" r="14"/><circle cx="10" cy="-14" r="17"/></g><ellipse cx="0" cy="2" rx="32" ry="12" fill="${o.c||'#fff'}"/>`),
    rain: o=>g(o.s,PROPS.cloud({c:'#C9D6DA'})+[-20,-6,8,22].map(x=>`<path d="M${x},20 l-4,12" stroke="#4E8FB8" stroke-width="3" stroke-linecap="round"/>`).join('')),
    snow: o=>g(o.s,PROPS.cloud({c:'#E8EEF0'})+[-18,0,18].map(x=>`<text x="${x}" y="36" font-size="14" text-anchor="middle" fill="#7FAFC4">✻</text>`).join('')),
    car: o=>g(o.s,`<path d="M-46,8 L-46,-8 Q-40,-14 -26,-16 L-16,-32 L20,-32 L32,-16 Q46,-14 48,-4 L48,8 Z" fill="${o.c||C.coral}"/><path d="M-12,-28 L-4,-28 L-4,-16 L-20,-16 Z M2,-28 L17,-28 L26,-16 L2,-16 Z" fill="#CFE6EC"/><circle cx="-26" cy="10" r="10" fill="${C.ink}"/><circle cx="26" cy="10" r="10" fill="${C.ink}"/><circle cx="-26" cy="10" r="4" fill="#ccc"/><circle cx="26" cy="10" r="4" fill="#ccc"/>`),
    bed: o=>g(o.s,`<rect x="-60" y="-6" width="120" height="22" rx="4" fill="#fff" stroke="${C.inkSoft}" stroke-width="2"/><rect x="-60" y="-28" width="10" height="56" fill="#8A5E37"/><rect x="50" y="-14" width="10" height="42" fill="#8A5E37"/><rect x="-48" y="-14" width="28" height="12" rx="5" fill="#fff" stroke="#D5D5D5"/><rect x="-18" y="-10" width="68" height="14" rx="4" fill="${o.c||'#7B6D9E'}"/>`),
    mirror: o=>g(o.s,`<ellipse rx="28" ry="38" fill="#CFE6EC" stroke="${C.gold}" stroke-width="5"/><path d="M-12,-22 L4,-30 M-14,-10 L10,-24" stroke="#fff" stroke-width="3" opacity=".7"/>`),
    plate: o=>g(o.s,`<ellipse rx="30" ry="9" fill="#fff" stroke="${C.inkSoft}" stroke-width="2"/><ellipse cx="0" cy="-5" rx="16" ry="7" fill="${o.c||'#E0A24A'}"/>`),
    tree: o=>g(o.s,`<rect x="-6" y="0" width="12" height="40" fill="#8A5E37"/><circle cx="0" cy="-18" r="28" fill="${o.c||'#6FA275'}"/><circle cx="-18" cy="-4" r="18" fill="${o.c||'#6FA275'}"/><circle cx="18" cy="-4" r="18" fill="${o.c||'#6FA275'}"/>`),
    plane: o=>g(o.s,`<path d="M-44,0 Q-44,-8 -30,-8 L34,-8 Q48,-6 50,0 Q48,6 34,8 L-30,8 Q-44,8 -44,0 Z" fill="#fff" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-6,-6 L-20,-30 L-8,-30 L14,-6 Z M-6,6 L-20,30 L-8,30 L14,6 Z" fill="${C.teal}"/><path d="M-40,-4 L-50,-20 L-42,-20 L-32,-6 Z" fill="${C.teal}"/>`),
    suitcase: o=>g(o.s,`<rect x="-24" y="-22" width="48" height="40" rx="5" fill="${o.c||C.coral}"/><path d="M-10,-22 L-10,-30 L10,-30 L10,-22" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M-12,-22 L-12,18 M12,-22 L12,18" stroke="rgba(0,0,0,.2)" stroke-width="3"/>`),
    ball: o=>g(o.s,`<circle r="16" fill="#fff" stroke="${C.ink}" stroke-width="2"/><path d="M0,-6 L6,-2 L4,5 L-4,5 L-6,-2 Z" fill="${C.ink}"/>`),
    gift: o=>g(o.s,`<rect x="-20" y="-14" width="40" height="30" fill="${o.c||C.teal}"/><rect x="-23" y="-22" width="46" height="10" fill="${o.c||C.teal}" stroke="rgba(0,0,0,.1)"/><rect x="-4" y="-22" width="8" height="38" fill="${C.gold}"/><path d="M0,-22 Q-14,-36 -16,-24 Q-12,-20 0,-22 Q14,-36 16,-24 Q12,-20 0,-22" fill="${C.gold}"/>`),
    tv: o=>g(o.s,`<rect x="-40" y="-28" width="80" height="52" rx="5" fill="${C.ink}"/><rect x="-34" y="-22" width="68" height="40" fill="#5E8FA0"/><path d="M-14,24 L-20,34 M14,24 L20,34" stroke="${C.ink}" stroke-width="3"/>`),
    sign: o=>{ const t=o.text||'STOP'; const w=Math.max(46, t.length*8+16);
      return g(o.s,`<rect x="-3" y="0" width="6" height="48" fill="#888"/><rect x="${-w/2}" y="-30" width="${w}" height="30" rx="5" fill="${o.c||C.coral}" stroke="#fff" stroke-width="2"/><text x="0" y="-10" text-anchor="middle" font-family="${MONO}" font-weight="600" font-size="12" fill="#fff">${esc(t)}</text>`); },
    nosign: o=>g(o.s,`<rect x="-3" y="20" width="6" height="40" fill="#888"/><circle r="24" fill="#fff" stroke="${C.coral}" stroke-width="6"/><g transform="scale(.55)">${(PROPS[o.what]||PROPS.phone)({})}</g><path d="M-17,-17 L17,17" stroke="${C.coral}" stroke-width="6"/>`),
    shop: o=>g(o.s,`<rect x="-56" y="-46" width="112" height="76" fill="#F3E0C0" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-60,-46 L60,-46 L56,-30 L-56,-30 Z" fill="${o.c||C.teal}"/>${[-44,-22,0,22,44].map(x=>`<path d="M${x-11},-30 Q${x},-20 ${x+11},-30" fill="${o.c||C.teal}"/>`).join('')}<rect x="-46" y="-18" width="50" height="34" fill="#CFE6EC"/><rect x="14" y="-18" width="30" height="48" fill="#8A5E37"/><text x="0" y="-36" text-anchor="middle" font-family="${MONO}" font-size="9" fill="#fff">${esc(o.text||'TIENDA')}</text>`),
    window: o=>g(o.s,`<rect x="-30" y="-36" width="60" height="72" fill="#CFE6EC" stroke="#fff" stroke-width="6"/><path d="M0,-36 L0,36 M-30,0 L30,0" stroke="#fff" stroke-width="4"/>`),
    bottle: o=>g(o.s,`<path d="M-6,-30 L6,-30 L6,-20 Q14,-14 14,-4 L14,26 L-14,26 L-14,-4 Q-14,-14 -6,-20 Z" fill="${o.c||'#4E8B5A'}"/><rect x="-14" y="2" width="28" height="12" fill="#fff" opacity=".8"/>`),
    apple: o=>g(o.s,`<path d="M0,-10 Q-18,-20 -18,0 Q-16,18 0,16 Q16,18 18,0 Q18,-20 0,-10 Z" fill="${o.c||'#C8443A'}"/><path d="M0,-10 Q2,-18 6,-20" stroke="#6B4A2E" stroke-width="2.5" fill="none"/><path d="M2,-16 Q10,-22 14,-16 Q8,-12 2,-16" fill="#6FA275"/>`),
    chair: o=>g(o.s,`<rect x="-16" y="-36" width="6" height="64" fill="#8A5E37"/><rect x="-16" y="-2" width="36" height="7" fill="#A9794A"/><rect x="14" y="2" width="6" height="26" fill="#8A5E37"/><rect x="-16" y="-36" width="6" height="34" fill="#A9794A"/>`),
    door: o=>g(o.s,`<rect x="-24" y="-56" width="48" height="96" fill="#8A5E37" stroke="#6B4A2E" stroke-width="3"/><circle cx="14" cy="-6" r="3.5" fill="${C.gold}"/>`),
    toothbrush: o=>g(o.s,`<rect x="-26" y="-3" width="40" height="6" rx="3" fill="${C.teal}"/><rect x="12" y="-9" width="14" height="7" rx="2" fill="#fff" stroke="#ccc"/>`),
    dog: o=>g(o.s,`<ellipse cx="0" cy="0" rx="26" ry="14" fill="${o.c||'#B07A3C'}"/><circle cx="26" cy="-14" r="12" fill="${o.c||'#B07A3C'}"/><ellipse cx="22" cy="-22" rx="5" ry="9" fill="#6B4A2E"/><circle cx="30" cy="-16" r="2" fill="${C.ink}"/><circle cx="37" cy="-12" r="2.5" fill="${C.ink}"/><path d="M-24,-6 Q-36,-18 -32,-22" stroke="${o.c||'#B07A3C'}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-18" y="8" width="6" height="14" fill="${o.c||'#B07A3C'}"/><rect x="12" y="8" width="6" height="14" fill="${o.c||'#B07A3C'}"/>`),
    cat: o=>g(o.s,`<ellipse cx="0" cy="4" rx="20" ry="13" fill="${o.c||'#4C5E63'}"/><circle cx="18" cy="-12" r="11" fill="${o.c||'#4C5E63'}"/><path d="M10,-19 L12,-30 L18,-22 Z M20,-22 L26,-30 L27,-18 Z" fill="${o.c||'#4C5E63'}"/><circle cx="15" cy="-13" r="1.8" fill="${C.goldSoft}"/><circle cx="22" cy="-13" r="1.8" fill="${C.goldSoft}"/><path d="M-18,4 Q-34,-4 -28,-20" stroke="${o.c||'#4C5E63'}" stroke-width="5" fill="none" stroke-linecap="round"/>`),
    flower: o=>g(o.s,`<path d="M0,0 L0,34" stroke="#6FA275" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*8}" cy="${Math.sin(a*Math.PI/180)*8}" r="7" fill="${o.c||C.coral}"/>`).join('')}<circle r="5" fill="${C.goldSoft}"/>`),
    bag: o=>g(o.s,`<path d="M-20,-10 L20,-10 L24,22 L-24,22 Z" fill="${o.c||C.gold}"/><path d="M-10,-10 Q-10,-26 0,-26 Q10,-26 10,-10" stroke="${C.ink}" stroke-width="3" fill="none"/>`),
    laptop: o=>g(o.s,`<rect x="-30" y="-26" width="60" height="38" rx="3" fill="${C.ink}"/><rect x="-26" y="-22" width="52" height="30" fill="#8FC0C9"/><path d="M-38,12 L38,12 L42,18 L-42,18 Z" fill="#9AA5A8"/>`),
    cake: o=>g(o.s,`<rect x="-30" y="-10" width="60" height="30" rx="4" fill="#F3D9D2"/><path d="M-30,-4 Q-20,6 -10,-4 Q0,6 10,-4 Q20,6 30,-4 L30,-10 L-30,-10 Z" fill="#fff"/><rect x="-12" y="-28" width="5" height="18" fill="${C.teal}"/><rect x="7" y="-28" width="5" height="18" fill="${C.coral}"/><path d="M-9.5,-30 q-3,-6 0,-9 q3,3 0,9 M9.5,-30 q-3,-6 0,-9 q3,3 0,9" fill="${C.goldSoft}"/>`),
    letter: o=>g(o.s,`<rect x="-26" y="-17" width="52" height="34" rx="2" fill="#fff" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-26,-17 L0,4 L26,-17" fill="none" stroke="${C.inkSoft}" stroke-width="2"/><rect x="14" y="-13" width="9" height="10" fill="${C.coral}"/>`),
    money: o=>g(o.s,`<rect x="-28" y="-14" width="56" height="28" rx="3" fill="#BFD9C1" stroke="#6FA275" stroke-width="2"/><circle r="8" fill="none" stroke="#6FA275" stroke-width="2"/><text y="4" text-anchor="middle" font-size="11" font-family="${MONO}" fill="#3E7046">€</text>`),
    ticket: o=>g(o.s,`<path d="M-30,-14 L30,-14 L30,-4 Q24,0 30,4 L30,14 L-30,14 L-30,4 Q-24,0 -30,-4 Z" fill="${C.goldSoft}"/><path d="M14,-14 L14,14" stroke="${C.goldDeep}" stroke-dasharray="3 3"/><text x="-8" y="4" text-anchor="middle" font-family="${MONO}" font-size="9" fill="${C.ink}">CINE</text>`),
    pain: o=>g(o.s,`<path d="M0,-12 L6,-4 L0,0 L7,8 M-10,-6 L-16,-12 M10,-10 L16,-16 M-12,4 L-18,6" stroke="${C.coral}" stroke-width="3" fill="none" stroke-linecap="round"/>`),
    zzz: o=>g(o.s,`<text x="0" y="0" font-family="${SERIF}" font-weight="700" font-size="20" fill="${C.inkSoft}">z</text><text x="12" y="-14" font-family="${SERIF}" font-weight="700" font-size="15" fill="${C.inkSoft}">z</text><text x="22" y="-26" font-family="${SERIF}" font-weight="700" font-size="11" fill="${C.inkSoft}">z</text>`),
    heart: o=>g(o.s,`<path d="M0,10 Q-22,-6 -12,-16 Q-4,-22 0,-12 Q4,-22 12,-16 Q22,-6 0,10 Z" fill="${o.c||C.coral}"/>`),
    sweat: o=>g(o.s,`<path d="M0,-10 Q7,2 0,6 Q-7,2 0,-10 Z" fill="#8FC0C9"/>`),
    thermo: o=>g(o.s,`<rect x="-4" y="-26" width="8" height="40" rx="4" fill="#fff" stroke="${C.inkSoft}" stroke-width="2"/><rect x="-2" y="-8" width="4" height="22" fill="${C.coral}"/><circle cy="16" r="7" fill="${C.coral}"/>`),
    shirt: o=>g(o.s,`<path d="M-24,-18 L-10,-24 Q0,-16 10,-24 L24,-18 L32,-4 L22,0 L20,24 L-20,24 L-22,0 L-32,-4 Z" fill="${o.c||C.teal}"/>`),
    shoes: o=>g(o.s,`<path d="M-30,4 L-30,-10 L-16,-10 Q-10,0 0,0 L0,8 L-30,8 Z M4,4 L4,-10 L18,-10 Q24,0 34,0 L34,8 L4,8 Z" fill="${o.c||C.ink}"/>`),
    pizza: o=>g(o.s,`<path d="M-24,-12 L24,-12 L0,26 Z" fill="#F3C76B"/><path d="M-24,-12 L24,-12 L22,-17 L-22,-17 Z" fill="#C98E62"/><circle cx="-6" cy="-4" r="4" fill="${C.coral}"/><circle cx="7" cy="2" r="4" fill="${C.coral}"/><circle cx="0" cy="12" r="3" fill="${C.coral}"/>`),
    glass: o=>g(o.s,`<path d="M-11,-18 L11,-18 L8,18 L-8,18 Z" fill="#E6F2F4" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-10,-6 L10,-6 L8,18 L-8,18 Z" fill="${o.c||'#9CC9D3'}"/>`),
    map: o=>g(o.s,`<path d="M-30,-20 L-10,-14 L10,-20 L30,-14 L30,20 L10,14 L-10,20 L-30,14 Z" fill="#F3E3C3" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-10,-14 L-10,20 M10,-20 L10,14" stroke="${C.inkSoft}" stroke-width="1"/><path d="M-22,6 Q-6,-10 16,0" stroke="${C.coral}" stroke-width="2.5" fill="none" stroke-dasharray="4 3"/>`),
    bus: o=>g(o.s,`<rect x="-50" y="-30" width="100" height="46" rx="8" fill="${o.c||C.gold}"/><rect x="-42" y="-24" width="20" height="16" fill="#CFE6EC"/><rect x="-16" y="-24" width="20" height="16" fill="#CFE6EC"/><rect x="10" y="-24" width="20" height="16" fill="#CFE6EC"/><rect x="34" y="-24" width="10" height="30" fill="#CFE6EC"/><circle cx="-28" cy="18" r="8" fill="${C.ink}"/><circle cx="28" cy="18" r="8" fill="${C.ink}"/>`),
    train: o=>g(o.s,`<rect x="-56" y="-28" width="112" height="44" rx="10" fill="${o.c||C.teal}"/>${[-44,-18,8].map(x=>`<rect x="${x}" y="-20" width="20" height="16" fill="#CFE6EC"/>`).join('')}<rect x="34" y="-20" width="14" height="30" fill="#CFE6EC"/><rect x="-56" y="4" width="112" height="5" fill="${C.goldSoft}"/><circle cx="-34" cy="18" r="6" fill="${C.ink}"/><circle cx="34" cy="18" r="6" fill="${C.ink}"/>`),
    guitar: o=>g(o.s,`<rect x="-3" y="-52" width="6" height="40" fill="#6B4A2E"/><circle cy="0" r="16" fill="#C98E62"/><circle cy="-14" r="12" fill="#C98E62"/><circle cy="-4" r="5" fill="#4A321F"/>`),
    pen: o=>g(o.s,`<rect x="-24" y="-3" width="40" height="6" rx="2" fill="${o.c||C.teal}" transform="rotate(-25)"/>`),
    star: o=>g(o.s,`<path d="M0,-14 L4,-4 L14,-4 L6,3 L9,13 L0,7 L-9,13 L-6,3 L-14,-4 L-4,-4 Z" fill="${o.c||C.goldSoft}"/>`),
    globe: o=>g(o.s,`<circle r="22" fill="#9CC9D3" stroke="${C.inkSoft}" stroke-width="2"/><path d="M-12,-14 Q-4,-6 -10,2 Q-16,8 -8,14 M6,-18 Q16,-8 10,0 Q4,8 14,12" stroke="#6FA275" stroke-width="7" fill="none" stroke-linecap="round"/>`),
    stairs: o=>g(o.s,`<path d="M-50,30 L-50,10 L-25,10 L-25,-10 L0,-10 L0,-30 L25,-30 L25,-50 L50,-50 L50,30 Z" fill="${C.parch2}" stroke="${C.inkSoft}" stroke-width="2"/>`)
  };

  /* ---------- konuşma balonu ---------- */
  function measure(text, fs){
    const lines = String(text).split('\n');
    const maxLen = Math.max(...lines.map(l=>plain(l).length));
    return { lines, w: Math.max(40, maxLen*fs*0.56 + 24), h: lines.length*(fs+5) + 16 };
  }
  function richText(line){
    // **vurgu** -> altın renkli kalın
    const parts = String(line).split('**');
    return parts.map((p,i)=> i%2 ? `<tspan font-weight="700" fill="${C.goldDeep}">${esc(p)}</tspan>` : esc(p)).join('');
  }
  function layoutBubble(b, target, panelW){
    const fs = b.fs || 14.5;
    const m = measure(b.say || b.think, fs);
    let x = b.x, y = b.y;
    if(x==null && target){ x = target.x + target.d*Math.min(40, m.w/2 - 10); }
    if(y==null && target){ y = target.top - 14 - m.h/2; }
    x = Math.max(m.w/2 + 6, Math.min(panelW - m.w/2 - 6, x));
    let maxY = Infinity;
    if(target && !b.free){
      const overlapX = Math.abs(x - target.x) < m.w/2 + 30*target.s;
      if(overlapX){ maxY = target.top - 10 - m.h/2; y = Math.min(y, maxY); }
    }
    y = Math.max(m.h/2 + 6, y);
    return { b, target, fs, m, x, y, maxY, panelW };
  }
  // çakışan balonları ayır: sonraki balonu aşağı it, olmazsa öncekini yukarı, olmazsa yana kaydır
  function resolveBubbles(L){
    const box = o => ({ l:o.x - o.m.w/2 - 4, r:o.x + o.m.w/2 + 4, t:o.y - o.m.h/2 - 4, bt:o.y + o.m.h/2 + 4 });
    const hit = (a,c)=>{ const A=box(a), B=box(c); return A.l < B.r && B.l < A.r && A.t < B.bt && B.t < A.bt; };
    for(let pass=0; pass<3; pass++){
      for(let i=1;i<L.length;i++) for(let j=0;j<i;j++){
        const a = L[j], c = L[i];
        if(!hit(a,c)) continue;
        // 1) c’yi a’nın altına
        const yDown = a.y + a.m.h/2 + 8 + c.m.h/2;
        if(yDown <= c.maxY){ c.y = yDown; if(!hit(a,c)) continue; }
        // 2) a’yı yukarı it, c’yi hemen altına koy
        const yUpA = Math.max(a.m.h/2 + 6, Math.min(c.maxY, c.y) - c.m.h/2 - 8 - a.m.h/2);
        a.y = Math.min(a.y, yUpA);
        if(!hit(a,c)) continue;
        c.y = Math.min(c.maxY, a.y + a.m.h/2 + 8 + c.m.h/2);
        if(!hit(a,c)) continue;
        // 3) yatayda ayır
        const dir = (c.x >= a.x) ? 1 : -1;
        c.x = Math.max(c.m.w/2 + 6, Math.min(c.panelW - c.m.w/2 - 6, a.x + dir*(a.m.w/2 + c.m.w/2 + 8)));
        if(hit(a,c)){ a.x = Math.max(a.m.w/2 + 6, Math.min(a.panelW - a.m.w/2 - 6, c.x - dir*(a.m.w/2 + c.m.w/2 + 8))); }
      }
    }
    return L;
  }
  function drawBubble(o){
    const { b, target, fs, m, x, y } = o;
    const L = x - m.w/2, T = y - m.h/2;
    let out = '';
    const fill = b.think ? '#FFFFFF' : (b.c || '#FFFFFF');
    let tail = null;
    if(target && !b.notail){
      const tx = target.x + target.d*6, ty = target.top - 4;
      const bx = Math.max(L+16, Math.min(L+m.w-16, tx));
      const by = (ty > y) ? T + m.h - 2 : T + 2;
      const dx = tx - bx, dy = ty - by; const len = Math.hypot(dx,dy) || 1;
      if(len > 8){
        const stop = Math.max(0.3, 1 - 6/len);
        tail = { bx, by, dx, dy, len, ex: bx + dx*stop, ey: by + dy*stop };
      }
    }
    if(tail){
      if(b.think){
        out += `<circle cx="${tail.bx + tail.dx*.35}" cy="${tail.by + tail.dy*.35}" r="6" fill="#fff" stroke="${C.ink}" stroke-width="1.8"/><circle cx="${tail.bx + tail.dx*.62}" cy="${tail.by + tail.dy*.62}" r="3.8" fill="#fff" stroke="${C.ink}" stroke-width="1.6"/>`;
      } else {
        const nx = -tail.dy/tail.len*8, ny = tail.dx/tail.len*8;
        out += `<path d="M${tail.bx+nx},${tail.by+ny} L${tail.ex},${tail.ey} L${tail.bx-nx},${tail.by-ny}" fill="${fill}" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>`;
      }
    }
    const r = b.think ? m.h/2 : 12;
    out = `<rect x="${L}" y="${T}" width="${m.w}" height="${m.h}" rx="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="1.8"/>` + out +
      `<rect x="${L+1.5}" y="${T+1.5}" width="${m.w-3}" height="${m.h-3}" rx="${r}" fill="${fill}"/>`;
    if(tail && !b.think){
      const nx = -tail.dy/tail.len*6.6, ny = tail.dx/tail.len*6.6;
      out += `<path d="M${tail.bx+nx},${tail.by+ny} L${tail.bx+tail.dx*.12},${tail.by+tail.dy*.12} L${tail.bx-nx},${tail.by-ny} Z" fill="${fill}"/>`;
    }
    m.lines.forEach((ln,i)=>{
      out += `<text x="${x}" y="${T + 8 + fs + i*(fs+5) - 2}" text-anchor="middle" font-family="${FONT}" font-size="${fs}" fill="${C.ink}" ${b.italic?'font-style="italic"':''}>${richText(ln)}</text>`;
    });
    const sayText = plain(b.say || b.think).replace(/\n/g,' ');
    return `<g class="va-say" data-say="${esc(sayText)}" role="button" tabindex="0" aria-label="Sesli oku: ${esc(sayText)}">${out}</g>`;
  }

  function label(o){
    const fs = o.fs || 13;
    const anchor = o.anchor || 'middle';
    const lines = String(o.label).split('\n');
    const lh = fs + 5;
    const fam = o.font==='serif'?SERIF:(o.font==='mono'?MONO:FONT);
    let txt = lines.map((ln,i)=>`<text x="${o.x}" y="${o.y + i*lh}" text-anchor="${anchor}" font-family="${fam}" font-size="${fs}" font-weight="${o.w||600}" fill="${o.c||C.ink}">${richText(ln)}</text>`).join('');
    if(o.box){
      const w = Math.max(...lines.map(l=>plain(l).length))*fs*0.58 + 20, h = lines.length*lh + 8;
      const L = anchor==='middle' ? o.x - w/2 : (anchor==='end' ? o.x - w : o.x - 6);
      txt = `<rect x="${L}" y="${o.y - fs - 4}" width="${w}" height="${h}" rx="${lines.length>1?12:h/2}" fill="${o.box}" ${o.stroke?`stroke="${o.stroke}" stroke-width="1.5"`:''}/>` + txt;
    }
    return txt;
  }
  function arrow(o){
    const [x1,y1] = o.from, [x2,y2] = o.to;
    const col = o.c || C.goldDeep;
    const ang = Math.atan2(y2-y1, x2-x1);
    const ah = 9;
    const p1 = [x2 - ah*Math.cos(ang - .45), y2 - ah*Math.sin(ang - .45)];
    const p2 = [x2 - ah*Math.cos(ang + .45), y2 - ah*Math.sin(ang + .45)];
    const path = o.curve ? `M${x1},${y1} Q${(x1+x2)/2},${Math.min(y1,y2)-o.curve} ${x2},${y2}` : `M${x1},${y1} L${x2},${y2}`;
    let ang2 = ang;
    if(o.curve){ const cx=(x1+x2)/2, cy=Math.min(y1,y2)-o.curve; ang2 = Math.atan2(y2-cy, x2-cx); }
    const q1 = [x2 - ah*Math.cos(ang2 - .45), y2 - ah*Math.sin(ang2 - .45)];
    const q2 = [x2 - ah*Math.cos(ang2 + .45), y2 - ah*Math.sin(ang2 + .45)];
    return `<path d="${path}" stroke="${col}" stroke-width="${o.sw||2.2}" fill="none" ${o.dash?'stroke-dasharray="5 5"':''} stroke-linecap="round"/><path d="M${q1[0]},${q1[1]} L${x2},${y2} L${q2[0]},${q2[1]}" stroke="${col}" stroke-width="${o.sw||2.2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  /* ---------- sahne ---------- */
  const BG = { sky:C.sky, sand:C.sand, rose:C.rose, mint:C.mint, lav:C.lav, parch:'#FBF6EA', night:'#2A3C48' };
  function panel(p, W, H, idx){
    let s = '';
    const bg = BG[p.bg] || p.bg || '#FBF6EA';
    s += `<rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="${bg}"/>`;
    if(p.floor !== false){ s += `<rect x="0" y="${H-34}" width="${W}" height="34" fill="rgba(22,38,47,.06)"/>`; }
    if(p.deco) s += p.deco;
    const chars = {};
    const items = p.items || [];
    // 1) eşyalar + etiketler (karakterlerin arkasında kalacaklar)
    items.forEach(it=>{
      if(it.p && !it.front){ s += `<g transform="translate(${it.x},${it.y})${it.r?` rotate(${it.r})`:''}">${(PROPS[it.p]||(()=>''))(it)}</g>`; }
    });
    // 2) karakterler
    items.forEach(it=>{
      if(it.ch){ const o = Object.assign({}, it); if(o.y==null) o.y = H; s += character(o); chars[it.id || it.ch] = mouthPos(o, H); }
    });
    // 3) öndeki eşyalar, oklar, etiketler
    items.forEach(it=>{
      if(it.p && it.front){ s += `<g transform="translate(${it.x},${it.y})${it.r?` rotate(${it.r})`:''}">${(PROPS[it.p]||(()=>''))(it)}</g>`; }
      if(it.arrow) s += arrow(it.arrow);
      if(it.label) s += label(it);
      if(it.raw) s += it.raw;
    });
    // 4) balonlar en üstte (çakışmalar çözülerek)
    const Lb = items.filter(it=>it.say || it.think).map(it=>layoutBubble(it, it.by ? chars[it.by] : null, W));
    resolveBubbles(Lb).forEach(o=>{ s += drawBubble(o); });
    if(p.n !== false && p.n !== undefined || (p.n===undefined && p.num)){
      const num = (p.n!==undefined ? p.n : idx+1);
      s += `<circle cx="20" cy="20" r="13" fill="${C.ink}"/><text x="20" y="25" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${C.goldSoft}">${num}</text>`;
    }
    return s;
  }
  function scene(spec){
    const panels = spec.panels || [spec];
    const H = spec.h || 290;
    const hasCap = panels.some(p=>p.cap);
    const out = panels.map((p,i)=>{
      const W = p.w || spec.pw || 320;
      const id = 'vc' + (uid++);
      let s = `<clipPath id="${id}"><rect width="${W}" height="${H}" rx="14"/></clipPath><g clip-path="url(#${id})">${panel(Object.assign({n: panels.length>1 ? i+1 : false}, p), W, H, i)}</g>`;
      if(p.cap) s += `<text x="${W/2}" y="${H+24}" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="600" fill="${C.inkSoft}">${richText(p.cap)}</text>`;
      const vh = H + (hasCap ? 34 : 0);
      return { W, svg:`<svg class="va-scene" viewBox="0 0 ${W} ${vh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc((spec.alt||'Resimli anlatım') + ' — panel ' + (i+1))}">${s}</svg>` };
    });
    const cols = out.map(o=>o.W + 'fr').join(' ');
    return `<div class="va-panels n${out.length}" style="--cols:${cols}">${out.map(o=>o.svg).join('')}</div>`;
  }
  let uid = 0;

  /* ---------- zaman çizgisi ---------- */
  // spec: {w, h, from:'pasado', to:'futuro', now:0.62, marks:[{at:.2, label:'ayer', text:'comí', kind:'dot'|'span'|'wave'|'box', to:.4, c:}], title}
  function timeline(spec){
    const W = spec.w || 700, H = spec.h || 200;
    const pad = 40, y = H - 70;
    const X = t => pad + t*(W - 2*pad);
    let s = `<rect width="${W}" height="${H}" rx="14" fill="#FBF6EA"/>`;
    s += `<path d="M${pad-10},${y} L${W-pad+12},${y}" stroke="${C.ink}" stroke-width="2.5"/><path d="M${W-pad+4},${y-7} L${W-pad+14},${y} L${W-pad+4},${y+7}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += `<text x="${pad-6}" y="${y+28}" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(spec.left||'GEÇMİŞ')}</text>`;
    s += `<text x="${W-pad+10}" y="${y+28}" text-anchor="end" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(spec.right||'GELECEK')}</text>`;
    if(spec.now!=null){
      const nx = X(spec.now);
      s += `<path d="M${nx},${y-60} L${nx},${y+12}" stroke="${C.coral}" stroke-width="2" stroke-dasharray="4 4"/><rect x="${nx-30}" y="${y+14}" width="60" height="22" rx="11" fill="${C.coral}"/><text x="${nx}" y="${y+29}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#fff">${esc(spec.nowLabel||'ŞİMDİ')}</text>`;
    }
    (spec.marks||[]).forEach(m=>{
      const c = m.c || C.teal; const mx = X(m.at);
      if(m.kind==='box'){ // perfecto: "hoy / esta semana" kutusu, şimdiye bağlı
        const x2 = X(m.to);
        s += `<rect x="${mx}" y="${y-54}" width="${x2-mx}" height="66" rx="10" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.8" stroke-dasharray="6 4"/>`;
        s += `<text x="${(mx+x2)/2}" y="${y-62}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${c}">${esc(m.label||'')}</text>`;
      } else if(m.kind==='span'){
        const x2 = X(m.to);
        s += `<rect x="${mx}" y="${y-8}" width="${x2-mx}" height="16" rx="8" fill="${c}" opacity=".85"/>`;
        if(m.label) s += `<text x="${(mx+x2)/2}" y="${y+28}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(m.label)}</text>`;
        if(m.text) s += `<text x="${(mx+x2)/2}" y="${y-20}" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="15" fill="${C.ink}">${richText(m.text)}</text>`;
      } else if(m.kind==='wave'){
        const x2 = X(m.to); let d = `M${mx},${y-14}`;
        for(let xx=mx; xx<x2; xx+=16){ d += ` q4,-9 8,0 q4,9 8,0`; }
        s += `<path d="${d}" stroke="${c}" stroke-width="3" fill="none"/>`;
        if(m.label) s += `<text x="${(mx+x2)/2}" y="${y+28}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(m.label)}</text>`;
        if(m.text) s += `<text x="${(mx+x2)/2}" y="${y-30}" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="15" fill="${C.ink}">${richText(m.text)}</text>`;
      } else if(m.kind==='repeat'){
        const x2 = X(m.to); for(let i=0;i<5;i++){ const xx = mx + (x2-mx)*i/4; s += `<path d="M${xx},${y-12} L${xx},${y+12}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`; }
        if(m.label) s += `<text x="${(mx+x2)/2}" y="${y+28}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(m.label)}</text>`;
        if(m.text) s += `<text x="${(mx+x2)/2}" y="${y-22}" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="15" fill="${C.ink}">${richText(m.text)}</text>`;
      } else {
        s += `<circle cx="${mx}" cy="${y}" r="9" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;
        if(m.label) s += `<text x="${mx}" y="${y+28}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${C.inkSoft}">${esc(m.label)}</text>`;
        if(m.text) s += `<text x="${mx}" y="${y-22 - (m.lift||0)}" text-anchor="middle" font-family="${SERIF}" font-weight="600" font-size="15" fill="${C.ink}">${richText(m.text)}</text>`;
      }
    });
    if(spec.title) s += `<text x="${W/2}" y="24" text-anchor="middle" font-family="${MONO}" font-size="11.5" letter-spacing="1" fill="${C.goldDeep}">${esc(spec.title)}</text>`;
    return `<svg class="va-timeline" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(spec.alt||spec.title||'Zaman çizgisi')}">${s}</svg>`;
  }


  /* ---------- "bota" (çizme) diyagramı: kök değişimi yo/tú/él/ellos'ta olur ---------- */
  function boot(spec){
    const W = 560, cw = 200, ch = 46, x0 = 80, y0 = 58;
    const labels = [['yo','nosotros'],['tú','vosotros'],['él / ella','ellos / ellas']];
    const HH = y0+3*ch+58;
    let s = `<rect width="${W}" height="${HH}" rx="14" fill="#FBF6EA"/>`;
    s += `<text x="${W/2}" y="30" text-anchor="middle" font-family="${MONO}" font-size="12" letter-spacing="1" fill="${C.goldDeep}">${esc(spec.title||'')}</text>`;
    // çizme
    const L = x0-12, T = y0-8, R = x0+2*cw+12, B = y0+3*ch+8;
    s += `<path d="M${L},${T} L${x0+cw-8},${T} L${x0+cw-8},${y0+2*ch-6} L${R},${y0+2*ch-6} L${R},${B} L${L},${B} Z" fill="${C.goldSoft}" fill-opacity=".35" stroke="${C.gold}" stroke-width="3" stroke-linejoin="round"/>`;
    spec.rows.forEach((r,ri)=>r.forEach((w,ci)=>{
      const cx = x0 + ci*cw + cw/2, cy = y0 + ri*ch + ch/2 + 6;
      const inBoot = (ci===0) || (ri===2);
      s += `<text x="${cx}" y="${cy-12}" text-anchor="middle" font-family="${MONO}" font-size="10" fill="${C.inkSoft}">${labels[ri][ci]}</text>`;
      s += `<text x="${cx}" y="${cy+7}" text-anchor="middle" font-family="${SERIF}" font-size="19" font-weight="${inBoot?700:500}" fill="${inBoot?C.ink:C.inkSoft}">${richText(w)}</text>`;
    }));
    s += `<text x="${W/2}" y="${HH-14}" text-anchor="middle" font-family="${FONT}" font-size="12" fill="${C.teal}">Çizmenin içi: kök değişir · dışı (nosotros, vosotros): kök değişmez</text>`;
    return `<svg class="va-boot" viewBox="0 0 ${W} ${HH}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(spec.title||'Kök değişimi')}">${s}</svg>`;
  }

  window.VArt = { scene, timeline, boot, PROPS, CAST, C };
})();
