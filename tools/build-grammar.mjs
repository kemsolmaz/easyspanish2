// Vamos — gramer sayfalarını üretir: gramer-01.html … gramer-35.html + assets/grammar/index.js
// Kullanım (site klasöründe):  node tools/build-grammar.mjs
// Ünite içeriğini değiştirdikten sonra çalıştır; soru sayıları ana sayfada güncellenir.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const B = {
  A:['İlk adımlar','İsim, sıfat, ser, estar ve iyelikler: cümle kurmanın temeli.'],
  B:['Şimdiki zaman','Düzenli/düzensiz fiiller, dönüşlü fiiller, sayılar, gustar ve işaret sözcükleri.'],
  C:['Geçmişe ilk bakış ve emir','Pretérito perfecto ve indefinido, emir kipi, karşılaştırma ve günlük tepkiler.'],
  D:['Gelecek, edatlar ve hikâye anlatımı','Gelecek zaman, edatlar, imperfecto, nesne zamirleri ve bağlaçlı cümleler.'],
  E:['Tekrar ve pekiştirme','Artikeller, şahıs zamirleri, soru kelimeleri ve belgisiz sözcükler.']
};
const U = [
  [1,'A','A1','Nombres y adjetivos: concordancia','İsimler ve sıfatlar: cinsiyet, sayı, uyum',6],
  [2,'A','A1','El verbo ser: presente','Ser fiili: kimlik, meslek, köken, tanım',10],
  [3,'A','A1','Estar / hay','Estar ve hay: yer, durum ve var olmak',14],
  [4,'A','A1','Posesivos','İyelik sıfatları ve zamirleri: mi, tu, su / mío, tuyo…',18],
  [5,'B','A1','Presente: verbos regulares','Şimdiki zaman: düzenli -ar, -er, -ir fiilleri',22],
  [6,'B','A1','Presente: verbos irregulares','Şimdiki zaman: düzensiz fiiller ve kök değişimi',26],
  [7,'B','A1','Ser / estar / tener','Ser, estar ve tener: üç temel fiili ayırmak',32],
  [8,'B','A1','Verbos reflexivos','Dönüşlü fiiller: günlük rutin',36],
  [9,'B','A1','Numerales: cardinales y ordinales','Sayılar, saat, tarih ve sıra sayıları',40],
  [10,'B','A1','Estar + gerundio · Ir a + infinitivo','Şu an olan eylem ve yakın gelecek',46],
  [11,'B','A1','Gustar, parecer, doler, quedar','Gustar tipi fiiller: sevmek, beğenmek, ağrımak, yakışmak',52],
  [12,'B','A1','Demostrativos','İşaret sözcükleri: este, ese, aquel',56],
  [13,'C','A1–A2','Pretérito perfecto','Yakın geçmiş: he comido, has visto',60],
  [14,'C','A1–A2','Imperativo','Emir kipi: talimat, rica, tavsiye',66],
  [15,'C','A1–A2','Imperativo + pronombres reflexivos','Emir + dönüşlü zamir: siéntate, levántese',70],
  [16,'C','A1–A2','Comparación','Karşılaştırma: más… que, tan… como, mejor, peor',74],
  [17,'C','A2','Pretérito indefinido: regulares','Belirli geçmiş: düzenli fiiller',80],
  [18,'C','A2','Pretérito indefinido: irregulares','Belirli geçmiş: düzensiz fiiller',84],
  [19,'C','A2','Pretérito perfecto / indefinido','He ido mi, fui mi? İki geçmiş zamanı ayırmak',90],
  [20,'C','A1–A2','Reacciones: también, tampoco…','Tepki vermek: también, tampoco, ¡qué pena!',94],
  [21,'C','A1–A2','Muy / mucho · bueno / buen / bien','Muy mi mucho mu? Bueno mu bien mi?',98],
  [22,'D','A2','Futuro imperfecto','Gelecek zaman: hablaré, tendré',100],
  [23,'D','A2','Preposiciones: a, con, de, desde, en','Edatlar: a, con, de, desde, en',104],
  [24,'D','A2','Preposiciones: para, por','Para ve por',110],
  [25,'D','A2','Pretérito imperfecto','Geçmişte alışkanlık ve betimleme: -aba, -ía',114],
  [26,'D','A2','Imperfecto / indefinido','Hikâye anlatmak: sahne ve olay',118],
  [27,'D','A2','Obligación y prohibición','Zorunluluk ve yasak: hay que, tener que, (no) se puede',122],
  [28,'D','A2','Pronombres de objeto directo e indirecto','Nesne zamirleri: lo, la, le, se lo',126],
  [29,'D','A2','Imperativo + pronombres de objeto','Emir + nesne zamirleri: dámelo, cómpraselo',132],
  [30,'D','A2','Indefinido / imperfecto · estaba + gerundio','Bir eylem başka bir eylemi keserken',136],
  [31,'D','A2','Oraciones con si, porque, como, cuando, pero','Koşul, sebep, zaman ve karşıtlık cümleleri',140],
  [32,'E','A1–A2','Repaso: artículos','Tekrar: artikeller (el / un / artikelsiz)',144],
  [33,'E','A1–A2','Repaso: pronombres personales','Tekrar: şahıs zamirlerinin tamamı',150],
  [34,'E','A1–A2','Repaso: interrogativos','Tekrar: soru kelimeleri',154],
  [35,'E','A1–A2','Repaso: indefinidos','Tekrar: algo, nada, alguien, nadie, alguno, ninguno…',160]
];

function countItems(s){
  if(s.t==='free') return 0;
  if(s.t==='fill') return s.items.reduce((n,it)=>n+(it.match(/\[[^\]]+\]/g)||[]).length,0);
  if(s.t==='choice') return s.items.reduce((n,it)=>n+(typeof it==='object'?1:(it.match(/\{[^}]+\}/g)||[]).length),0);
  if(s.t==='match') return s.pairs.length;
  return s.items.length;
}

const index = [];
for(const [n,bk,level,es,tr,page] of U){
  const nn = String(n).padStart(2,'0');
  const file = `gramer-${nn}.html`;
  const unitPath = path.join(ROOT,'assets/grammar/units',`t${nn}.js`);
  let total = 0, exists = fs.existsSync(unitPath);
  if(exists){
    let def = null;
    const ctx = { VG:{ unit:(d)=>{ def=d; } } };
    vm.runInNewContext(fs.readFileSync(unitPath,'utf8'), ctx, {filename:unitPath});
    total = (def.ej||[]).reduce((a,s)=>a+countItems(s),0);
  }
  index.push({n, file, es, tr, level, block:B[bk][0], blockDesc:B[bk][1], page, total, ready:exists});
  if(!exists) continue;
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Vamos — Tema ${n}: ${es}</title>
<meta name="description" content="${tr} — resimli anlatım, örnek cümleler ve alıştırmalar.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,600&family=Work+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/grammar/grammar.css">
</head>
<body>
<div class="grain-bg"></div>
<nav>
  <div class="brand"><a href="gramer.html" class="back-link">← <span class="mark" style="font-size:18px;">Vamos</span> <span style="margin-left:6px;">Gramer</span></a></div>
  <div class="nav-tools"><span class="who">öğrenci</span><button id="vgStudent" type="button" title="Öğrenci değiştir">Misafir</button><button id="vgPrint" type="button" title="Çalışma kâğıdı olarak yazdır">Yazdır</button></div>
</nav>
<main id="vg-app"><noscript><p style="padding:60px 0;color:#9FB3B8">Bu sayfa JavaScript ile çalışır.</p></noscript></main>
<footer>Vamos <span class="mono">·</span> gramer <span class="mono">·</span> Tema ${n}</footer>
<script src="assets/grammar/index.js"></script>
<script src="assets/grammar/art.js"></script>
<script src="assets/grammar/engine.js"></script>
<script src="assets/grammar/units/t${nn}.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT,file), html);
}
fs.writeFileSync(path.join(ROOT,'assets/grammar/index.js'),
  '/* otomatik üretildi: node tools/build-grammar.mjs */\nwindow.VG_INDEX = ' + JSON.stringify(index.filter(m=>m.ready), null, 1) + ';\n');
console.log(index.map(m=>`${m.n}:${m.ready?m.total:'-'}`).join(' '), '| toplam soru:', index.reduce((a,m)=>a+m.total,0));
