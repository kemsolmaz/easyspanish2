VG.unit({
  n:31,
  intro:'Cümleleri birbirine bağlamak için dört temel bağlaç: <b class="hl">si</b> (koşul: “-se / -sa”), <b class="hl">porque / como</b> (sebep: “çünkü / -diği için”), <b class="hl">cuando</b> (zaman: “-ince, -diğinde”) ve <b class="hl">pero</b> (karşıtlık: “ama”).',
  observe:{
    alt:'Koşul, sebep, zaman ve karşıtlık',
    panels:[
      { bg:'sky', items:[
        {p:'door', x:265, y:220},
        {ch:'ana', id:'a', x:80, mood:'talk', pose:'wave'},{ch:'pablo', id:'p', x:190, flip:true},
        {say:'**Si** necesitas algo,\nllámame.', by:'a', x:120, y:46, tr:'Bir şeye ihtiyacın olursa beni ara.'} ] },
      { bg:'lav', items:[
        {p:'rain', x:250, y:70},{p:'house', x:250, y:200, s:.7},
        {ch:'luis', id:'l', x:100, mood:'neutral'},
        {say:'**Como** llovía,\nnos quedamos en casa.', by:'l', x:130, y:120, tr:'Yağmur yağdığı için evde kaldık.'} ] },
      { bg:'sand', items:[
        {p:'money', x:250, y:220},{p:'laptop', x:250, y:160, s:.8},
        {ch:'javi', id:'j', x:100, mood:'sad', pose:'shrug'},
        {say:'Trabajo mucho,\n**pero** gano poco.', by:'j', x:130, y:50, tr:'Çok çalışıyorum ama az kazanıyorum.'} ] }
    ],
    q:'<b class="hl">si</b> + presente → emir / futuro / presente · <b class="hl">como</b> cümlenin başında sebep · <b class="hl">pero</b> iki fikri karşılaştırır.'
  },
  forma:[
    {table:{cap:'Koşul: SI + presente', head:['Si … (presente)','Ana cümle','Örnek'], rows:[['si + presente','**presente** (genel gerçek / alışkanlık)','Si podemos, salimos todas las noches.'],['si + presente','**futuro** (gelecek sonuç)','Si hace buen tiempo, iremos a la playa.'],['si + presente','**imperativo** (talimat)','Si me necesitas, llámame.']], note:'<b>si</b>’den sonra asla futuro gelmez.'}},
    {cards:[
      {title:'PORQUE', sub:'sebep — ana cümleden SONRA', c:'teal', items:['Nos quedamos en casa porque hacía frío.','¿Por qué…? — Porque…']},
      {title:'COMO', sub:'sebep — ana cümleden ÖNCE', c:'coral', items:['Como hacía frío, nos quedamos en casa.','(Cümle başında “porque” pek kullanılmaz.)']},
      {title:'CUANDO', sub:'zaman', c:'ink', items:['Cuando llego a casa, llamo a mi padre.','Cuando vivía en Canadá, trabajaba en una fábrica.']},
      {title:'PERO', sub:'karşıtlık', c:'teal', items:['Es caro, pero es muy bueno.','Hablo español, pero no muy bien.']}
    ]}
  ],
  uso:[
    {h:'Koşul cümleleri (si)', p:'İki parça vardır: <b>si</b>’li yan cümle ve ana cümle. Sıra değişebilir; yan cümle öndeyse virgül konur.',
     ex:[['Si vienes a mi casa, te enseñaré las fotos.','Bana gelirsen fotoğrafları gösteririm.'],['Si me encuentro mal mañana, no iré a trabajar.','Yarın kendimi kötü hissedersem işe gitmeyeceğim.'],['Llámame si tienes algún problema.','Bir sorunun olursa beni ara.'],['Si calientas el hielo, se derrite.','Buzu ısıtırsan erir.']]},
    {h:'Sebep: porque ve como', ex:[['Ayer nos quedamos en casa porque hacía mucho frío.','Dün çok soğuk olduğu için evde kaldık.'],['Como hacía mucho frío, nos quedamos en casa.','Çok soğuk olduğu için evde kaldık.'],['Como no me llamaba él, lo llamé yo.','O beni aramadığı için ben onu aradım.']]},
    {h:'Zaman: cuando', p:'Alışkanlıkta <b>cuando + presente</b>, geçmişte <b>cuando + indefinido / imperfecto</b>.',
     ex:[['Normalmente, cuando llego a casa, me ducho.','Genelde eve gelince duş alırım.'],['Cuando empezó a hacer frío, volvimos.','Soğuk başlayınca döndük.'],['Cuando era pequeño, tenía miedo de los perros.','Küçükken köpeklerden korkardım.']]},
    {h:'Karşıtlık: pero', ex:[['Trabaja mucho, pero gana poco.','Çok çalışıyor ama az kazanıyor.'],['¿Hablas español? — Sí, pero todavía no muy bien.','İspanyolca konuşur musun? — Evet ama henüz çok iyi değil.'],['La busqué por todas partes, pero no la encontré.','Her yerde aradım ama bulamadım.']]}
  ],
  ej:[
    {t:'match', title:'Koşul cümlelerini tamamla.', es:'Relacione.', pairs:[
      ['Si tienes hambre,','come algo.'],['Si llueve,','haremos la fiesta dentro.'],['Si puedes,','pasa a buscarme.'],['Si aparcas aquí,','te pondrán una multa.'],
      ['Si el niño llora,','dale el biberón.'],['Si ves a Ricardo,','dale recuerdos.'],['Si te levantas temprano,','iremos a pescar.']]},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Si {hará|hace*} buen tiempo, saldremos a pescar.','Si {vas*|irás} al supermercado, tráeme aceite.','¿Irás al cumpleaños si no te {invita*|invitará}?','Si no {dejan*|dejarán} de gritar, llamaré a la policía.',
      'Si {estarán|están*} en rebajas, me compraré un abrigo.','Si te comes la sopa, te {daré*|darás} un helado.','Si usted necesita papel, {coja*|cogerá} estas hojas.','Si {tengo*|tendré} tiempo, te ayudo.']},
    {t:'fill', title:'COMO ya da PORQUE yaz.', es:'Complete con COMO o PORQUE.', example:'<b>Como</b> hacía frío, no salimos al parque.', items:[
      'Abrí la ventana [porque] hacía mucho calor.','[Como] no podía dormir, me levanté y di un paseo.','Fuimos en tren [porque] no había autobuses.','[Como] estaba enfadado con ella, no la saludé.','No nos bañamos [porque] el agua estaba sucia.','[Como] no tenía dinero, no compré nada.']},
    {t:'fill', title:'SI, COMO, PORQUE, CUANDO ya da PERO yaz.', es:'Complete con SI, COMO, PORQUE, CUANDO o PERO.', items:[
      'Llegó tarde [porque] el despertador no sonó.','La noticia salió en la prensa, [pero] él no se enteró.','[Como] no sabía qué hacer, volvió a casa.','[Si] no te apetece salir, nos quedamos en casa.',
      'Me gustaría ir al cine, [pero] tengo que estudiar.','[Cuando] llego a casa, siempre me quito los zapatos.','[Si] necesitas algo, llámame.','Busqué las llaves por todas partes, [pero] no las encontré.']}
  ],
  resumen:['si + presente → presente / futuro / imperativo (si’den sonra futuro yok).','porque: ana cümleden sonra · como: başta.','cuando: zaman (alışkanlık ya da geçmiş).','pero: karşıtlık.'],
  mistakes:[['Si lloverá, no iré.','Si llueve, no iré.','si + presente.'],['Porque hacía frío, no salí.','Como hacía frío, no salí.','Cümle başında como.']]
});
