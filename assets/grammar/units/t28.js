VG.unit({
  n:28,
  intro:'Aynı ismi tekrar tekrar söylememek için nesne zamirleri kullanılır. <b class="hl">Doğrudan nesne</b> (lo, la, los, las) “neyi / kimi?” sorusunun, <b class="hl">dolaylı nesne</b> (le, les) “kime?” sorusunun cevabıdır. İkisi birlikte gelince <b>le</b> → <b class="hl">se</b> olur: <b>se lo</b> di.',
  observe:{
    alt:'Nesne zamirleri',
    panels:[
      { bg:'sky', items:[
        {ch:'ana', id:'a', x:75, mood:'talk', pose:'shrug'},{ch:'luis', id:'l', x:250, flip:true, pose:'hold', holds:'book', mood:'grin'},
        {say:'¿Dónde está\nmi libro?', by:'a', x:90, y:44, tr:'Kitabım nerede?'},
        {say:'**Lo** tengo yo.', by:'l', x:240, y:110, tr:'Bende (onu ben tutuyorum).'} ] },
      { bg:'rose', items:[
        {p:'gift', x:165, y:248},
        {ch:'elena', id:'e', x:70, mood:'talk'},{ch:'carlos', id:'c', x:255, flip:true},
        {say:'¿**Le** diste el\nregalo a Pablo?', by:'e', x:90, y:44, tr:'Hediyeyi Pablo’ya verdin mi?'},
        {say:'Sí, **se lo** di ayer.', by:'c', x:235, y:110, tr:'Evet, ona dün verdim.'} ] },
      { bg:'mint', items:[
        {ch:'javi', id:'j', x:85, mood:'grin', pose:'give', holds:'flower'},{ch:'marta', id:'m', x:255, flip:true, mood:'surprised'},
        {say:'Son para ti.\n**Te las** he comprado\nen el mercado.', by:'j', x:110, y:52, tr:'Senin için. Onları sana pazardan aldım.'} ] }
    ],
    q:'<b class="hl">lo</b> = el libro · <b class="hl">le</b> = a Pablo · <b class="hl">se lo</b> = a él + el regalo · <b class="hl">te las</b> = a ti + las flores. Zamirler çekimli fiilin önünde.'
  },
  forma:[
    {table:{cap:'Nesne zamirleri', head:['Kişi','Doğrudan (¿qué? / ¿a quién?)','Dolaylı (¿a quién?)'], rows:[
      ['yo','me','me'],['tú','te','te'],['él / usted (eril)','**lo**','**le** (se)'],['ella / usted (dişil)','**la**','**le** (se)'],['nosotros/-as','nos','nos'],['vosotros/-as','os','os'],['ellos / ustedes (eril)','**los**','**les** (se)'],['ellas / ustedes (dişil)','**las**','**les** (se)']],
      note:'Sadece 3. şahısta doğrudan ve dolaylı nesne farklıdır. İspanya’da erkek kişi için doğrudan nesnede <b>le</b> da kabul edilir (leísmo): <i>A Juan le vi ayer.</i>'}},
    {formula:['me / te / se / nos / os','+','lo / la / los / las','+','fiil']},
    {table:{cap:'Zamirlerin yeri', head:['Fiil biçimi','Yer','Örnek'], rows:[['Çekimli fiil','**önünde**','Lo compro. / No lo compro.'],['Mastar','önde **veya** sona bitişik','Lo voy a comprar. = Voy a comprarlo.'],['Gerundio','önde **veya** sona bitişik','Lo estoy leyendo. = Estoy leyéndolo.'],['Olumlu emir','**sona bitişik**','Cómpralo. (Tema 29)']]}}
  ],
  uso:[
    {h:'Doğrudan nesne: lo, la, los, las', p:'Zamir, yerine geçtiği ismin cinsiyet ve sayısına uyar.',
     ex:[['¿Dónde has puesto las llaves? — Las he puesto en la mesa.','Anahtarları nereye koydun? — Masaya koydum.'],['¿Conoces a Elena? — Sí, la conozco.','Elena’yı tanıyor musun? — Evet, tanıyorum.'],['Este pan está buenísimo. ¿Dónde lo compras?','Bu ekmek çok güzel. Nereden alıyorsun?']]},
    {h:'Dolaylı nesne: le, les (+ tekrar)', p:'Dolaylı nesne kişi ismiyle birlikte söylense bile <b>le/les</b> zamiri genelde yine kullanılır.',
     ex:[['Le he escrito a mi abuela.','Nineme yazdım.'],['¿Les has dicho la verdad a tus padres?','Annenle babana gerçeği söyledin mi?'],['Le compré una bici a mi hijo.','Oğluma bir bisiklet aldım.']]},
    {h:'İki zamir birlikte: önce dolaylı, sonra doğrudan', ex:[['¿Te han traído ya el agua? — No, todavía no me la han traído.','Suyu getirdiler mi sana? — Hayır, henüz getirmediler.'],['Nos lo explicó muy bien.','Bize onu çok iyi açıkladı.']]},
    {h:'le / les + lo / la → se lo / se la', p:'İki “l” zamiri yan yana gelemez: <b>le lo</b> yerine <b>se lo</b>.',
     ex:[['¿Le has dado tu dirección a José? — No, se la daré mañana.','José’ye adresini verdin mi? — Hayır, yarın vereceğim.'],['Les mandé las fotos a mis primos. → Se las mandé.','Fotoğrafları kuzenlerime gönderdim. → Onlara gönderdim.']],
     blocks:[{mistakes:[['Le lo di.','Se lo di.']]}]},
    {h:'Türkçe ile fark', blocks:[{tr:'Türkçede nesne çoğu zaman tamamen düşer (“Kitabı aldın mı? — Aldım.”). İspanyolcada fiil tek başına kalmaz; zamir şarttır: <i>¿Has comprado el libro? — Sí, <b>lo</b> he comprado.</i>'}]}
  ],
  ej:[
    {t:'fill', title:'LO, LA, LOS ya da LAS yaz.', es:'Complete con LO, LA, LOS, LAS.', example:'¿Tienes el billete? — Sí, <b>lo</b> tengo.', items:[
      '¿Has visto mis gafas? — No, no [las] he visto.','¿Compras tú el pan? — Sí, yo [lo] compro.','¿Conoces a mis padres? — No, no [los] conozco.','¿Dónde está la leche? — [La] he puesto en la nevera.',
      '¿Has leído este libro? — Sí, [lo] leí el año pasado.','¿Invitamos a Marta y a Ana? — Sí, [las] invito yo.','¿Ves el mar desde tu casa? — Sí, [lo] veo desde la terraza.','¿Has hecho los deberes? — Sí, ya [los] he hecho.',
      '¿Quién tiene la llave? — [La] tiene Pedro.','¿Me llamas mañana? — Sí, [te] llamo a las diez.']},
    {t:'fill', title:'LE ya da LES yaz.', es:'Complete con LE o LES.', items:[
      '[Le] he comprado un regalo a mi madre.','¿[Les] has escrito a tus abuelos?','A Andrés no [le] gusta el pelo largo.','El profesor [les] explicó la lección a los alumnos.',
      '¿Qué [le] pasa a tu hermano?','[Les] dimos las gracias a los vecinos.','Juan [le] presta dinero a su hermana.','A los niños [les] encantan los cuentos.']},
    {t:'write', title:'Altı çizili kelimeleri iki zamirle değiştir.', es:'Sustituya por dos pronombres.', example:'Le doy <b>el libro</b> a Ana. → <b>Se lo doy.</b>', items:[
      ['Le doy las llaves a Pedro.','Se las doy.'],['Te compro el helado.','Te lo compro.'],['Les mandamos la carta a los clientes.','Se la mandamos.'],['Me traes los periódicos.','Me los traes.'],
      ['Le he dicho la verdad a mi jefe.','Se la he dicho.'],['Nos explican el problema.','Nos lo explican.'],['Os regalo estas flores.','Os las regalo.'],['Le pido el coche a mi padre.','Se lo pido.']]},
    {t:'choice', title:'Zamir doğru yerde mi? Doğru cümleyi seç.', es:'Elija la frase correcta.', items:[
      {q:'el libro (onu okuyacağım)', o:['Voy a leerlo.','Voy a lo leer.','Lo voy leer.'], a:0},{q:'la carta (henüz yazmadım)', o:['No la he escrito todavía.','No he la escrito todavía.','No he escrito la todavía.'], a:0},
      {q:'las fotos (ona onları gösteriyorum)', o:['Le las enseño.','Se las enseño.','Las se enseño.'], a:1},{q:'el café (onu içiyorum şu an)', o:['Estoy bebiéndolo.','Estoy lo bebiendo.','Estoy bebiendo lo.'], a:0},
      {q:'el regalo (ona dün verdim)', o:['Se lo di ayer.','Lo se di ayer.','Le lo di ayer.'], a:0},{q:'a ti, la noticia (sana söyleyeceğim)', o:['Te la voy a decir.','La te voy a decir.','Voy a decir te la.'], a:0}]}
  ],
  resumen:['Doğrudan: <b>me, te, lo/la, nos, os, los/las</b>.','Dolaylı: <b>me, te, le, nos, os, les</b>.','Sıra: dolaylı + doğrudan (me lo, te la…); le/les + lo/la → <b>se lo, se la</b>.','Çekimli fiilin önünde; mastar/gerundio’ya bitişebilir; olumlu emre bitişir.'],
  mistakes:[['Le lo dije.','Se lo dije.','le + lo → se lo.'],['He lo visto.','Lo he visto.','Zamir haber’in önüne.'],['¿El libro? Sí, he comprado.','¿El libro? Sí, lo he comprado.','Nesne zamiri düşmez.']]
});
