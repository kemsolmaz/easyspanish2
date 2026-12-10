VG.unit({
  n:19,
  intro:'İspanya İspanyolcasında iki geçmiş zaman yan yana yaşar. <b class="hl">He ido</b> (perfecto) içinde bulunduğumuz zaman dilimine bağlıdır; <b class="hl">fui</b> (indefinido) bitmiş, kapanmış bir zamana aittir. Seçimi çoğu zaman cümledeki <b>zaman ifadesi</b> belirler.',
  observe:{
    alt:'Perfecto ve indefinido karşılaştırması',
    panels:[
      { bg:'sky', items:[
        {ch:'ana', id:'a', x:75, mood:'talk', pose:'phone'},{ch:'luis', id:'l', x:250, flip:true},
        {say:'¿Quién **ha llamado**\nhoy?', by:'a', x:100, y:40, tr:'Bugün kim aradı?'},
        {say:'Hoy **ha llamado** Marta.\nAyer **llamó** tu madre.', by:'l', x:205, y:100, tr:'Bugün Marta aradı. Dün annen aradı.'} ] },
      { bg:'rose', items:[
        {ch:'luis', id:'l', x:80, pose:'give', holds:'bag', mood:'grin'},{ch:'ana', id:'a', x:250, flip:true, mood:'surprised'},
        {say:'Mira, te **he\ncomprado** un bolso.', by:'l', x:95, y:42, tr:'Bak, sana bir çanta aldım.'},
        {say:'¡Pero si **compré**\nuno la semana pasada!', by:'a', x:215, y:102, tr:'Ama geçen hafta bir tane almıştım!'} ] },
      { bg:'lav', items:[
        {ch:'pablo', id:'p', x:70, mood:'talk'},{ch:'abuelo', id:'o', x:240, flip:true},
        {say:'¿**Has estado**\nen Japón?', by:'p', x:80, y:110, tr:'Japonya’da bulundun mu?'},
        {say:'Sí, **estuve**\nallí en 1985.', by:'o', x:245, y:60, tr:'Evet, 1985’te oradaydım.'} ] }
    ],
    q:'<b class="hl">hoy / alguna vez</b> → perfecto. <b class="hl">ayer / la semana pasada / en 1985</b> → indefinido. Deneyim sorusu perfecto, “ne zaman” bilgisi gelince indefinido.'
  },
  forma:[
    {art:{timeline:{w:700,h:200,now:.84,title:'İKİ GEÇMİŞ',marks:[{at:.6,to:.97,kind:'box',label:'HOY · ESTA SEMANA · YA · NUNCA',c:'#2F7D6E'},{at:.7,text:'he ido',c:'#2F7D6E'},{at:.18,text:'fui',label:'en 2015'},{at:.42,text:'fui',label:'ayer'}]}, cap:'Kutu şimdiyi içine alıyor → perfecto · Kutunun dışında, kapanmış zaman → indefinido'}},
    {cards:[
      {title:'PRETÉRITO PERFECTO', sub:'he / has / ha + -ado/-ido', c:'teal', items:['hoy, esta mañana, esta tarde','esta semana, este mes, este año','últimamente, hasta ahora','ya, todavía no, aún no','alguna vez, nunca, (x) veces']},
      {title:'PRETÉRITO INDEFINIDO', sub:'hablé, comí, fui…', c:'coral', items:['ayer, anteayer, anoche','el lunes, el otro día','la semana pasada, el año pasado','en 2015, en mayo','hace dos días / tres años']}
    ]}
  ],
  uso:[
    {h:'Zaman ifadesi belirler', ex:[['Últimamente he ido mucho al cine.','Son zamanlarda sinemaya çok gittim.'],['El domingo pasado me encontré con Luis en el cine.','Geçen pazar sinemada Luis’e rastladım.'],['Este fin de semana no he salido.','Bu hafta sonu dışarı çıkmadım.'],['Estuve en Brasil hace mucho tiempo.','Uzun zaman önce Brezilya’da bulundum.']]},
    {h:'ya ve todavía genelde perfecto ile', ex:[['¿Ha llegado ya tu padre? — No, todavía no ha llegado.','Baban geldi mi? — Hayır, henüz gelmedi.']]},
    {h:'Zaman ifadesi yoksa: genelde perfecto', ex:[['¿Has visto mis fotos?','Fotoğraflarımı gördün mü?'],['Victoria ha cambiado de trabajo.','Victoria iş değiştirdi.']]},
    {h:'Deneyimden ayrıntıya geçiş', p:'Konuşma “hiç … mi?” sorusuyla perfecto başlar; zaman ya da ayrıntı verilince indefinido’ya geçilir.',
     ex:[['¿Has probado el sushi? — Sí, lo probé en Japón, el año pasado.','Hiç suşi denedin mi? — Evet, geçen yıl Japonya’da denedim.'],['¿Has hecho algún curso de cocina? — Sí, hice uno cuando era joven.','Hiç yemek kursuna gittin mi? — Evet, gençken bir tane yaptım.']]},
    {h:'Tarihsel olaylar ve ölmüş kişiler: indefinido', ex:[['Colón llegó a América en 1492.','Kolomb 1492’de Amerika’ya vardı.'],['Mozart vivió y murió en el siglo XVIII.','Mozart 18. yüzyılda yaşadı ve öldü.']]},
    {h:'Latin Amerika’da', p:'Latin Amerika’nın büyük bölümünde günlük konuşmada <b>indefinido</b> çok daha yaygındır: <i>¿Ya comiste? Hoy trabajé mucho.</i> Bu tamamen doğrudur; sadece bölgesel bir tercihtir.',
     blocks:[{tr:'Türkçede “gittim” ile “gitmişim” arasındaki fark (görülen/duyulan geçmiş) burada <b>işe yaramaz</b>. İspanyolcada önemli olan, eylemin <b>şimdiyi içine alan</b> bir zaman dilimine mi yoksa <b>kapanmış</b> bir zamana mı ait olduğudur.'}]}
  ],
  ej:[
    {t:'choice', title:'Doğru zamanı seç.', es:'Elija el tiempo correcto.', items:[
      'Ayer {he visto|vi*} a Carmen en el metro.','Esta mañana {he desayunado*|desayuné} muy poco.','¿{Has estado*|Estuviste} alguna vez en Canarias?','El año pasado {hemos ido|fuimos*} a Grecia.',
      'Todavía no {he terminado*|terminé} el informe.','Colón {ha descubierto|descubrió*} América en 1492.','Hoy {ha hecho*|hizo} mucho calor.','Hace tres meses {hemos visto|vimos*} una exposición muy buena.',
      'Este año {he leído*|leí} muchas novelas.','El lunes pasado no {han ido|fueron*} a trabajar.','¿{Has recibido*|Recibiste} alguna carta hoy?','Anoche no {he podido|pude*} dormir.']},
    {t:'fill', title:'Perfecto ya da indefinido ile tamamla.', es:'Complete con el pretérito perfecto o indefinido.', items:[
      'España [ha cambiado] mucho en los últimos años. (cambiar)','Anoche (nosotros) [cenamos] en casa de Lola. (cenar)','Mi padre [vivió] en Alemania cuando era joven. (vivir)','Sr. González, ¿por qué [ha llegado] tarde hoy? (llegar)',
      'El verano pasado (nosotros) [pasamos] las vacaciones en Italia. (pasar)','Yo nunca [he conocido] a una persona como ella. (conocer)','Mi abuelo [murió] hace poco tiempo. (morir)','Esta semana Isabel ya [ha ido] tres veces al gimnasio. (ir)',
      '¿[Habéis visto] la última película de Amenábar? (ver)','En 2019 mis padres [compraron] una casa en la costa. (comprar)']},
    {t:'choice', title:'Altı çizili zaman doğru mu?', es:'¿Es correcto el tiempo?', items:[
      {q:'Hace dos horas <b>he visto</b> un accidente.', o:['Doğru','Yanlış → vi'], a:1},{q:'Esta noche no <b>he podido</b> dormir nada.', o:['Doğru','Yanlış → pude'], a:0},
      {q:'Últimamente <b>vi</b> muchas películas.', o:['Doğru','Yanlış → he visto'], a:1},{q:'¿<b>Visteis</b> a María el domingo?', o:['Doğru','Yanlış → habéis visto'], a:0},
      {q:'Estas vacaciones <b>he ido</b> a Escocia.', o:['Doğru','Yanlış → fui'], a:0},{q:'En 2010 <b>he terminado</b> la carrera.', o:['Doğru','Yanlış → terminé'], a:1}]},
    {t:'free', title:'Bugün yaptığın beş şeyi ve geçen ay yaptığın beş şeyi yaz.', es:'Escriba lo que ha hecho hoy y lo que hizo el mes pasado.', items:['Hoy…','El mes pasado…'],
      model:['Hoy he dado dos clases, he comido con mi hermano y he ido al banco.','El mes pasado fui a Capadocia, conocí a unos españoles y vi un globo aerostático por primera vez.']}
  ],
  resumen:['Perfecto: hoy, esta semana, este año, ya, todavía no, alguna vez, nunca, zaman yoksa.','Indefinido: ayer, anoche, el año pasado, en 2015, hace + süre.','Deneyim → perfecto; ayrıntı ve zaman → indefinido.','Latin Amerika’da indefinido daha yaygın.'],
  mistakes:[['Ayer he comido paella.','Ayer comí paella.','ayer kapanmış bir zaman.'],['Hoy fui al médico. (İspanya)','Hoy he ido al médico.','hoy şimdiyi içine alır.'],['En 2010 he viajado a Perú.','En 2010 viajé a Perú.','Tarih → indefinido.']]
});
