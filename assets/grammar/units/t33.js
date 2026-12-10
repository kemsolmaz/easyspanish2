VG.unit({
  n:33,
  intro:'Şimdiye kadar zamirleri parça parça gördük: özne (yo, tú…), dönüşlü (me, te, se…), nesne (lo, le…) ve edattan sonra gelenler (mí, ti…). Bu tekrar ünitesi hepsini tek tabloda topluyor ve en çok karıştırılan <b class="hl">se / le</b> farkını çalıştırıyor.',
  observe:{
    alt:'Şahıs zamirlerinin farklı biçimleri',
    panels:[
      { bg:'sky', items:[
        {p:'chair', x:250, y:240, s:1.2},
        {ch:'medico', id:'m', x:100, pose:'point', mood:'talk'},
        {say:'**Siéntese**, por favor.', by:'m', x:140, y:56, tr:'Oturun, lütfen.'} ] },
      { bg:'rose', items:[
        {ch:'ana', id:'a', x:80, mood:'grin'},{ch:'elena', id:'e', x:250, flip:true, mood:'talk'},
        {say:'**A mí me** encanta\nla música cubana.', by:'a', x:100, y:40, tr:'Ben Küba müziğine bayılırım.'},
        {say:'¿Sí? **A mí** no **me**\ngusta mucho.', by:'e', x:230, y:108, tr:'Öyle mi? Ben pek sevmem.'} ] },
      { bg:'mint', items:[
        {ch:'luis', id:'l', x:80, mood:'talk', pose:'wave'},{ch:'javi', id:'j', x:250, flip:true, mood:'grin'},
        {say:'¿Vienes **conmigo**\nal cine?', by:'l', x:100, y:42, tr:'Benimle sinemaya gelir misin?'},
        {say:'¡Claro! Voy **contigo**.', by:'j', x:235, y:110, tr:'Tabii! Seninle geliyorum.'} ] }
    ],
    q:'<b class="hl">se</b> (siéntese: dönüşlü), <b class="hl">a mí me</b> (edat + zamir ve dolaylı nesne birlikte), <b class="hl">conmigo / contigo</b> (con + mí / ti).'
  },
  forma:[
    {table:{cap:'Tüm şahıs zamirleri', head:['Özne','Dönüşlü','Doğrudan nesne','Dolaylı nesne','Edattan sonra'], rows:[
      ['yo','me','me','me','**mí** (conmigo)'],['tú','te','te','te','**ti** (contigo)'],['él','se','lo (le)','le (se)','él'],['ella','se','la','le (se)','ella'],['usted','se','lo / la','le (se)','usted'],
      ['nosotros/-as','nos','nos','nos','nosotros/-as'],['vosotros/-as','os','os','os','vosotros/-as'],['ellos / ellas','se','los / las','les (se)','ellos / ellas'],['ustedes','se','los / las','les (se)','ustedes']]}},
    {formula:['(a + mí)','+','me','+','gusta']}
  ],
  uso:[
    {h:'Zamirler çekimli fiilden önce; emir, mastar ve gerundio’da sona bitişebilir', ex:[['Siéntese, por favor.','Oturun lütfen.'],['¿Qué haces? — Estoy afeitándome.','Ne yapıyorsun? — Tıraş oluyorum.'],['¿Quieres darme ese cuaderno?','O defteri bana verir misin?']]},
    {h:'İki zamir: önce dolaylı, sonra doğrudan', ex:[['¿Te han traído el vaso de agua? — No, todavía no me lo han traído.','Bardak suyu getirdiler mi? — Hayır, henüz getirmediler.']]},
    {h:'Dolaylı nesne zamiri, kişi söylense bile tekrar edilir', ex:[['¿Le has dado tu dirección a José Manuel? — No, se la daré mañana.','José Manuel’e adresini verdin mi? — Hayır, yarın vereceğim.'],['A mis padres les encanta viajar.','Annemle babam seyahat etmeye bayılır.']]},
    {h:'SE mi LE mi?', blocks:[{cards:[
      {title:'SE', c:'teal', items:['Dönüşlü: Verónica <b>se</b> acostó pronto.','Karşılıklı: Milagros y Adrián <b>se</b> han divorciado.','le/les + lo/la yerine: <b>se</b> lo di.']},
      {title:'LE / LES', c:'coral', items:['Dolaylı nesne (ona/onlara): <b>Le</b> dolía el estómago.','gustar tipi: A Andrés no <b>le</b> queda bien.','A mi madre no <b>le</b> parece bien.']}
    ]}]},
    {h:'Edattan sonra: mí, ti, conmigo, contigo', p:'Edatlardan (a, para, de, con, sin, por…) sonra özne biçimi kullanılır; sadece <b>yo → mí</b> ve <b>tú → ti</b> değişir. <b>con</b> ile özel biçimler: <b>conmigo, contigo</b>.',
     ex:[['Este regalo es para ti.','Bu hediye senin için.'],['¿Vienes conmigo?','Benimle geliyor musun?'],['No puedo vivir sin ti.','Sensiz yaşayamam.'],['Hablan de ella.','Ondan bahsediyorlar.']],
     blocks:[{warn:'<b>mí</b> (zamir) aksanlıdır, <b>mi</b> (iyelik: mi casa) aksansız. <b>ti</b> ise asla aksan almaz.'}]}
  ],
  ej:[
    {t:'choice', title:'SE mi LE mi?', es:'Complete con SE o LE.', items:[
      'Anoche Verónica {se*|le} acostó pronto porque {se|le*} dolía el estómago.','Milagros y Adrián {se*|le} han divorciado.','A Andrés no {se|le*} queda bien el pelo largo.','Los sábados los Rodríguez {se*|le} quedan en casa.',
      'Ángel y Clara {se*|le} casaron en diciembre.','A mi madre no {se|le*} parece bien la idea.','¿Y tu marido? — {Se*|Le} ha quedado abajo con unos amigos.','¿Has dado el libro a Pedro? — Sí, {se*|le} lo di ayer.',
      '¿Qué {se|le*} pasa a tu hermana?','Mi abuelo {se*|le} levanta a las seis.']},
    {t:'fill', title:'Edattan sonraki zamiri yaz.', es:'Complete con el pronombre.', items:[
      'Este café es para [ti]. (tú)','¿Quieres venir [conmigo]? (con + yo)','Siempre piensa en [ella]. (ella)','No me voy sin [vosotros]. (vosotros)',
      'Hablo [contigo] mañana. (con + tú)','A [mí] me gusta mucho. (yo)','Este paquete es para [usted]. (usted)','Lo hago por [ti]. (tú)']},
    {t:'fill', title:'Uygun zamiri yaz.', es:'Complete con el pronombre adecuado.', items:[
      'A nosotros [nos] gusta mucho el mar.','¿Dónde están mis gafas? — [Las] tienes en la cabeza.','Mi hermana [se] ducha por la noche.','¿[Te] han traído el periódico? — No, no me [lo] han traído.',
      'A los niños [les] encantan los dibujos animados.','¿Has visto a Juan? — Sí, [lo|le] vi ayer.','Estas flores son para ti: [te] las he comprado yo.','¿[Os] apetece un café, chicos?']},
    {t:'choice', title:'Zamirin yeri: doğru cümleyi seç.', es:'Elija la frase correcta.', items:[
      {q:'(ducharse, yo) Ahora…', o:['Voy a ducharme.','Voy a me duchar.','Voy ducharme.'], a:0},{q:'(el libro, a ella)', o:['Se lo he dado.','Le lo he dado.','He se lo dado.'], a:0},
      {q:'(sentarse, usted)', o:['Siéntese.','Se siente.','Siéntase.'], a:0},{q:'(a mí, gustar)', o:['A mí me gusta.','A me gusta.','Mí gusta.'], a:0}]}
  ],
  resumen:['Özne · dönüşlü · doğrudan · dolaylı · edattan sonra: beş ayrı biçim (tabloya bak).','Sıra: dolaylı + doğrudan; le/les + lo/la → se.','Edattan sonra mí, ti; con → conmigo, contigo.','se: dönüşlü/karşılıklı/le yerine · le: dolaylı nesne.'],
  mistakes:[['con mí','conmigo','Özel biçim.'],['para yo','para mí','Edattan sonra mí.'],['A mí gusta.','A mí me gusta.','me zamiri şart.'],['para tí','para ti','ti aksansız.']]
});
