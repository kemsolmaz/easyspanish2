VG.unit({
  n:21,
  intro:'Türkçedeki “çok” kelimesi İspanyolcada iki farklı kelimeye ayrılır: sıfat ve zarfın önünde <b class="hl">muy</b>, isimle ve fiille <b class="hl">mucho</b>. Benzer şekilde “iyi” de ikiye ayrılır: isimle <b class="hl">bueno</b> (sıfat), fiille <b class="hl">bien</b> (zarf).',
  observe:{
    alt:'muy / mucho ve bueno / bien',
    panels:[
      { bg:'lav', items:[
        {p:'laptop', x:150, y:236, s:.8},
        {ch:'ana', id:'a', x:250, flip:true, mood:'talk'},{ch:'luis', id:'l', x:75, mood:'sleepy'},{p:'sweat', x:100, y:150, front:true},
        {say:'Trabajas **mucho**.', by:'a', x:240, y:50, tr:'Çok çalışıyorsun.'},
        {say:'Sí, y estoy\n**muy** cansado.', by:'l', x:90, y:110, tr:'Evet, ve çok yorgunum.'} ] },
      { bg:'rose', items:[
        {p:'cake', x:160, y:240},
        {ch:'abuela', id:'g', x:70, mood:'grin'},{ch:'abuelo', id:'o', x:255, flip:true, mood:'talk'},
        {say:'¡Qué **buena**\nestá la tarta!', by:'o', x:235, y:50, tr:'Pasta ne güzel olmuş!'},
        {say:'Cocino **bien**, ¿eh?', by:'g', x:90, y:110, tr:'İyi yemek yaparım, değil mi?'} ] },
      { bg:'mint', items:[
        {p:'dog', x:230, y:250, s:1.3},
        {ch:'javi', id:'j', x:90, mood:'grin', pose:'point'},
        {say:'Es un **buen** perro.', by:'j', x:130, y:60, tr:'İyi bir köpek.'} ] }
    ],
    q:'<b class="hl">mucho</b> + fiil (trabajas mucho) · <b class="hl">muy</b> + sıfat (muy cansado) · <b class="hl">buena</b> (la tarta) · <b class="hl">bien</b> + fiil (cocino bien) · <b class="hl">buen</b> + eril tekil isim (buen perro).'
  },
  forma:[
    {table:{cap:'Hangisi nerede?', head:['Kelime','Ne ile kullanılır?','Örnek'], rows:[
      ['**muy**','sıfat · zarf (değişmez)','muy alto, muy bien, muy cerca'],['**mucho, -a, -os, -as**','isim (ona uyar)','mucho dinero, mucha gente, muchos libros, muchas veces'],['**mucho**','fiil (değişmez, fiilden sonra)','Sara come mucho.'],
      ['**bueno, -a, -os, -as**','isim (sıfat)','una película buena, unos amigos buenos'],['**buen**','eril tekil ismin önünde','un buen padre, buen día'],['**bien**','fiil (zarf)','Cantas bien. Está bien.']]}},
    {table:{cap:'Aynı mantık: kısalan sıfatlar', head:['Tam biçim','Eril tekil ismin önünde','Örnek'], rows:[['bueno','**buen**','un buen libro'],['malo','**mal**','un mal día'],['primero / tercero','**primer / tercer**','el primer piso'],['alguno / ninguno','**algún / ningún**','algún problema'],['grande','**gran** (her iki cinsiyet)','una gran ciudad (= büyük/harika)']]}}
  ],
  uso:[
    {h:'MUY: sıfat ve zarfın önünde, hiç değişmez', ex:[['Estoy muy cansada, me voy a dormir.','Çok yorgunum, yatmaya gidiyorum.'],['Vive muy cerca de aquí.','Buraya çok yakın oturuyor.'],['Habla muy rápido.','Çok hızlı konuşuyor.']]},
    {h:'MUCHO + isim: isme uyar', ex:[['No necesito mucho dinero.','Çok paraya ihtiyacım yok.'],['Había mucha gente en la cola.','Kuyrukta çok insan vardı.'],['Ha dicho muchas cosas interesantes.','Çok ilginç şeyler söyledi.']]},
    {h:'Fiil + MUCHO: değişmez', ex:[['Sara no come mucho.','Sara çok yemek yemez.'],['Te quiero mucho.','Seni çok seviyorum.'],['¿Llueve mucho en tu ciudad?','Şehrinde çok yağmur yağar mı?']],
     blocks:[{mistakes:[['muy mucho','muchísimo','“Çok çok” için muchísimo.'],['Te quiero muy.','Te quiero mucho.','Fiilden sonra mucho.'],['Hay muy gente.','Hay mucha gente.','İsimle mucho/a.']]}]},
    {h:'BUENO / BUEN: sıfat', p:'Diğer sıfatlar gibi isme uyar; eril tekil ismin <b>önüne</b> gelince <b>-o</b>’yu kaybeder.',
     ex:[['Raúl es bueno con todo el mundo.','Raúl herkese karşı iyi kalpli.'],['Esta película es muy buena.','Bu film çok iyi.'],['Rafael es un buen padre.','Rafael iyi bir baba.']]},
    {h:'BIEN: zarf (fiili niteler)', ex:[['Eso está bien.','Bu iyi / tamam.'],['¿Cómo estás? — Muy bien, gracias.','Nasılsın? — Çok iyiyim, teşekkürler.'],['Esa falda te queda muy bien.','O etek sana çok yakışıyor.']],
     blocks:[{tip:'<b>¿Qué tal la comida?</b> → <i>Está muy buena</i> (yemek lezzetli: estar + bueno) · <i>Comemos bien aquí</i> (burada iyi yemek yeriz: fiil + bien).'}]},
    {h:'Türkçe “çok” ve “iyi”', blocks:[{tr:'“çok güzel” → <b>muy</b> bonito · “çok kitap” → <b>muchos</b> libros · “çok çalışmak” → trabajar <b>mucho</b>. “iyi bir öğretmen” → un <b>buen</b> profesor · “iyi konuşmak” → hablar <b>bien</b>.'}]}
  ],
  ej:[
    {t:'choice', title:'MUY mi, MUCHO/A/OS/AS mı?', es:'Elija MUY o MUCHO, -A, -OS, -AS.', items:[
      'En la cola del cine había {muy|mucha*} gente.','A {muchos*|muy} niños no les gustan las verduras.','No puedo comprar ese abrigo, es {muy*|mucho} caro.','La casa de Mari Carmen es {muy*|mucha} bonita.',
      'Paloma y Jaime tienen {muy|muchos*} amigos.','En Madrid, en verano, hace {mucho*|muy} calor.','El padre de Teresa está {muy*|mucho} enfermo.','A nosotros nos gusta {mucho*|muy} la música clásica.',
      'Jaime está cansado porque trabaja {mucho*|muy}.','¿Tu coche gasta {mucha*|muy} gasolina?','Todavía quedan {muy|muchas*} habitaciones libres.','Vivo {muy*|mucho} lejos del centro.']},
    {t:'fill', title:'BUENO / BUENA / BUENOS / BUENAS / BUEN / BIEN yaz.', es:'Complete con BUENO, -A, -OS, -AS, BUEN o BIEN.', example:'Fumar no es <b>bueno</b>.', items:[
      'Este es un [buen] coche, ¡lléveselo!','Esa falda te queda muy [bien].','Has hecho un [buen] negocio, de verdad.','María dice que su hijo es muy [bueno].',
      'En Málaga siempre hace [buen] tiempo.','¿Y su madre? — Está muy [bien], gracias.','No es [bueno] comer tanta carne.','Estas fresas están muy [buenas].','Mis vecinos son muy [buenos] conmigo.','Hablas español muy [bien].']},
    {t:'fill', title:'MUCHO kelimesini isme uydur.', es:'Concuerde MUCHO.', items:[
      'Tengo [mucha] hambre.','Hay [muchos] coches en la calle.','No tengo [mucho] tiempo.','Lo he intentado [muchas] veces.','Bebe [mucha] agua.','Tiene [muchos] amigos en Chile.']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Hoy es un {mal*|malo} día para salir.','Es el {primero|primer*} día de clase.','Madrid es una {gran*|grande} ciudad.','¿Hay {algún*|alguno} problema?','Este ejercicio está {bueno|bien*}.','Ha sido un {buen*|bien} año.']}
  ],
  resumen:['<b>muy</b> + sıfat/zarf (değişmez).','<b>mucho/-a/-os/-as</b> + isim · fiil + <b>mucho</b>.','<b>bueno/-a/-os/-as</b> sıfat; eril tekil ismin önünde <b>buen</b>.','<b>bien</b> zarf: fiili niteler.'],
  mistakes:[['muy mucho','muchísimo','İkisi birlikte olmaz.'],['un bueno libro','un buen libro','Eril tekil isimden önce buen.'],['Hablas bueno.','Hablas bien.','Fiili niteleyen zarf bien.']]
});
