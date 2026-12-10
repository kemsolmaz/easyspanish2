VG.unit({
  n:30,
  intro:'Bir eylem sürerken başka bir olay araya girdiğinde, süren eylem için <b class="hl">estaba + gerundio</b> (ya da imperfecto), araya giren olay için <b class="hl">indefinido</b> kullanılır: <i>Estaba duchándome cuando sonó el timbre.</i> Türkçedeki “-iyordum … -dı” kalıbının birebir karşılığı.',
  observe:{
    alt:'Kesintiye uğrayan eylem',
    panels:[
      { bg:'lav', items:[
        {ch:'ana', id:'a', x:110, pose:'hold', holds:'book', mood:'surprised'},{label:'¡RIIING!', x:250, y:120, fs:16, font:'mono', c:'#D9633B'},{p:'phone', x:255, y:170},
        {label:'**Estaba leyendo**\ncuando **sonó** el teléfono.', x:160, y:36, fs:14.5, font:'serif', box:'#fff'} ] },
      { bg:'sky', items:[
        {p:'rain', x:240, y:110},{p:'ball', x:240, y:262},
        {ch:'pablo', id:'p', x:90, mood:'surprised', pose:'head'},{ch:'sofia', id:'s', x:205, mood:'sad', flip:true},
        {label:'Mientras **jugábamos**,\n**empezó** a llover.', x:160, y:36, fs:14.5, font:'serif', box:'#fff'} ] },
      { bg:'night', items:[
        {p:'tv', x:250, y:200},{p:'zzz', x:150, y:130, front:true},
        {ch:'abuelo', id:'o', x:110, mood:'sleepy'},
        {label:'**Estaba durmiendo**\ny no **oí** nada.', x:160, y:36, fs:14.5, font:'serif', box:'#fff'} ] }
    ],
    q:'<b class="hl">estaba leyendo / jugábamos / estaba durmiendo</b>: süren arka plan. <b class="hl">sonó / empezó / oí</b>: bitmiş olay.'
  },
  forma:[
    {table:{cap:'ESTAR (imperfecto) + gerundio', head:['Şahıs',''], rows:[['yo','**estaba** trabajando'],['tú','**estabas** trabajando'],['él / ella / usted','**estaba** trabajando'],['nosotros/-as','**estábamos** trabajando'],['vosotros/-as','**estabais** trabajando'],['ellos / ellas / ustedes','**estaban** trabajando']]}},
    {art:{timeline:{w:700,h:190,now:.95,title:'SÜREN EYLEM + ARAYA GİREN OLAY',marks:[{at:.15,to:.75,kind:'wave',text:'estaba duchándome',label:'süren eylem'},{at:.5,text:'sonó el timbre',label:'olay',c:'#D9633B',lift:30}]}}},
    {formula:['estaba + gerundio','+','cuando','+','indefinido']},
    {formula:['mientras','+','imperfecto / estaba + gerundio','+','indefinido']}
  ],
  uso:[
    {h:'Kesintiye uğrayan eylem: estaba + gerundio … cuando + indefinido', ex:[['Estaba duchándome cuando sonó el timbre.','Duş alıyordum, kapı zili çaldı.'],['Estábamos cenando cuando se fue la luz.','Akşam yemeği yiyorduk, elektrikler gitti.'],['¿Qué estabas haciendo cuando te llamé?','Seni aradığımda ne yapıyordun?']]},
    {h:'Önce olay, sonra süren durum', ex:[['Cuando llegué, mis padres estaban viendo la tele.','Vardığımda annemle babam televizyon izliyordu.'],['Me llamaste cuando estaba conduciendo.','Araba kullanırken aradın beni.']]},
    {h:'MIENTRAS: “-ken”', ex:[['Mientras cocinaba, escuchaba la radio.','Yemek yaparken radyo dinliyordum. (iki süren eylem)'],['Mientras estábamos en la playa, nos robaron la bolsa.','Biz plajdayken çantamızı çaldılar.']]},
    {h:'Estaba + gerundio mu, imperfecto mu?', p:'Çoğu zaman ikisi de doğrudur. <b>Estaba + gerundio</b> eylemin tam o anda <b>sürmekte</b> olduğunu daha güçlü vurgular.',
     ex:[['Leía / Estaba leyendo cuando llegaste.','Sen geldiğinde okuyordum.']]},
    {h:'Bitmiş eylem için kullanılmaz', p:'Eylem tamamlanmış ve sonra başka bir olay olmuşsa iki fiil de indefinido olur.',
     ex:[['Cuando terminé de cenar, salí a pasear.','Yemeği bitirince yürüyüşe çıktım.']],
     blocks:[{tr:'Türkçe “-iyordum” → <b>estaba + -ndo</b> / imperfecto · “-dı” → <b>indefinido</b>. “-ken” → <b>mientras</b>.'}]}
  ],
  ej:[
    {t:'fill', title:'ESTABA + GERUNDIO ile tamamla.', es:'Complete con ESTABA + gerundio.', example:'(yo) <b>Estaba trabajando</b> cuando llamaste. (trabajar)', items:[
      '(Nosotros) [estábamos comiendo] cuando llegó Juan. (comer)','Ella [estaba durmiendo] cuando sonó el despertador. (dormir)','¿Qué [estabas haciendo] a las ocho? (hacer)','Los niños [estaban jugando] en el jardín cuando empezó a llover. (jugar)',
      'Yo [estaba leyendo] cuando se fue la luz. (leer)','¿[Estabais viendo] la tele cuando os llamé? (ver)','Mi padre [estaba conduciendo] cuando vio el accidente. (conducir)','(Yo) [estaba duchándome|me estaba duchando] cuando sonó el teléfono. (ducharse)']},
    {t:'fill', title:'İki fiili de doğru zamanda yaz.', es:'Complete con estaba + gerundio e indefinido.', items:[
      'Cuando (yo) [llegué] a casa, mi hermano [estaba estudiando|estudiaba]. (llegar, estudiar)','(Nosotros) [estábamos paseando|paseábamos] por el parque cuando [empezó] a nevar. (pasear, empezar)',
      'Mientras Ana [estaba cocinando|cocinaba], Luis [puso] la mesa. (cocinar, poner)','El ladrón [entró] mientras (nosotros) [estábamos durmiendo|dormíamos]. (entrar, dormir)',
      '¿Qué [estabas haciendo|hacías] cuando te [llamé]? (hacer, llamar)','(Yo) [vi] a Marta mientras [estaba esperando|esperaba] el autobús. (ver, esperar)']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Estaba duchándome cuando {sonaba|sonó*} el timbre.','Cuando llegaste, yo {cocinaba*|cociné} la cena.','Mientras {veía*|vi} la película, me dormí.','{Estuve|Estaba*} trabajando cuando me llamaste.',
      'Cuando {terminé*|estaba terminando} el examen, me fui a casa.','Los niños {estaban jugando*|estuvieron jugando} cuando su madre los llamó.']},
    {t:'free', title:'Dün saat 8’de, 13’te ve 21’de ne yapıyordun? Bir de o sırada olan bir şeyi ekle.', es:'¿Qué estaba haciendo ayer a las 8, a las 13 y a las 21?', items:['A las 8…','A las 13…','A las 21…'],
      model:['A las 8 estaba desayunando cuando me llamó mi jefe.','A las 13 estaba comiendo con unos compañeros.','A las 21 estaba viendo una serie y me quedé dormido.']}
  ],
  resumen:['estaba / estabas / estaba / estábamos / estabais / estaban + gerundio.','Süren eylem (estaba + -ndo / imperfecto) + araya giren olay (indefinido).','cuando + indefinido · mientras + imperfecto.'],
  mistakes:[['Estuve leyendo cuando llamaste.','Estaba leyendo cuando llamaste.','Kesilen eylem → estaba.'],['Mientras comí, sonó el teléfono.','Mientras comía, sonó el teléfono.','mientras + süren eylem.']]
});
