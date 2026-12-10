VG.unit({
  n:22,
  intro:'<b class="hl">Futuro imperfecto</b> (hablaré, comeré) geleceği anlatır: tahminler, sözler, kararlar. Yapısı çok kolaydır: <b>mastarın tamamına</b> ekler eklenir. Ayrıca şimdiki zamanla ilgili tahmin yürütmek için de kullanılır: <i>Serán las diez</i> (“Saat ondur herhâlde”).',
  observe:{
    alt:'Gelecek zaman',
    panels:[
      { bg:'night', items:[
        {p:'star', x:240, y:50},{p:'star', x:280, y:90, s:.7},{p:'star', x:200, y:80, s:.5},
        {ch:'pablo', id:'p', x:100, mood:'grin'},
        {think:'De mayor **seré**\nastronauta.', by:'p', x:160, y:120, tr:'Büyüyünce astronot olacağım.'} ] },
      { bg:'sky', items:[
        {p:'rain', x:240, y:70},
        {ch:'luis', id:'l', x:100, mood:'talk', pose:'point'},
        {say:'Mañana **lloverá**\nen el norte.', by:'l', x:120, y:56, tr:'Yarın kuzeyde yağmur yağacak.'} ] },
      { bg:'sand', items:[
        {ch:'elena', id:'e', x:80, mood:'talk'},{ch:'carlos', id:'c', x:245, flip:true, mood:'grin'},
        {say:'¿**Vendrás** a\nmi fiesta?', by:'e', x:100, y:40, tr:'Partime gelecek misin?'},
        {say:'¡Claro! **Iré**\ncon Marta.', by:'c', x:230, y:110, tr:'Tabii! Marta’yla geleceğim.'} ] }
    ],
    q:'ser<b class="hl">é</b>, llover<b class="hl">á</b>, ir<b class="hl">é</b>: mastarın sonuna ek. <b class="hl">vendrás</b> ise düzensiz kökten (vendr-).'
  },
  forma:[
    {formula:['hablar / comer / vivir','+','-é, -ás, -á, -emos, -éis, -án']},
    {table:{cap:'Düzenli gelecek zaman', head:['Şahıs','HABLAR','COMER','VIVIR'], rows:[
      ['yo','hablar**é**','comer**é**','vivir**é**'],['tú','hablar**ás**','comer**ás**','vivir**ás**'],['él / ella / usted','hablar**á**','comer**á**','vivir**á**'],
      ['nosotros/-as','hablar**emos**','comer**emos**','vivir**emos**'],['vosotros/-as','hablar**éis**','comer**éis**','vivir**éis**'],['ellos / ellas / ustedes','hablar**án**','comer**án**','vivir**án**']],
      note:'Üç grubun ekleri tamamen aynıdır. nosotros dışındaki tüm biçimler aksanlıdır.'}},
    {table:{cap:'Düzensiz kökler (ekler aynı)', head:['Mastar','Kök','yo','Mastar','Kök','yo'], rows:[
      ['tener','**tendr-**','tendré','poder','**podr-**','podré'],['poner','**pondr-**','pondré','saber','**sabr-**','sabré'],['salir','**saldr-**','saldré','haber','**habr-**','habrá (hay)'],['venir','**vendr-**','vendré','querer','**querr-**','querré'],['hacer','**har-**','haré','decir','**dir-**','diré']]}},
    {art:{timeline:{w:700,h:170,now:.3,title:'GELECEK',marks:[{at:.55,text:'iré',label:'mañana'},{at:.78,text:'viviré',label:'en 2030'},{at:.95,text:'seré',label:'de mayor',lift:12}]}}}
  ],
  uso:[
    {h:'Gelecekteki eylemler ve tahminler', p:'Tipik zaman ifadeleri: <b>mañana, pasado mañana, la semana que viene, el próximo año, dentro de dos días, algún día</b>.',
     ex:[['El año que viene viviré en Valencia.','Gelecek yıl Valensiya’da yaşayacağım.'],['Mañana hará sol en todo el país.','Yarın tüm ülkede hava güneşli olacak.'],['Dentro de cien años no habrá coches de gasolina.','Yüz yıl sonra benzinli araba olmayacak.']]},
    {h:'Söz verme ve karar', ex:[['Te llamaré esta noche, te lo prometo.','Bu akşam seni arayacağım, söz.'],['No volveré a fumar.','Bir daha sigara içmeyeceğim.']]},
    {h:'Koşul cümlesinde: si + presente → futuro', ex:[['Si hace buen tiempo, iremos a la playa.','Hava güzel olursa plaja gideceğiz.'],['Si estudias, aprobarás.','Çalışırsan geçersin.']], blocks:[{tip:'<b>si</b>’den sonra asla futuro gelmez: <s class="wrong">Si lloverá</s> → <b>Si llueve</b>, no saldremos. (Tema 31)'}]},
    {h:'Futuro mu, ir a mı?', blocks:[{cards:[
      {title:'IR A + mastar', c:'teal', items:['Yakın, kesinleşmiş plan: <i>Esta tarde voy a ver a Ana.</i>','Şu anki işarete dayanan tahmin: <i>¡Va a llover!</i>','Günlük konuşmada daha yaygın.']},
      {title:'FUTURO', c:'coral', items:['Daha uzak / genel tahmin: <i>Algún día viviré en el campo.</i>','Söz, karar: <i>Te ayudaré.</i>','Hava durumu, haber dili, resmî dil.']}
     ]}]},
    {h:'Şimdi hakkında tahmin (olasılık)', p:'Emin olmadığımız şimdiki bir durum için futuro kullanılır.',
     ex:[['¿Qué hora es? — No sé, serán las diez.','Saat kaç? — Bilmiyorum, ondur herhâlde.'],['¿Dónde está Juan? — Estará en el trabajo.','Juan nerede? — İştedir muhtemelen.']]}
  ],
  ej:[
    {t:'fill', title:'Gelecek zamanla çek.', es:'Complete con el futuro.', example:'Mañana (yo) <b>trabajaré</b> en casa. (trabajar)', items:[
      'El próximo verano (nosotros) [viajaremos] a México. (viajar)','¿(Tú) [vendrás] a la cena? (venir)','Mañana [hará] mucho frío. (hacer)','Ellos [vivirán] en el campo. (vivir)',
      '(Yo) te [diré] la verdad. (decir)','¿Cuándo [sabremos] los resultados? (saber)','Vosotros [tendréis] que esperar. (tener)','El tren [saldrá] a las ocho. (salir)',
      'Usted no [podrá] aparcar aquí. (poder)','(Yo) [pondré] la mesa. (poner)','En la fiesta [habrá] mucha gente. (haber)','¿Qué [querrán] los niños para cenar? (querer)']},
    {t:'write', title:'IR A yerine gelecek zamanı kullan.', es:'Cambie IR A + infinitivo por el futuro.', example:'Voy a viajar a Perú. → <b>Viajaré a Perú.</b>', items:[
      ['Vamos a comer a las dos.','Comeremos a las dos.'],['Va a llover mañana.','Lloverá mañana.|Mañana lloverá.'],['¿Vas a hacer la cena?','¿Harás la cena?'],
      ['No van a venir.','No vendrán.'],['Voy a salir pronto.','Saldré pronto.'],['¿Qué vais a decir?','¿Qué diréis?']]},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Si {tendré|tengo*} tiempo, te {llamaré*|llamaría}.','Mañana {saliré|saldré*} temprano.','¿Dónde está Ana? — No sé, {estará*|está será} en casa.','El año que viene {haceré|haré*} un curso de cocina.','Nosotros {podremos*|poderemos} ayudarte.','Te lo {prometeré|prometo*}: no {lo diré*|lo diceré} a nadie.']},
    {t:'free', title:'On yıl sonra hayatın nasıl olacak? Tahmin et.', es:'¿Cómo será su vida dentro de diez años?', items:['Trabajo','Casa','Familia','Otros'],
      model:['Dentro de diez años tendré mi propia escuela de idiomas.','Viviré en una casa cerca del mar.','Mis hijos hablarán tres idiomas.','Viajaré a Latinoamérica todos los veranos.']}
  ],
  resumen:['Mastar + <b>-é, -ás, -á, -emos, -éis, -án</b>.','Düzensiz kökler: tendr-, pondr-, saldr-, vendr-, podr-, sabr-, habr-, querr-, har-, dir-.','Kullanım: tahmin, söz, karar, uzak plan; şimdi hakkında olasılık.','si + presente, ana cümlede futuro.'],
  mistakes:[['teneré','tendré','tener → tendr-.'],['Si lloverá…','Si llueve…','si’den sonra presente.'],['haceré','haré','hacer → har-.']]
});
