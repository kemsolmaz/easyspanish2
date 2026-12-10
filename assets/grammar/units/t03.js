VG.unit({
  n:3,
  intro:'<b class="hl">Estar</b> bir şeyin <b>nerede</b> olduğunu ve <b>şu anki durumunu</b> anlatır. <b class="hl">Hay</b> ise “var” demektir: bir şeyin var olup olmadığını söyler. İkisi de Türkçede “-de / var” gibi küçük eklerle anlatılır, bu yüzden karıştırılmaları çok kolaydır.',
  observe:{
    alt:'Estar ve hay kullanımını gösteren üç sahne',
    panels:[
      { bg:'sand', items:[
        {p:'table', x:235, y:206, w:130},{p:'keys', x:220, y:192},
        {ch:'marta', id:'m', x:80, mood:'talk', pose:'shrug'},
        {say:'¿Dónde **están**\nlas llaves?', by:'m', x:110, y:52, tr:'Anahtarlar nerede?'},
        {say:'**Están** en la mesa.', x:232, y:128, notail:true, c:'#FFF8E1', tr:'Masanın üstündeler.'} ] },
      { bg:'sky', items:[
        {p:'bank', x:225, y:180, s:1.05},
        {ch:'javi', id:'j', x:70, mood:'sad'},
        {say:'¡Uf! El banco\n**está** cerrado.', by:'j', x:110, y:46, tr:'Off! Banka kapalı.'} ] },
      { bg:'mint', items:[
        {p:'fridge', x:225, y:180},
        {ch:'ana', id:'a', x:80, mood:'talk', pose:'point'},
        {say:'Solo **hay** un huevo\ny dos cervezas.', by:'a', x:130, y:44, tr:'Sadece bir yumurta ve iki bira var.'} ] }
    ],
    q:'Konum ve durum için <b class="hl">estar</b> (están en la mesa, está cerrado); bir şeyin varlığı için <b class="hl">hay</b> (hay un huevo).'
  },
  forma:[
    {tables:[
      {cap:'ESTAR — presente', head:['Şahıs','ESTAR'], rows:[['yo','**estoy**'],['tú','**estás**'],['él / ella / usted','**está**'],['nosotros/-as','**estamos**'],['vosotros/-as','**estáis**'],['ellos / ellas / ustedes','**están**']]},
      {cap:'HAY — tek biçim, değişmez', head:['HAY +','Örnek'], rows:[['un / una','hay **un** libro'],['unos / unas','hay **unos** libros'],['sayı','hay **dos** cervezas'],['mucho/-a/-os/-as','hay **mucha** gente'],['artikelsiz çoğul','hay **flores**'],['¿hay…? / no hay…','¿hay leche? — no hay']]}
    ]},
    {warn:'Estar’ın vurgulu hecesine dikkat: <b>está</b> (o, -de / durumda) ile <b>esta</b> (bu, işaret sıfatı) farklı kelimelerdir.'}
  ],
  uso:[
    {h:'Estar: yer, konum', ex:[['Las llaves están en la mesa.','Anahtarlar masada.'],['¿Está tu madre en casa?','Annen evde mi?'],['Madrid está en el centro de España.','Madrid İspanya’nın ortasında.']]},
    {h:'Estar: değişebilen durum, his, hal', p:'Şu an böyle olan ama değişebilecek durumlar estar ile anlatılır.',
     ex:[['Carlos está enfermo.','Carlos hasta.'],['Tu habitación está sucia.','Odan kirli.'],['¿Cómo estás? — Estoy bien, gracias.','Nasılsın? — İyiyim, teşekkürler.'],['La tienda está abierta hasta las ocho.','Dükkân sekize kadar açık.']]},
    {h:'Hay: bir şeyin var olup olmadığı', p:'<b>Hay</b>, haber fiilinin değişmez biçimidir. Tekil ve çoğulda aynıdır.',
     ex:[['¿Hay una farmacia por aquí cerca?','Buralarda bir eczane var mı?'],['En la nevera hay cervezas.','Buzdolabında bira var.'],['No hay leche para todos.','Herkese yetecek süt yok.'],['Mira, allí hay un cajero automático.','Bak, orada bir bankamatik var.']]},
    {h:'HAY mi, ESTÁ mı? Belirli mi, belirsiz mi?', p:'Bilinen, belirli bir şeyin <b>yeri</b> sorulduğunda <b>estar</b>; bilinmeyen bir şeyin <b>varlığı</b> söz konusuysa <b>hay</b> kullanılır. Hay’dan sonra <b>el/la/los/las</b> ve <b>mi/tu/su…</b> gelmez.',
     blocks:[{cards:[
       {title:'HAY + belirsiz', c:'teal', items:['Hay **un** banco en la plaza.','Hay **dos** parques en mi barrio.','No hay **ningún** problema.']},
       {title:'EL/LA/MI… + ESTAR', c:'coral', items:['**El** banco está en la plaza.','**Mis** padres están en el parque.','¿Dónde está **la** estación?']}
     ]},{art:{scene:{h:200, panels:[
       {w:330, bg:'sky', items:[{p:'house',x:90,y:140,s:.9},{p:'tree',x:220,y:128,s:.8},{p:'tree',x:285,y:138,s:.6},{label:'Hay **un** parque.', x:165, y:40, fs:17, font:'serif', box:'#fff'}]},
       {w:330, bg:'rose', items:[{p:'tree',x:120,y:128,s:.8},{p:'museum',x:240,y:120,s:.8},{label:'**El** parque **está** al lado del museo.', x:165, y:40, fs:15, font:'serif', box:'#fff'}]}
     ]}, cap:'İlk söz: hay + un · İkinci söz (artık bilinen): el + está'}}]},
    {h:'Soru kalıpları', ex:[['¿Dónde está el baño? — Al fondo, a la derecha.','Tuvalet nerede? — Dipte, sağda.'],['¿Hay un baño por aquí?','Buralarda tuvalet var mı?'],['¿Cuántos alumnos hay en tu clase?','Sınıfında kaç öğrenci var?']]}
  ],
  ej:[
    {t:'fill', title:'ESTAR fiilini doğru çekimle yaz.', es:'Complete con la persona correcta de ESTAR.', example:'Yo <b>estoy</b> en casa.', items:[
      'Ustedes [están] en el hotel.','Usted y yo [estamos] cansados.','Ella [está] en la oficina.','Vosotros [estáis] muy guapos hoy.',
      'Tú [estás] contento con tu trabajo.','Ricardo y yo [estamos] en la playa.','Tu hermana y tú [estáis] en el jardín.','Mi madre y Loli [están] en el mercado.',
      'La nevera [está] vacía.','Yo [estoy] harta de esperar.']},
    {t:'choice', title:'HAY, ESTÁ ya da ESTÁN?', es:'Complete con HAY / ESTÁ / ESTÁN.', items:[
      '¿Dónde {hay|está|están*} mis llaves?','No {hay*|está|están} dinero para el pan.','Perdone, ¿{hay*|está|están} un banco por aquí cerca?',
      'Al lado de mi casa {hay*|está|están} un supermercado nuevo.','Por favor, ¿dónde {hay|está|están*} los servicios?','Mañana no {hay*|está|están} clase, es fiesta.',
      'El teléfono {hay|está*|están} allí, al lado de la televisión.','¿{Hay|Está*|Están} Juan en casa?','En la cocina solo {hay*|está|están} una mesa y dos sillas.',
      '¿Y las niñas? — {Hay|Está|Están*} en su habitación.','¿{Hay*|Está|Están} naranjas para hacer zumo?','¿Dónde {hay|está*|están} la estación de tren?']},
    {t:'fill', title:'Kutudaki kelimelerle durum anlat (ESTAR + sıfat).', es:'Complete con ESTAR + adjetivo.', box:['cansada','enfermo','sucios','abierta','nerviosos','fría'], items:[
      'He trabajado diez horas: [estoy] [cansada].','Pedro tiene fiebre: [está] [enfermo].','Los platos [están] [sucios], hay que lavarlos.',
      'La farmacia [está] [abierta] hasta las diez.','Mañana tenemos un examen: [estamos] [nerviosos].','La sopa [está] [fría], ¿la calientas?']},
    {t:'write', title:'Örnekteki gibi soru kur.', es:'Siga el modelo.', example:'libros / esta biblioteca → <b>¿Cuántos libros hay en esta biblioteca?</b>', items:[
      ['turistas / este hotel','¿Cuántos turistas hay en este hotel?'],['alumnos / la clase','¿Cuántos alumnos hay en la clase?'],['sillas / la cocina','¿Cuántas sillas hay en la cocina?'],
      ['cervezas / la nevera','¿Cuántas cervezas hay en la nevera?'],['personas / la fila','¿Cuántas personas hay en la fila?']]},
    {t:'free', title:'Mahalleni anlat: neler var, nerede?', es:'Describa su barrio con HAY y ESTAR.', items:['¿Qué hay en tu barrio?','¿Dónde está tu casa?','¿Hay algo que no hay y te gustaría tener?'],
      model:['En mi barrio hay un parque, dos supermercados y muchos cafés.','Mi casa está cerca del metro, al lado de una farmacia.','No hay piscina. ¡Me gustaría tener una!']}
  ],
  resumen:['ESTAR: <b>estoy, estás, está, estamos, estáis, están</b>.','Estar = konum + değişebilen durum.','HAY = var (tekil/çoğul aynı); olumsuz: <b>no hay</b>.','hay + un/una/sayı/artikelsiz · el/la/mi + está.'],
  mistakes:[['Hay el parque en mi barrio.','Hay un parque en mi barrio.','Hay’dan sonra belirli artikel gelmez.'],['¿Hay mi amiga?','¿Está mi amiga?','İyelik sözcüğüyle estar kullanılır.'],['Están dos libros en la mesa.','Hay dos libros en la mesa.','Varlık → hay.'],['La puerta es abierta.','La puerta está abierta.','Şu anki durum → estar.']]
});
