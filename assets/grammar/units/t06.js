VG.unit({
  n:6,
  intro:'En sık kullanılan fiillerin çoğu düzensizdir. İyi haber: düzensizlikler rastgele değil, <b>gruplar</b> hâlinde gelir. Kök ünlüsü değişen fiiller (<b class="hl">quiero, puedo, pido</b>), sadece <b>yo</b>’da düzensiz olanlar (<b class="hl">hago, salgo, conozco</b>) ve tamamen düzensizler (<b class="hl">voy, sé, doy</b>).',
  observe:{
    alt:'Düzensiz fiilleri gösteren üç sahne',
    panels:[
      { bg:'rose', items:[
        {p:'pizza', x:240, y:196, s:1.2},
        {ch:'pablo', id:'p', x:90, mood:'grin', pose:'point'},
        {say:'¡**Quiero** pizza!', by:'p', x:120, y:70, tr:'Pizza istiyorum!'} ] },
      { bg:'sky', items:[
        {p:'clock', x:255, y:70, h:6, m:0, s:1.1},
        {ch:'luis', id:'l', x:110, mood:'talk', pose:'shrug'},
        {say:'Hoy no **puedo**,\n**salgo** a las seis.', by:'l', x:130, y:52, tr:'Bugün olmaz, altıda çıkıyorum.'} ] },
      { bg:'sand', items:[
        {ch:'camarero', id:'c', x:240, flip:true},{ch:'elena', id:'e', x:85, mood:'talk'},
        {say:'**Pido** una ensalada.', by:'e', x:105, y:34, tr:'Bir salata istiyorum (sipariş).'},
        {say:'¿Y qué **quiere** beber?', by:'c', x:225, y:110, tr:'Ne içmek istersiniz?'} ] }
    ],
    q:'quer- → <b class="hl">quie</b>ro, pod- → <b class="hl">pue</b>do, ped- → <b class="hl">pi</b>do, sal- → sal<b class="hl">go</b>. Kök değişiyor ama ekler düzenli.'
  },
  forma:[
    {art:{boot:{title:'QUERER (e → ie)', rows:[['qu**ie**ro','queremos'],['qu**ie**res','queréis'],['qu**ie**re','qu**ie**ren']]}, cap:'Kök değişimi “çizme”nin içinde olur: yo, tú, él, ellos. Nosotros ve vosotros düzenli kalır.'}},
    {table:{cap:'Kök ünlüsü değişen fiiller', head:['Değişim','Örnek çekim','Bu gruptaki fiiller'], rows:[
      ['e → **ie**','qu**ie**ro, qu**ie**res, qu**ie**re, queremos, queréis, qu**ie**ren','empezar, pensar, cerrar, entender, preferir, sentir, despertar'],
      ['o → **ue**','p**ue**do, p**ue**des, p**ue**de, podemos, podéis, p**ue**den','volver, dormir, contar, encontrar, costar, recordar, soñar'],
      ['u → **ue**','j**ue**go, j**ue**gas, j**ue**ga, jugamos, jugáis, j**ue**gan','(sadece jugar)'],
      ['e → **i** (-ir)','p**i**do, p**i**des, p**i**de, pedimos, pedís, p**i**den','servir, repetir, vestir, seguir, elegir']]}},
    {table:{cap:'Sadece “yo”da düzensiz olanlar', head:['Grup','yo','Diğer şahıslar'], rows:[
      ['-go','hacer → **hago**, poner → **pongo**, salir → **salgo**, traer → **traigo**','haces, pones, sales, traes (düzenli)'],
      ['-go + kök değişimi','tener → **tengo**, venir → **vengo**, decir → **digo**','tienes, vienes, dices'],
      ['-zco','conocer → **conozco**, conducir → **conduzco**, traducir → **traduzco**','conoces, conduces, traduces'],
      ['diğer','ver → **veo**, saber → **sé**, dar → **doy**, caber → **quepo**','ves, sabes, das, cabes']]}},
    {table:{cap:'Tamamen düzensiz: IR ve OÍR', head:['Şahıs','IR (gitmek)','OÍR (duymak)'], rows:[
      ['yo','**voy**','**oigo**'],['tú','**vas**','**oyes**'],['él / ella / usted','**va**','**oye**'],['nosotros/-as','**vamos**','oímos'],['vosotros/-as','**vais**','oís'],['ellos / ellas / ustedes','**van**','**oyen**']]}}
  ],
  uso:[
    {h:'e → ie: querer, empezar, preferir, cerrar, pensar…', ex:[['La película empieza a las nueve.','Film dokuzda başlıyor.'],['¿Qué prefieres, té o café?','Ne tercih edersin, çay mı kahve mi?'],['Las tiendas cierran a las ocho.','Dükkânlar sekizde kapanıyor.'],['No entiendo esta palabra.','Bu kelimeyi anlamıyorum.']]},
    {h:'o → ue / u → ue: poder, volver, dormir, costar, jugar…', ex:[['¿Puedes abrir la ventana?','Pencereyi açabilir misin?'],['¿Cuánto cuesta este libro?','Bu kitap ne kadar?'],['Mi hijo duerme nueve horas.','Oğlum dokuz saat uyuyor.'],['¿Juegas al fútbol?','Futbol oynar mısın?']]},
    {h:'e → i (sadece -ir fiilleri): pedir, servir, repetir, vestir', ex:[['Siempre pido lo mismo.','Hep aynı şeyi sipariş ederim.'],['¿Puede repetir, por favor?','Tekrar eder misiniz, lütfen?'],['En este bar sirven unas tapas buenísimas.','Bu barda harika tapaslar servis ediyorlar.']]},
    {h:'Birinci şahısta -go, -zco', ex:[['Hago deporte tres veces por semana.','Haftada üç kez spor yaparım.'],['Salgo de casa a las ocho.','Evden sekizde çıkarım.'],['Tengo dos hermanos.','İki kardeşim var.'],['No conozco a tu novio.','Sevgilini tanımıyorum.']],
     blocks:[{tip:'<b>tener, venir, decir</b> hem -go’ludur (tengo, vengo, digo) hem de diğer şahıslarda kök değiştirir (tienes, vienes, dices).'}]},
    {h:'Tamamen düzensizler: ir, ser, estar, saber, dar, ver', ex:[['Voy al gimnasio los lunes.','Pazartesileri spor salonuna giderim.'],['No sé dónde está.','Nerede olduğunu bilmiyorum.'],['Te doy mi número.','Sana numaramı veriyorum.'],['¿Vamos al cine?','Sinemaya gidelim mi?']]},
    {h:'Saber mi, conocer mi?', blocks:[{cards:[
      {title:'SABER', sub:'bilgi, beceri', c:'teal', items:['Sé la respuesta.','¿Sabes nadar? (yüzmeyi bilir misin?)','No sé dónde vive.']},
      {title:'CONOCER', sub:'tanımak, görmüş olmak', c:'coral', items:['Conozco a tu hermana. (kişi → a)','¿Conoces Sevilla?','No conozco este restaurante.']}
     ]}]}
  ],
  ej:[
    {t:'fill', title:'Kök değişimli fiilleri çek.', es:'Complete con el presente.', example:'Yo <b>quiero</b> un café. (querer)', items:[
      'El concierto [empieza] a las diez. (empezar)','Mis hijos [duermen] la siesta. (dormir)','¿Cuánto [cuestan] estas manzanas? (costar)','Nosotros [queremos] ir a la playa. (querer)',
      '¿Tú [puedes] venir mañana? (poder)','Yo siempre [pido] paella. (pedir)','¿A qué hora [vuelves] a casa? (volver)','Vosotros [preferís] el tren, ¿verdad? (preferir)',
      'Mi padre [juega] al ajedrez. (jugar)','Ellos no [entienden] nada. (entender)','Los camareros [sirven] la comida. (servir)','Yo no [recuerdo] su nombre. (recordar)']},
    {t:'fill', title:'“yo” biçimini yaz.', es:'Escriba la forma de YO.', example:'hacer → <b>hago</b>', items:[
      'poner → [pongo]','salir → [salgo]','tener → [tengo]','venir → [vengo]','decir → [digo]','conocer → [conozco]','traducir → [traduzco]','saber → [sé]','dar → [doy]','ver → [veo]','traer → [traigo]','ir → [voy]']},
    {t:'choice', title:'SABER mi, CONOCER mi?', es:'Elija SABER o CONOCER.', items:[
      '¿{Sabes*|Conoces} hablar alemán?','No {sé|conozco*} a nadie en esta ciudad.','¿{Sabéis|Conocéis*} Granada?','Yo no {sé*|conozco} cocinar.',
      '¿{Sabe*|Conoce} usted a qué hora sale el tren?','{Sé|Conozco*} un restaurante muy bueno.']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Nosotros {podemos*|puedemos} ayudarte.','¿Vosotros {queréis*|quieréis} algo?','Yo {hago*|hace} los deberes por la tarde.','Ella {dice*|dece} la verdad.',
      'Ellos {vienen*|venen} en coche.','Yo {conozco*|conoco} a tu padre.','¿Tú {oyes*|oíes} ese ruido?','Ustedes {van*|vais} al cine, ¿no?']},
    {t:'write', title:'Özneyi “yo” yap.', es:'Cambie a la primera persona.', example:'Él sale temprano. → <b>Salgo temprano.</b>', items:[
      ['Ella pone la mesa.','Pongo la mesa.|Yo pongo la mesa.'],['Tú tienes razón.','Tengo razón.|Yo tengo razón.'],['Él conduce muy bien.','Conduzco muy bien.|Yo conduzco muy bien.'],
      ['Usted hace la cena.','Hago la cena.|Yo hago la cena.'],['Ella no sabe nada.','No sé nada.|Yo no sé nada.'],['Él va a clase.','Voy a clase.|Yo voy a clase.']]},
    {t:'free', title:'Hafta sonları ne yaparsın? En az dört düzensiz fiil kullan.', es:'¿Qué hace los fines de semana?', items:['1.','2.','3.','4.'],
      model:['Los sábados duermo hasta las diez.','Hago la compra y salgo con mis amigos.','El domingo voy al campo con mi familia.','Por la noche vuelvo pronto a casa.']}
  ],
  resumen:['e→ie, o→ue, e→i değişimleri <b>yo, tú, él, ellos</b>’ta olur; nosotros/vosotros düzenli.','-go: hago, pongo, salgo, traigo, tengo, vengo, digo.','-zco: conozco, conduzco, traduzco.','ir: <b>voy, vas, va, vamos, vais, van</b>.'],
  mistakes:[['nosotros puedemos','nosotros podemos','Çizmenin dışında kök değişmez.'],['yo hace','yo hago','hacer → hago.'],['Sé a tu hermano.','Conozco a tu hermano.','Kişiyi tanımak → conocer.']]
});
