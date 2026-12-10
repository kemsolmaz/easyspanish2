VG.unit({
  n:20,
  intro:'İyi bir konuşma sadece cümle kurmak değil, karşındakine <b>tepki vermektir</b>. Bu ünitede katılma (<b class="hl">yo también / yo tampoco</b>), katılmama (<b class="hl">yo no / yo sí</b>), şaşırma, üzülme ve sevinme kalıplarını öğreniyoruz.',
  observe:{
    alt:'Tepki kalıpları',
    pw:250,
    panels:[
      { bg:'sand', items:[{p:'cup', x:125, y:224},{ch:'ana', id:'a', x:60, mood:'talk'},{ch:'luis', id:'l', x:195, flip:true, mood:'grin'},
        {say:'Me gusta el café.', by:'a', x:80, y:46, tr:'Kahveyi severim.'},{say:'**A mí también**.', by:'l', x:185, y:104, tr:'Ben de.'}] },
      { bg:'lav', items:[{ch:'javi', id:'j', x:60, mood:'sleepy'},{ch:'marta', id:'m', x:195, flip:true, mood:'neutral'},
        {say:'No quiero salir\nesta noche.', by:'j', x:85, y:44, tr:'Bu gece çıkmak istemiyorum.'},{say:'**Yo tampoco**.', by:'m', x:185, y:110, tr:'Ben de istemiyorum.'}] },
      { bg:'mint', items:[{p:'ticket', x:125, y:222},{ch:'elena', id:'e', x:60, mood:'grin', pose:'both'},{ch:'carlos', id:'c', x:200, flip:true, mood:'surprised'},
        {say:'¡Me ha tocado\nla lotería!', by:'e', x:85, y:40, tr:'Bana piyango çıktı!'},{say:'¡**Qué suerte**!', by:'c', x:190, y:110, tr:'Ne şans!'}] },
      { bg:'rose', items:[{p:'cat', x:125, y:236, s:.8},{ch:'sofia', id:'s', x:60, mood:'sad'},{ch:'pablo', id:'p', x:200, flip:true, mood:'sad'},
        {say:'Mi gato está\nenfermo.', by:'s', x:80, y:70, tr:'Kedim hasta.'},{say:'¡**Qué pena**!', by:'p', x:195, y:120, tr:'Ne yazık!'}] }
    ],
    q:'Olumlu cümleye katılırken <b class="hl">también</b>, olumsuz cümleye katılırken <b class="hl">tampoco</b>. gustar tipi fiillerde <b class="hl">a mí</b>.'
  },
  forma:[
    {table:{cap:'Katılmak ve katılmamak', head:['Duyduğun cümle','Katılıyorum','Katılmıyorum'], rows:[
      ['Olumlu: Yo trabajo mucho.','**Yo también.**','**Yo no.**'],['Olumsuz: Yo no fumo.','**Yo tampoco.**','**Yo sí.**'],
      ['Olumlu (gustar): Me gusta el té.','**A mí también.**','**A mí no.**'],['Olumsuz (gustar): No me gusta el té.','**A mí tampoco.**','**A mí sí.**']],
      note:'Normal fiillerde <b>yo</b> (tú, nosotros…), gustar/encantar/doler gibi fiillerde <b>a mí</b> (a ti, a nosotros…) kullanılır.'}},
    {table:{cap:'Duygusal tepkiler', head:['Durum','İfade'], rows:[['Şaşkınlık','¡No me digas! · ¿De verdad? · ¿En serio?'],['Üzüntü','¡Qué pena! · ¡Qué lástima!'],['Sevinç','¡Qué bien! · ¡Qué suerte! · ¡Genial!'],['Tebrik','¡Enhorabuena! · ¡Felicidades!'],['Başsağlığı / özür','Lo siento (mucho).'],['Sıkıntı','¡Qué rollo! · ¡Qué horror!']]}}
  ],
  uso:[
    {h:'Katılmak: también / tampoco', ex:[['Yo quiero ir al cine. — Yo también.','Sinemaya gitmek istiyorum. — Ben de.'],['A mí me ha gustado la película. — A mí también.','Ben filmi beğendim. — Ben de.'],['Yo no quiero un cigarrillo. — Yo tampoco.','Sigara istemem. — Ben de istemem.'],['A mí no me gusta el café. — A mí tampoco.','Kahveyi sevmem. — Ben de sevmem.']]},
    {h:'Katılmamak: yo no / yo sí', ex:[['Yo quiero ir a la playa. — Yo no, prefiero la montaña.','Ben plaja gitmek istiyorum. — Ben istemiyorum, dağı tercih ederim.'],['A mí me encanta esquiar. — Pues a mí no.','Kayak yapmaya bayılırım. — Ben hiç sevmem.'],['Yo no quiero ir a la discoteca. — Yo sí.','Diskoya gitmek istemiyorum. — Ben istiyorum.']]},
    {h:'Şaşkınlık', ex:[['¿Sabes? Susana y Miguel han tenido trillizos. — ¡No me digas!','Biliyor musun? Susana ve Miguel’in üçüzleri oldu. — Yok artık!']]},
    {h:'Üzüntü, sevinç, tebrik, başsağlığı', ex:[['Se me han quemado los libros en el incendio. — ¡Qué pena!','Yangında kitaplarım yandı. — Ne yazık!'],['Me han dado la beca. — ¡Qué bien! ¡Enhorabuena!','Bursu bana verdiler. — Ne güzel! Tebrikler!'],['Hoy es mi cumpleaños. — ¡Felicidades!','Bugün doğum günüm. — İyi ki doğdun!'],['Se ha muerto mi abuelo. — Lo siento mucho.','Dedem vefat etti. — Çok üzüldüm, başın sağ olsun.']],
     blocks:[{tip:'<b>¡Enhorabuena!</b> bir başarıyı (sınav, iş, bebek) kutlar; <b>¡Felicidades!</b> hem başarı hem doğum günü/bayram için kullanılır.'}]},
    {h:'Türkçe “ben de” iki anlama gelir', blocks:[{tr:'Türkçede “Ben de” hem olumlu hem olumsuz cümleye cevap olabilir (“Ben de gitmiyorum” yerine sık sık sadece “Ben de” deriz). İspanyolcada olumsuz cümleye <b>yo también</b> denmez; <b>yo tampoco</b> denir.'},{mistakes:[['— No me gusta. — A mí también no.','— No me gusta. — A mí tampoco.']]}]}
  ],
  ej:[
    {t:'choice', title:'Katıl: doğru cevabı seç.', es:'Muestre acuerdo.', items:[
      'Yo vivo en el centro. — {Yo también*|Yo tampoco|A mí también}.','No me gustan los lunes. — {A mí tampoco*|Yo tampoco|A mí también}.','Yo no tengo coche. — {Yo también|Yo tampoco*|A mí tampoco}.',
      'Me encanta el mar. — {Yo también|A mí también*|A mí tampoco}.','Nosotros no comemos carne. — {Nosotros tampoco*|Nosotros también|A nosotros tampoco}.','Me duele la espalda. — {A mí también*|Yo también}.']},
    {t:'choice', title:'Katılma: doğru cevabı seç.', es:'Muestre desacuerdo.', items:[
      'Yo trabajo los sábados. — {Yo no*|Yo sí|A mí no}.','No me gusta el fútbol. — {Yo sí|A mí sí*|A mí no}.','Yo no bebo café. — {Yo sí*|Yo no|A mí sí}.',
      'Me encantan los gatos. — {A mí no*|Yo no|A mí sí}.','Yo no sé nadar. — {Yo sí*|Yo tampoco|A mí sí}.','Nos gusta madrugar. — {A nosotros no*|Nosotros no}.']},
    {t:'match', title:'Duruma uygun tepkiyi eşleştir.', es:'Relacione cada situación con su reacción.', pairs:[
      ['He aprobado el examen de conducir.','¡Enhorabuena!'],['Mañana es mi cumpleaños.','¡Felicidades!'],['Ha muerto el perro de mi vecina.','Lo siento mucho.'],
      ['No puedo ir a tu fiesta, estoy enferma.','¡Qué pena!'],['Mi jefe me ha subido el sueldo.','¡Qué suerte!'],['Marta se casa con su profesor de yoga.','¡No me digas!']]},
    {t:'fill', title:'Cevabı tamamla.', es:'Complete la respuesta.', items:[
      'A Juan le gusta la ópera. — Pues a mí [no]. Me aburre.','Yo no voy a la reunión. — Yo [tampoco], estoy muy ocupado.','A ellos no les gustan las películas de miedo. — A nosotros [tampoco].',
      'Yo estudio francés. — ¡Yo [también]! ¿Dónde estudias?','No me apetece salir. — A mí [sí], vamos un rato.','Yo prefiero el té. — Yo [no], prefiero el café.']}
  ],
  resumen:['Olumlu → <b>también</b> (katıl) / <b>no</b> (katılma).','Olumsuz → <b>tampoco</b> (katıl) / <b>sí</b> (katılma).','gustar tipi fiillerde <b>a mí, a ti, a nosotros…</b>.','¡No me digas! · ¡Qué pena! · ¡Qué suerte! · ¡Enhorabuena! · Lo siento.'],
  mistakes:[['— No fumo. — Yo también no.','— No fumo. — Yo tampoco.','Olumsuz cümleye tampoco.'],['— Me gusta. — Yo también.','— Me gusta. — A mí también.','gustar → a mí.']]
});
