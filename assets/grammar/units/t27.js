VG.unit({
  n:27,
  intro:'Kurallar, zorunluluklar ve yasaklar için dört kalıp: <b class="hl">hay que</b> (herkes için genel zorunluluk), <b class="hl">tener que</b> (belli bir kişinin zorunluluğu), <b class="hl">se puede</b> (izin) ve <b class="hl">no se puede</b> (yasak).',
  observe:{
    alt:'Zorunluluk ve yasak',
    panels:[
      { bg:'sky', items:[
        {p:'sign', x:255, y:150, text:'STOP', s:1.3},{p:'car', x:150, y:250, c:'#4E8FB8', s:.9},
        {ch:'luis', id:'l', x:70, mood:'talk', s:.9},
        {say:'Aquí **hay que**\nparar.', by:'l', x:100, y:60, tr:'Burada durmak gerekiyor.'} ] },
      { bg:'lav', items:[
        {p:'book', x:240, y:236, s:1.2},{p:'book', x:250, y:212, c:'#D9633B'},
        {ch:'ana', id:'a', x:110, mood:'sad', pose:'head'},
        {say:'No puedo salir:\n**tengo que** estudiar.', by:'a', x:150, y:50, tr:'Çıkamam: ders çalışmam lazım.'} ] },
      { bg:'sand', items:[
        {p:'museum', x:250, y:110, s:.6},{p:'nosign', x:255, y:200, what:'phone', s:1.1},
        {ch:'camarero', id:'c', x:90, mood:'neutral', pose:'point', bow:false, hat:'cap', capc:'#16262F', shirt:'#2E4A6B'},
        {say:'Perdone, aquí **no\nse puede** usar el móvil.', by:'c', x:140, y:50, tr:'Affedersiniz, burada telefon kullanılmaz.'} ] }
    ],
    q:'<b class="hl">hay que</b>: kişisiz, herkes için. <b class="hl">tengo que</b>: benim zorunluluğum. <b class="hl">no se puede</b>: yasak.'
  },
  forma:[
    {table:{cap:'Dört kalıp', head:['Kalıp','Anlam','Örnek'], rows:[
      ['**hay que** + mastar','genel zorunluluk (değişmez)','Hay que llevar casco.'],['**tener que** + mastar','kişisel zorunluluk (çekimli)','Tengo que ir al banco.'],['**se puede** + mastar','izin, olanak','¿Se puede pagar con tarjeta?'],['**no se puede** + mastar','yasak','Aquí no se puede fumar.']]}},
    {table:{cap:'TENER QUE — çekim', head:['Şahıs',''], rows:[['yo','**tengo que** trabajar'],['tú','**tienes que** trabajar'],['él / ella / usted','**tiene que** trabajar'],['nosotros/-as','**tenemos que** trabajar'],['vosotros/-as','**tenéis que** trabajar'],['ellos / ellas / ustedes','**tienen que** trabajar']], note:'Diğer zamanlarda da kullanılır: <i>tuve que</i> (zorunda kaldım), <i>tendrás que</i> (zorunda kalacaksın).'}}
  ],
  uso:[
    {h:'HAY QUE: genel, kişisiz zorunluluk', ex:[['Para entrar en la discoteca hay que pagar.','Diskoya girmek için para ödemek gerekiyor.'],['Hay que reciclar más.','Daha çok geri dönüşüm yapmak lazım.'],['¿Hay que llevar algo a la fiesta?','Partiye bir şey götürmek gerekiyor mu?']]},
    {h:'TENER QUE: belli bir kişinin zorunluluğu', ex:[['No puedo salir, tengo que trabajar.','Çıkamam, çalışmam lazım.'],['Si quieres aprobar, tendrás que estudiar más.','Geçmek istiyorsan daha çok çalışmak zorunda kalacaksın.'],['Los niños tienen que dormir más de ocho horas.','Çocukların sekiz saatten fazla uyuması gerekir.']]},
    {h:'SE PUEDE / NO SE PUEDE: izin ve yasak', ex:[['¿Se puede pasar?','Girebilir miyim / girilebilir mi?'],['En este parque se puede montar en bici.','Bu parkta bisiklete binilebilir.'],['Aquí no se puede aparcar.','Buraya park edilmez.']]},
    {h:'DEBER + mastar: tavsiye ve ahlaki zorunluluk', p:'Kişisel “-meli/-malı”: tavsiye ya da görev bildirir.',
     ex:[['Debes descansar más.','Daha çok dinlenmelisin.'],['No debemos mentir.','Yalan söylememeliyiz.']]},
    {h:'Türkçe karşılıklar', blocks:[{tr:'“-mek gerekiyor / lazım” (genel) → <b>hay que</b> · “-mam lazım / zorundayım” → <b>tengo que</b> · “-meli” → <b>debo / debes</b> · “-ebilir / yapılabilir” → <b>se puede</b> · “-mak yasak / yapılmaz” → <b>no se puede</b>.'},
      {mistakes:[['Hay que yo trabajo.','Tengo que trabajar.','hay que kişi almaz.'],['Tengo trabajar.','Tengo que trabajar.','tener + que + mastar.']]}]}
  ],
  ej:[
    {t:'choice', title:'HAY QUE mı TENER QUE mi?', es:'¿HAY QUE o TENER QUE?', items:[
      'Lo siento, no puedo salir porque {hay que|tengo que*} planchar.','¿Tú crees que {hay que*|tienes que} llamar antes de ir a su casa?','Para trabajar aquí {hay que*|tienes que} hacer un examen.',
      'Vamos, acuéstate: mañana {hay que|tenemos que*} salir pronto.','Para viajar a Cuba {hay que*|tengo que} sacar visado.','Mamá, {hay que|tengo que*} contarte una cosa.',
      'Antes de cruzar la calle {hay que*|tenemos} mirar.','Mis hijos {hay que|tienen que*} levantarse a las siete.']},
    {t:'fill', title:'TENER QUE + kutudaki fiil ile tamamla.', es:'Complete con TENER QUE + verbo.', box:['ir','llamar','estudiar','sacar','limpiar','tener','levantarse','cambiarse'], items:[
      '(Nosotros) [Tenemos que sacar] dinero del banco.','Tienes el pelo muy largo, [tienes que ir] a la peluquería.','Mañana (nosotros) [tenemos que levantarnos|nos tenemos que levantar] temprano.','No les grites a los niños, [tienes que tener] paciencia.',
      'Los cristales están sucios; (yo) [tengo que limpiarlos|los tengo que limpiar] esta tarde.','Se ha roto el grifo: (nosotros) [tenemos que llamar] al fontanero.','Si quieres aprender bien, [tienes que estudiar] los verbos.','Estás mojado: [tienes que cambiarte|te tienes que cambiar] de ropa.']},
    {t:'match', title:'Durumla gerekliliği eşleştir.', es:'Relacione.', pairs:[
      ['Delante de un STOP','hay que parar.'],['Para estar sano','hay que hacer ejercicio.'],['En este restaurante','hay que reservar mesa.'],
      ['En el coche','hay que llevar el cinturón.'],['Una vez al año','hay que ir al dentista.'],['En el hospital','no se puede hacer ruido.']]},
    {t:'choice', title:'Uçakta: zorunlu mu, serbest mi, yasak mı?', es:'En el avión: ¿obligatorio, permitido o prohibido?', items:[
      'Al despegar, {hay que*|se puede|no se puede} abrocharse el cinturón.','Durante el vuelo {hay que|se puede*|no se puede} leer.','En el avión {hay que|se puede|no se puede*} fumar.',
      'Durante el vuelo {hay que|se puede*|no se puede} pasear por el pasillo.','Al aterrizar {hay que|se puede|no se puede*} usar el baño.','Antes de subir {hay que*|se puede|no se puede} enseñar la tarjeta de embarque.']},
    {t:'free', title:'Evinde/sınıfında hangi kurallar var? Beş kural yaz.', es:'Escriba las normas de su casa o clase.', items:['1.','2.','3.','4.','5.'],
      model:['En mi clase hay que llegar puntual.','Se puede beber agua.','No se puede usar el móvil durante el examen.','Hay que hacer los deberes.','Los alumnos tienen que hablar en español.']}
  ],
  resumen:['hay que + mastar: genel, değişmez.','tener que + mastar: kişisel, çekimli.','se puede / no se puede + mastar: izin / yasak.','deber + mastar: tavsiye, görev.'],
  mistakes:[['Hay que tú estudias.','Tienes que estudiar.','Kişi varsa tener que.'],['Tengo estudiar.','Tengo que estudiar.','que unutulmaz.'],['No se puede fumando.','No se puede fumar.','Mastar gelir.']]
});
