VG.unit({
  n:24,
  intro:'<b class="hl">Para</b> ve <b class="hl">por</b> ikisi de Türkçede çoğu zaman “için” diye çevrilir, ama mantıkları farklıdır. <b>Para</b> bir <b>hedefe</b> bakar: kime, nereye, ne amaçla, ne zamana kadar. <b>Por</b> ise <b>sebebe ve yola</b> bakar: neden, nereden geçerek, neyle, ne karşılığında.',
  observe:{
    alt:'para ve por',
    panels:[
      { bg:'rose', items:[
        {ch:'ana', id:'a', x:85, mood:'grin', pose:'give', holds:'gift'},{ch:'luis', id:'l', x:255, flip:true, mood:'surprised'},
        {say:'Este regalo\nes **para** ti.', by:'a', x:95, y:46, tr:'Bu hediye senin için.'} ] },
      { bg:'sky', items:[
        {p:'train', x:200, y:240, s:1.1},{p:'map', x:272, y:44, s:.7},
        {ch:'javi', id:'j', x:70, mood:'talk'},
        {say:'Voy **para** Sevilla;\npaso **por** Córdoba.', by:'j', x:150, y:120, tr:'Sevilla’ya gidiyorum; Kurtuba’dan geçiyorum.'} ] },
      { bg:'sand', items:[
        {p:'shoes', x:240, y:230, s:1.3},{p:'money', x:250, y:160},
        {ch:'elena', id:'e', x:90, mood:'grin'},
        {say:'¡Los compré **por**\nveinte euros!', by:'e', x:130, y:50, tr:'Onları yirmi avroya aldım!'} ] }
    ],
    q:'<b class="hl">para</b> ti (alıcı), <b class="hl">para</b> Sevilla (hedef) · <b class="hl">por</b> Córdoba (geçilen yer), <b class="hl">por</b> veinte euros (karşılık).'
  },
  forma:[
    {art:{svg:'<svg viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="para düz ok hedefe; por yol üzerinden ve arkadan gelen sebep"><rect width="700" height="200" rx="14" fill="#FBF6EA"/><text x="175" y="34" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="24" fill="#2F7D6E">PARA</text><circle cx="60" cy="110" r="10" fill="#16262F"/><path d="M75,110 L270,110" stroke="#2F7D6E" stroke-width="4"/><path d="M262,100 L280,110 L262,120" fill="none" stroke="#2F7D6E" stroke-width="4"/><circle cx="300" cy="110" r="18" fill="none" stroke="#2F7D6E" stroke-width="3"/><circle cx="300" cy="110" r="7" fill="#2F7D6E"/><text x="180" y="160" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="13" fill="#4C5E63">hedef · alıcı · amaç · son tarih</text><line x1="350" y1="20" x2="350" y2="180" stroke="#C9A227" stroke-dasharray="4 5"/><text x="525" y="34" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="24" fill="#D9633B">POR</text><path d="M390,130 Q440,60 520,110 T660,90" stroke="#D9633B" stroke-width="4" fill="none" stroke-dasharray="8 6"/><circle cx="520" cy="110" r="9" fill="#fff" stroke="#D9633B" stroke-width="3"/><text x="520" y="92" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="11" fill="#D9633B">por aquí</text><text x="420" y="74" font-family="IBM Plex Mono, monospace" font-size="20" fill="#D9633B">?</text><text x="525" y="160" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="13" fill="#4C5E63">sebep · geçilen yol · araç · karşılık</text></svg>'}, cap:'PARA düz bir okla hedefe gider · POR yolun içinden geçer ya da eylemi arkadan iten sebebi gösterir.'},
    {cards:[
      {title:'PARA', c:'teal', items:['alıcı: para ti','hedef, yön: salgo para Madrid','amaç: para + mastar (-mek için)','son tarih: para el lunes','görüş: para mí (bence)']},
      {title:'POR', c:'coral', items:['sebep: por la lluvia','geçilen yer: por el parque','araç: por teléfono, por correo','karşılık / fiyat: por 20 euros','günün kısmı: por la mañana','yaklaşık yer/zaman: por aquí, por mayo','teşekkür: gracias por…']}
    ]}
  ],
  uso:[
    {h:'PARA: alıcı ve hedef', ex:[['Este pastel es para la abuela.','Bu kek nineme.'],['Mañana salgo para Bilbao.','Yarın Bilbao’ya doğru yola çıkıyorum.']]},
    {h:'PARA + mastar: amaç (“-mek için”)', ex:[['Estudio español para viajar por Latinoamérica.','Latin Amerika’yı gezmek için İspanyolca öğreniyorum.'],['Necesito gafas para leer.','Okumak için gözlüğe ihtiyacım var.']]},
    {h:'PARA: son tarih ve görüş', ex:[['Tengo que terminar el informe para el viernes.','Raporu cumaya kadar bitirmeliyim.'],['Para mí, es la mejor película del año.','Bence yılın en iyi filmi.']]},
    {h:'POR: sebep', ex:[['No salimos por la lluvia.','Yağmur yüzünden çıkmadık.'],['Gracias por tu ayuda.','Yardımın için teşekkürler.'],['Lo hago por ti.','Bunu senin için (hatırın için) yapıyorum.']],
     blocks:[{tip:'<b>¿Por qué?</b> (neden?) sorusunun cevabı <b>porque</b> ile başlar. <b>¿Para qué?</b> (ne için, ne amaçla?) sorusunun cevabı <b>para</b> + mastar ile.'}]},
    {h:'POR: geçilen yer, yaklaşık yer ve zaman', ex:[['Paseamos por el parque.','Parkta dolaştık.'],['¿Hay un banco por aquí?','Buralarda banka var mı?'],['Nos vemos por la tarde.','Öğleden sonra görüşürüz.']]},
    {h:'POR: araç ve karşılık', ex:[['Te mando las fotos por correo.','Fotoğrafları e-postayla gönderiyorum.'],['Hablamos por teléfono.','Telefonda konuştuk.'],['Compré la bici por cien euros.','Bisikleti yüz avroya aldım.'],['Cambio mi libro por el tuyo.','Kitabımı seninkiyle değişirim.']]}
  ],
  ej:[
    {t:'choice', title:'PARA mı POR mu?', es:'¿PARA o POR?', items:[
      'Estas flores son {para*|por} mi madre.','Gracias {para|por*} la invitación.','Mañana salgo {para*|por} Londres.','Vamos a dar un paseo {para|por*} la playa.',
      'Trabajo {para*|por} ganar dinero.','No fuimos {para|por*} el mal tiempo.','Tengo que hacer los deberes {para*|por} mañana.','Te llamo {para|por*} teléfono.',
      'Compré estos zapatos {para|por*} cuarenta euros.','{Para*|Por} mí, el español es fácil.','Nos vemos {para|por*} la tarde.','Necesito un cuchillo {para*|por} cortar el pan.',
      '¿Hay una farmacia {para|por*} aquí?','¿{Para*|Por} qué sirve esto?','Siempre viajo {para|por*} trabajo.','Este tren va {para*|por} Valencia.']},
    {t:'match', title:'Cümleyi tamamlayan parçayı seç.', es:'Relacione.', pairs:[
      ['Me levanto temprano','para llegar a tiempo.'],['Me castigaron','por llegar tarde.'],['Este regalo es','para tu hermano.'],
      ['Lo pagué','por cinco euros.'],['Entramos','por la puerta de atrás.'],['El trabajo es','para el lunes.']]},
    {t:'fill', title:'PARA ya da POR yaz.', es:'Complete con PARA o POR.', items:[
      'Estudio mucho [para] aprobar.','Muchas gracias [por] todo.','El tren pasa [por] Zaragoza.','¿[Para] quién es esta carta?','Lo hice [por] ti, porque te quiero.','El avión sale [para] Roma a las seis.']}
  ],
  resumen:['PARA → hedef: alıcı, yön, amaç (para + mastar), son tarih, görüş.','POR → yol ve sebep: neden, geçilen yer, araç, karşılık, günün kısmı, yaklaşık yer/zaman.','¿Por qué? → porque … · ¿Para qué? → para + mastar.'],
  mistakes:[['Gracias para todo.','Gracias por todo.','Teşekkürde sebep → por.'],['Estudio por aprender.','Estudio para aprender.','Amaç → para.'],['Paseo para el parque.','Paseo por el parque.','İçinden geçmek → por.']]
});
