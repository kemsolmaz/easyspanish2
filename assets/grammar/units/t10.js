VG.unit({
  n:10,
  intro:'Bu ünitede iki çok kullanışlı kalıp var: <b class="hl">estar + gerundio</b> (tam şu an olan eylem: “-iyor”) ve <b class="hl">ir a + mastar</b> (plan ve niyet: “-ecek”). İkisi de günlük konuşmanın yarısını taşır.',
  observe:{
    alt:'Şu an olan eylem ve yakın gelecek',
    panels:[
      { bg:'sky', items:[
        {ch:'luis', id:'l', x:110, pose:'phone', mood:'talk'},
        {say:'¿Qué **estás\nhaciendo**?', by:'l', x:160, y:50, tr:'Ne yapıyorsun?'} ] },
      { bg:'lav', items:[
        {ch:'ana', id:'a', x:110, pose:'hold', holds:'book'},{p:'cup', x:250, y:200},
        {say:'**Estoy leyendo**\nuna novela.', by:'a', x:160, y:50, tr:'Bir roman okuyorum.'} ] },
      { bg:'sand', items:[
        {p:'suitcase', x:245, y:210, s:1.3},{p:'plane', x:230, y:60, s:.8},
        {ch:'javi', id:'j', x:90, mood:'grin', pose:'wave'},
        {say:'Mañana **voy a\nviajar** a Sevilla.', by:'j', x:120, y:50, tr:'Yarın Sevilla’ya seyahat edeceğim.'} ] }
    ],
    q:'<b class="hl">estás haciendo / estoy leyendo</b>: şu an süren eylem. <b class="hl">voy a viajar</b>: planlanmış gelecek.'
  },
  forma:[
    {table:{cap:'Gerundio yapımı', head:['Mastar','Kök + ek','Gerundio'], rows:[['habl**ar**','habl- + **ando**','hablando'],['com**er**','com- + **iendo**','comiendo'],['viv**ir**','viv- + **iendo**','viviendo']]}},
    {table:{cap:'Düzensiz gerundiolar', head:['Grup','Örnekler'], rows:[
      ['ünlü + -er/-ir → **-yendo**','leer → le**yendo**, oír → o**yendo**, traer → tra**yendo**, construir → constru**yendo**, ir → **yendo**'],
      ['e → i (-ir)','pedir → p**i**diendo, decir → d**i**ciendo, venir → v**i**niendo, vestir → v**i**stiendo, repetir → rep**i**tiendo'],
      ['o → u (-ir)','dormir → d**u**rmiendo, morir → m**u**riendo']]}},
    {tables:[
      {cap:'ESTAR + GERUNDIO', head:['Şahıs',''], rows:[['yo','**estoy** trabajando'],['tú','**estás** trabajando'],['él / ella / usted','**está** trabajando'],['nosotros/-as','**estamos** trabajando'],['vosotros/-as','**estáis** trabajando'],['ellos / ellas / ustedes','**están** trabajando']]},
      {cap:'IR A + MASTAR', head:['Şahıs',''], rows:[['yo','**voy a** comer'],['tú','**vas a** comer'],['él / ella / usted','**va a** comer'],['nosotros/-as','**vamos a** comer'],['vosotros/-as','**vais a** comer'],['ellos / ellas / ustedes','**van a** comer']]}
    ]},
    {art:{timeline:{w:700, h:190, now:.5, title:'ŞİMDİ SÜREN EYLEM ve PLANLANAN GELECEK', marks:[{at:.38,to:.62,kind:'wave',text:'estoy leyendo',c:'#2F7D6E'},{at:.85,text:'voy a viajar',label:'mañana',c:'#D9633B'}]}}}
  ],
  uso:[
    {h:'Estar + gerundio: tam şu an olan eylem', ex:[['¿Qué hacen los niños? — Están jugando en su cuarto.','Çocuklar ne yapıyor? — Odalarında oynuyorlar.'],['No puedo hablar, estoy conduciendo.','Konuşamam, araba kullanıyorum.'],['¡Mira! Está nevando.','Bak! Kar yağıyor.']]},
    {h:'Estar + gerundio: bu aralar süren geçici durum', ex:[['Este año estoy aprendiendo a tocar la guitarra.','Bu yıl gitar çalmayı öğreniyorum.'],['Mi hermano está viviendo en Londres unos meses.','Kardeşim birkaç aylığına Londra’da yaşıyor.']]},
    {h:'Türkçe “-iyor” her zaman estar + gerundio değildir', p:'Alışkanlıklar ve kalıcı durumlar için İspanyolcada <b>basit presente</b> kullanılır.',
     blocks:[{mistakes:[['Estoy trabajando en un banco desde 2015.','Trabajo en un banco desde 2015.','Kalıcı durum → presente.'],['Todos los días estoy desayunando a las ocho.','Todos los días desayuno a las ocho.','Alışkanlık → presente.']]}]},
    {h:'Ir a + mastar: plan ve niyet', ex:[['Esta tarde vamos a ir al cine.','Bu akşam sinemaya gideceğiz.'],['¿Qué vas a hacer el fin de semana?','Hafta sonu ne yapacaksın?'],['Voy a estudiar Medicina.','Tıp okuyacağım.']]},
    {h:'Ir a + mastar: şu anki işaretlere dayanan tahmin', ex:[['Mira esas nubes: va a llover.','Şu bulutlara bak: yağmur yağacak.'],['¡Cuidado, te vas a caer!','Dikkat, düşeceksin!']]},
    {h:'Zamirlerin yeri', p:'Dönüşlü ya da nesne zamiri ya en başa ya da gerundio/mastarın sonuna gelir. Gerundio’ya zamir eklenince aksan gerekir.',
     ex:[['Me estoy duchando. = Estoy duchándome.','Duş alıyorum.'],['Lo voy a comprar. = Voy a comprarlo.','Onu satın alacağım.']]}
  ],
  ej:[
    {t:'fill', title:'Gerundio biçimini yaz.', es:'Escriba el gerundio.', example:'poner → <b>poniendo</b>', items:[
      'beber → [bebiendo]','tomar → [tomando]','bailar → [bailando]','hacer → [haciendo]','escribir → [escribiendo]','leer → [leyendo]',
      'dormir → [durmiendo]','salir → [saliendo]','ver → [viendo]','pedir → [pidiendo]','oír → [oyendo]','decir → [diciendo]']},
    {t:'fill', title:'ESTAR + GERUNDIO ile tamamla.', es:'Complete con ESTAR + gerundio.', example:'Los niños <b>están jugando</b> en el parque. (jugar)', items:[
      'Ahora mismo yo [estoy comiendo]. (comer)','¿Qué [estás haciendo]? (hacer)','Mi padre [está viendo] la tele. (ver)','Nosotros [estamos esperando] el autobús. (esperar)',
      'Silencio, el bebé [está durmiendo]. (dormir)','¿Vosotros [estáis estudiando]? (estudiar)','Ellas [están hablando] por teléfono. (hablar)','Está [lloviendo] mucho. (llover)']},
    {t:'fill', title:'IR A + MASTAR ile tamamla.', es:'Complete con IR A + infinitivo.', example:'Ana <b>va a limpiar</b> el coche. (limpiar)', items:[
      'Mañana (yo) [voy a llamar] a mi madre. (llamar)','¿Tú [vas a venir] a la fiesta? (venir)','Nosotros [vamos a comprar] un piso. (comprar)','El año que viene ellos [van a casarse|se van a casar]. (casarse)',
      'Esta noche (vosotros) [vais a cenar] en casa, ¿no? (cenar)','Mira el cielo: [va a llover]. (llover)']},
    {t:'choice', title:'Presente mi, estar + gerundio mu?', es:'¿Presente o estar + gerundio?', items:[
      'Normalmente {trabajo*|estoy trabajando} de nueve a cinco.','¡Shh! El niño {duerme|está durmiendo*}.','Mi madre {vive*|está viviendo} en Ankara desde hace veinte años.',
      '¿Dónde está Pedro? — {Se ducha|Se está duchando*}.','Los domingos siempre {como*|estoy comiendo} con mis abuelos.','No te oigo bien, {conduzco|estoy conduciendo*}.']},
    {t:'free', title:'Bu hafta sonu ne yapacaksın? IR A ile beş plan yaz.', es:'¿Qué va a hacer este fin de semana?', items:['1.','2.','3.','4.','5.'],
      model:['El sábado voy a dormir hasta tarde.','Voy a limpiar la casa.','Voy a quedar con mis amigos.','El domingo vamos a ir al campo.','Por la noche voy a ver una película.']}
  ],
  resumen:['Gerundio: <b>-ando</b> (-ar), <b>-iendo</b> (-er/-ir); leyendo, durmiendo, pidiendo.','Estar + gerundio = şu an / bu aralar süren eylem.','Ir a + mastar = plan, niyet, işarete dayalı tahmin.','Alışkanlıkta estar + gerundio değil, presente.'],
  mistakes:[['Estoy trabajando aquí desde 2015.','Trabajo aquí desde 2015.','Kalıcı durum → presente.'],['Voy comer.','Voy a comer.','ir a + mastar: “a” şart.'],['Estoy leendo.','Estoy leyendo.','Ünlüden sonra -yendo.']]
});
