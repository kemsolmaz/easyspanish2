VG.unit({
  n:16,
  intro:'Karşılaştırma için üç kalıp yeter: <b class="hl">más … que</b> (daha), <b class="hl">menos … que</b> (daha az), <b class="hl">tan … como</b> (kadar). Türkçede “Ali’<b>den</b> daha uzun” derken karşılaştırılan şeyi öne alırız; İspanyolcada <b>que</b>’den sonra gelir.',
  observe:{
    alt:'Karşılaştırma yapıları',
    panels:[
      { bg:'sky', items:[
        {ch:'luis', id:'l', x:90, s:1.1},{ch:'pablo', id:'p', x:230, flip:true, mood:'talk'},
        {raw:'<path d="M40,114 L150,114" stroke="#8C6A10" stroke-width="2" stroke-dasharray="4 4"/><path d="M190,160 L290,160" stroke="#8C6A10" stroke-width="2" stroke-dasharray="4 4"/>'},
        {say:'Papá es **más alto\nque** yo.', by:'p', x:225, y:60, tr:'Babam benden daha uzun.'} ] },
      { bg:'rose', items:[
        {ch:'sofia', id:'s', x:90, mood:'talk'},{ch:'nina', id:'n', x:230, flip:true, mood:'grin'},
        {say:'Soy **tan rápida\ncomo** tú.', by:'s', x:110, y:70, tr:'Ben de senin kadar hızlıyım.'} ] },
      { bg:'sand', items:[
        {p:'shirt', x:215, y:130, c:'#2F7D6E'},{p:'shirt', x:275, y:140, c:'#D9633B', s:.9},
        {label:'45 €', x:215, y:178, fs:13, font:'mono', box:'#fff'},{label:'20 €', x:275, y:178, fs:13, font:'mono', box:'#fff'},
        {ch:'marta', id:'m', x:80, mood:'talk', pose:'point'},
        {say:'La verde es **mejor**,\npero **más cara**.', by:'m', x:140, y:46, tr:'Yeşil olan daha iyi ama daha pahalı.'} ] }
    ],
    q:'<b class="hl">más</b> alto <b class="hl">que</b> · <b class="hl">tan</b> rápida <b class="hl">como</b> · <b class="hl">mejor</b> (más bueno yerine).'
  },
  forma:[
    {table:{cap:'Sıfatlarla', head:['Anlam','Kalıp','Örnek'], rows:[['üstünlük','**más** + sıfat + **que**','Ana es más alta que Eva.'],['eksiklik','**menos** + sıfat + **que**','Eva es menos alta que Ana.'],['eşitlik','**tan** + sıfat + **como**','Eva es tan simpática como Ana.']]}},
    {table:{cap:'Düzensiz karşılaştırmalar', head:['Sıfat / zarf','Karşılaştırma'], rows:[['bueno / bien','**mejor** (-es)'],['malo / mal','**peor** (-es)'],['grande (yaş, önem)','**mayor** (-es)'],['pequeño (yaş, önem)','**menor** (-es)']]}},
    {table:{cap:'İsim ve fiillerle', head:['','Kalıp','Örnek'], rows:[
      ['isim','**más / menos** + isim + **que**','Tengo más libros que tú.'],['isim (eşitlik)','**tanto / tanta / tantos / tantas** + isim + **como**','No tengo tanta paciencia como tú.'],
      ['fiil','fiil + **más / menos que**','Mi hijo estudia más que el tuyo.'],['fiil (eşitlik)','fiil + **tanto como**','Él trabaja tanto como ella.']]}}
  ],
  uso:[
    {h:'Üstünlük ve eksiklik', ex:[['Madrid es más grande que Sevilla.','Madrid Sevilla’dan daha büyük.'],['El tren es menos caro que el avión.','Tren uçaktan daha az pahalı.'],['Hoy hace más frío que ayer.','Bugün dünden daha soğuk.']]},
    {h:'Eşitlik: tan … como', ex:[['María no es tan alta como su hermana.','María kız kardeşi kadar uzun değil.'],['Este hotel es tan cómodo como el otro.','Bu otel diğeri kadar rahat.']]},
    {h:'mejor, peor, mayor, menor', p:'<b>mayor / menor</b> çoğunlukla yaşı (büyük/küçük kardeş) ya da önemi anlatır; fiziksel boyut için genelde <b>más grande / más pequeño</b> denir.',
     ex:[['Tu bici es mejor que la mía.','Senin bisikletin benimkinden iyi.'],['Alicia es menor que su hermana Concha.','Alicia, ablası Concha’dan küçük.'],['Mi piso es más pequeño que el tuyo.','Benim dairem seninkinden küçük.'],['Cantas mejor que nosotros.','Bizden iyi şarkı söylüyorsun.']]},
    {h:'tanto isimle uyar, fiille değişmez', ex:[['Nadie tiene tanta suerte como tú.','Kimse senin kadar şanslı değil.'],['¿Alguien tiene tantos libros como ella?','Onun kadar kitabı olan var mı?'],['Él estudia tanto como ella.','O da onun kadar çalışıyor.']],
     blocks:[{mistakes:[['tan dinero como','tanto dinero como','İsimle tanto/a/os/as.'],['Trabaja tan como yo.','Trabaja tanto como yo.','Fiille tanto como.']]}]},
    {h:'En üstünlük (superlativo) — ön bakış', p:'<b>el / la / los / las + (isim) + más + sıfat + de</b>. Çok güçlü bir anlam için <b>-ísimo</b> eki.',
     ex:[['Es el edificio más alto de la ciudad.','Şehrin en yüksek binası.'],['Es la mejor alumna de la clase.','Sınıfın en iyi öğrencisi.'],['Este pastel está buenísimo.','Bu pasta nefis.']]},
    {h:'Sayılarla “más de”', ex:[['Tiene más de cuarenta años.','Kırk yaşından fazla.'],['Hay menos de diez personas.','On kişiden az var.']], blocks:[{tr:'Türkçedeki “-den / -dan daha” → <b>más … que</b>. “… kadar” → <b>tan … como</b> / <b>tanto como</b>. Sayılarla “-den fazla” → <b>más de</b>.'}]}
  ],
  ej:[
    {t:'fill', title:'MÁS, MENOS, TAN, QUE ya da COMO ile tamamla.', es:'Complete.', items:[
      'El avión es [más] rápido [que] el tren.','Juan es [tan] alto [como] su padre.','Mi casa es [menos] grande que la tuya.','Hoy hace [más] calor que ayer.',
      'Este libro no es tan interesante [como] el otro.','Los tomates son más caros [que] las patatas.','El metro es [menos] caro que el taxi.','Mi hermano es tan trabajador [como] yo.']},
    {t:'fill', title:'TANTO / TANTA / TANTOS / TANTAS yaz.', es:'Complete con TANTO, -A, -OS, -AS.', items:[
      'No tengo [tanto] dinero como tú.','Ella no tiene [tanta] paciencia como su madre.','Nunca he visto [tantos] libros.','En mi ciudad no hay [tantas] tiendas como aquí.','Mi hijo come [tanto] como yo.','No hay [tanta] gente como ayer.']},
    {t:'fill', title:'MEJOR, PEOR, MAYOR ya da MENOR yaz.', es:'Complete con MEJOR, PEOR, MAYOR, MENOR.', items:[
      'Tengo 30 años y mi hermano 25: él es [menor] que yo.','Este restaurante es muy bueno, es [mejor] que el de ayer.','Hoy me siento mal, [peor] que ayer.','Mi abuela es [mayor] que mi abuelo.',
      'Tu inglés es [mejor] que el mío.','Estas notas son [peores] que las del año pasado.','Mis hermanos [mayores] viven en Bilbao.','Hablas español [mejor] que yo.']},
    {t:'write', title:'Bilgilere bakarak karşılaştırma cümlesi kur.', es:'Compare.', example:'Ana 1,70 m / Eva 1,60 m (alto) → <b>Ana es más alta que Eva.</b>', items:[
      ['Madrid 3.300.000 hab. / Sevilla 700.000 hab. (grande)','Madrid es más grande que Sevilla.'],['El coche 30.000 € / la moto 8.000 € (caro)','El coche es más caro que la moto.|La moto es menos cara que el coche.'],
      ['Pedro 20 años / Luis 20 años (joven)','Pedro es tan joven como Luis.|Luis es tan joven como Pedro.'],['Tren 3 horas / autobús 5 horas (rápido)','El tren es más rápido que el autobús.|El autobús es menos rápido que el tren.'],['Mi café ★★★ / tu café ★ (bueno)','Mi café es mejor que el tuyo.']]},
    {t:'free', title:'Yaşadığın şehri başka bir şehirle karşılaştır.', es:'Compare dos ciudades.', items:['tamaño','precio','clima','gente'],
      model:['Estambul es más grande que Madrid.','La vida en Madrid es tan cara como en Estambul.','En Madrid hace más calor en verano.','La gente de las dos ciudades es muy abierta.']}
  ],
  resumen:['más / menos + sıfat + <b>que</b> · tan + sıfat + <b>como</b>.','mejor, peor, mayor (yaş), menor (yaş).','İsimle <b>tanto/a/os/as … como</b>; fiille <b>tanto como</b>.','Sayılarla <b>más de / menos de</b>.'],
  mistakes:[['Cantas más bien que yo.','Cantas mejor que yo.','bien zarfının karşılaştırması mejor.'],['tan alto que','tan alto como','Eşitlikte como.'],['más que diez','más de diez','Sayılarla de.']]
});
