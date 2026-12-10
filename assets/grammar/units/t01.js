VG.unit({
  n:1,
  intro:'İspanyolcada her ismin bir cinsiyeti (eril/dişil) ve bir sayısı (tekil/çoğul) vardır. Artikel ve sıfatlar bu isme <b class="hl">uyum</b> sağlar. Türkçede “güzel ev / güzel evler” deriz, sıfat hiç değişmez; İspanyolcada ise <b class="hl">la casa bonita / las casas bonitas</b> olur.',
  observe:{
    alt:'İsimler ve sıfatların uyumunu gösteren üç sahne',
    panels:[
      { bg:'sky', items:[
        {p:'dog', x:230, y:236, s:1.2},
        {ch:'pablo', id:'p', x:95, pose:'point', mood:'talk'},
        {say:'¡Mira, **un perro negro**!', by:'p', tr:'Bak, siyah bir köpek!'} ], cap:'el perro → negro' },
      { bg:'rose', items:[
        {p:'cat', x:200, y:232, c:'#FFFFFF', s:1.1},{p:'cat', x:262, y:240, c:'#F3EFE6', s:.9},
        {ch:'sofia', id:'s', x:85, mood:'grin', pose:'both'},
        {say:'¡Mis **gatas blancas**!', by:'s', x:150, y:60, tr:'Beyaz kedilerim (dişi)!'} ], cap:'las gatas → blancas' },
      { bg:'sand', items:[
        {p:'shirt', x:215, y:150, c:'#C8443A'},{p:'shirt', x:270, y:160, c:'#C8443A', s:.9},
        {ch:'marta', id:'m', x:90, pose:'point', mood:'talk'},
        {say:'Las camisas **rojas**\nson **bonitas**.', by:'m', x:170, y:52, tr:'Kırmızı gömlekler güzel.'} ], cap:'las camisas → rojas, bonitas' }
    ],
    q:'Dikkat et: <b class="hl">negro</b>, <b class="hl">blancas</b>, <b class="hl">rojas</b>… Sıfatın sonu, önündeki ismin cinsiyetine ve sayısına göre değişiyor.'
  },
  forma:[
    {table:{cap:'Cinsiyet × sayı', head:['','Eril (masculino)','Dişil (femenino)'], rows:[
      ['Tekil','**el** chic**o** alt**o**','**la** chic**a** alt**a**'],
      ['Çoğul','**los** chic**os** alt**os**','**las** chic**as** alt**as**'],
      ['Tekil','**el** profesor amable','**la** profesor**a** amable'],
      ['Çoğul','**los** profesor**es** amable**s**','**las** profesor**as** amable**s**']]}},
    {tables:[
      {cap:'Belirli artikel (the)', head:['','Eril','Dişil'], rows:[['Tekil','el','la'],['Çoğul','los','las']]},
      {cap:'Belirsiz artikel (a / bazı)', head:['','Eril','Dişil'], rows:[['Tekil','un','una'],['Çoğul','unos','unas']]}
    ]},
    {formula:['isim','+','sıfat','=','aynı cinsiyet','+','aynı sayı']}
  ],
  uso:[
    {h:'Canlılarda cinsiyet, biyolojik cinsiyettir', p:'Erkek kişi ve hayvanlar eril, kadın kişi ve dişi hayvanlar dişildir.',
     ex:[['**el** padre · **la** madre','baba · anne'],['**el** gato · **la** gata','erkek kedi · dişi kedi'],['**el** hombre · **la** mujer','adam · kadın']]},
    {h:'-o ile bitenler genelde eril, -a ile bitenler genelde dişildir', p:'Bu kural işinizi çoğu zaman görür, ama önemli istisnaları ezberlemek gerekir.',
     blocks:[{cards:[
       {title:'-o → eril', c:'teal', items:['el libro, el bolso, el cuaderno','<b>İstisna:</b> la mano, la foto, la moto, la radio']},
       {title:'-a → dişil', c:'coral', items:['la casa, la ventana, la película','<b>İstisna:</b> el día, el mapa, el problema, el idioma, el tema, el programa, el sofá']}
     ]},{tip:'Yunanca kökenli <b>-ma</b> ile biten kelimeler çoğunlukla erildir: <b class="hl">el problema, el sistema, el tema, el idioma, el clima</b>.'}]},
    {h:'-e veya ünsüzle bitenler: ikisi de olabilir — artikelle öğren', p:'Bu kelimelerde cinsiyeti tahmin etmek zordur; kelimeyi her zaman artikeliyle birlikte ezberleyin. Yine de bazı ekler güvenilir ipucu verir.',
     ex:[['el hotel, el lápiz, el pie, el coche','otel, kurşun kalem, ayak, araba'],['la clase, la nariz, la noche, la flor','sınıf, burun, gece, çiçek']],
     blocks:[{table:{cap:'Güvenilir ekler', head:['Ek','Cinsiyet','Örnek'], rows:[['-ción / -sión','dişil','la canción, la televisión'],['-dad / -tad','dişil','la ciudad, la libertad'],['-or','eril','el color, el ordenador'],['-aje','eril','el viaje, el garaje']]}}]},
    {h:'Dişil yapma', p:'Meslek ve canlı adlarında dişil biçim çoğunlukla düzenli yapılır.',
     ex:[['el maestr**o** → la maestr**a**','-o yerine -a'],['el profesor → la profesor**a**','ünsüzün sonuna -a'],['el estudiante → la estudiante','-e ile bitenler çoğu zaman aynı kalır, sadece artikel değişir']],
     blocks:[{tip:'Bazı çiftler tamamen farklıdır: <b>el actor / la actriz, el rey / la reina, el padre / la madre, el hombre / la mujer</b>.'}]},
    {h:'Çoğul yapma', blocks:[{table:{head:['Kelimenin sonu','Kural','Örnek'], rows:[
      ['vurgusuz ünlü','+ **s**','la mesa → las mesa**s**'],
      ['ünsüz','+ **es**','el papel → los papel**es**'],
      ['-z','z → **ces**','el lápiz → los lápi**ces**'],
      ['vurgulu ünlü (á, é, ó)','+ **s**','el café → los café**s**, el sofá → los sofá**s**'],
      ['vurgulu -í / -ú','+ **es** (yaygın)','el rubí → los rubí**es**'],
      ['vurgusuz -s','değişmez','el lunes → los lunes, la crisis → las crisis']]}},
      {warn:'Çoğulda vurgu işareti düşebilir ya da eklenebilir: la lecci<b>ó</b>n → las lecciones, el alem<b>á</b>n → los alemanes, el j<b>o</b>ven → los j<b>ó</b>venes. Vurgulu hece aynı kalır, sadece yazım kuralı değişir.'}]},
    {h:'Sıfat, ismin cinsiyetine ve sayısına uyar', p:'Sıfat çoğunlukla ismin arkasına gelir. <b>ser</b> fiiliyle kullanıldığında da uyum devam eder.',
     ex:[['el coche nuev**o** / la casa nuev**a**','yeni araba / yeni ev'],['Los gatos son negr**os**.','Kediler siyah.'],['Las flores son preciosa**s**.','Çiçekler çok güzel.']]},
    {h:'Sıfatların dişil biçimi', blocks:[{cards:[
      {title:'Değişenler', c:'teal', items:['-o → -a: alto / alta','Milliyet sıfatları: español / española, francés / francesa, alemán / alemana','-or, -ón, -án: trabajador / trabajadora, dormilón / dormilona']},
      {title:'Değişmeyenler', c:'coral', items:['-e ile bitenler: un chico amable / una chica amable','Diğer ünsüzler: azul, feliz, difícil, joven','Milliyet: -a, -í, -e: belga, marroquí, estadounidense']}
    ]}]},
    {h:'Karışık gruplarda eril çoğul kullanılır', p:'Bir grupta tek bir eril kelime bile varsa sıfat eril çoğul olur.',
     ex:[['Mi padre y mi madre son altos.','Babam ve annem uzun boylu.'],['Ana, Marta y Luis son muy simpáticos.','Ana, Marta ve Luis çok sempatik.'],['los padres','anne ve baba (ebeveynler)']],
     blocks:[{tr:'Türkçede “ebeveyn” ayrı bir kelimedir; İspanyolcada <b>los padres</b> hem “babalar” hem “anne ve baba” anlamına gelir. Aynı şekilde <b>los hermanos</b> “kardeşler” (kız+erkek karışık) demektir.'}]}
  ],
  ej:[
    {t:'choice', title:'Doğru artikeli seç.', es:'Elija el artículo correcto.', items:[
      '{el*|la} problema','{el|la*} mano','{el*|la} día','{el|la*} canción','{el*|la} mapa',
      '{el|la*} foto','{el*|la} viaje','{el|la*} ciudad','{el*|la} idioma','{el|la*} noche',
      '{el*|la} color','{el|la*} moto']},
    {t:'fill', title:'Çoğul biçimi yaz.', es:'Escriba el plural.', example:'la mesa → las <b>mesas</b>', items:[
      'el libro → los [libros]','la flor → las [flores]','el lápiz → los [lápices]','el café → los [cafés]',
      'la canción → las [canciones]','el lunes → los [lunes]','el hotel → los [hoteles]','la luz → las [luces]',
      'el joven → los [jóvenes]','el sofá → los [sofás]']},
    {t:'fill', title:'Parantezdeki sıfatı doğru biçimde yaz.', es:'Escriba el adjetivo en la forma correcta.', items:[
      'Las chicas son muy [altas]. (alto)','Mi casa es [pequeña]. (pequeño)','Tus zapatos son [nuevos]. (nuevo)',
      'La sopa está [fría]. (frío)','Es una película [interesante]. (interesante)','Tengo dos gatas [negras]. (negro)',
      'Los exámenes son [difíciles]. (difícil)','Mi profesora es muy [trabajadora]. (trabajador)',
      'Las paredes son [azules]. (azul)','Mi madre y mi tía son [simpáticas]. (simpático)']},
    {t:'fill', title:'Milliyet sıfatını tamamla.', es:'Complete con el adjetivo de nacionalidad.', example:'Pierre es francés. Chloé es <b>francesa</b>.', items:[
      'Hans es alemán. Greta es [alemana].','Luca es italiano. Giulia es [italiana].','Kenji es japonés. Yumi es [japonesa].',
      'Pedro es español. Lucía es [española].','Ali es marroquí. Fátima es [marroquí].','John es inglés. Kate y Emma son [inglesas].',
      'Ahmet es turco. Elif y Zeynep son [turcas].','Tom es estadounidense. Jane es [estadounidense].']},
    {t:'write', title:'Cümleleri çoğul yap.', es:'Escriba las frases en plural.', example:'El tomate es bueno. → <b>Los tomates son buenos.</b>', items:[
      ['El niño es pequeño.','Los niños son pequeños.'],['La camisa es blanca.','Las camisas son blancas.'],
      ['El autobús es rojo.','Los autobuses son rojos.'],['La lección es fácil.','Las lecciones son fáciles.'],
      ['El profesor es argentino.','Los profesores son argentinos.'],['La actriz es famosa.','Las actrices son famosas.']]},
    {t:'free', title:'Odanda gördüğün beş şeyi renkleriyle anlat.', es:'Describa cinco cosas de su habitación.', items:['1.','2.','3.','4.','5.'],
      model:['La mesa es marrón.','Las cortinas son blancas.','El sofá es azul.','Los libros son viejos.','La lámpara es pequeña.']}
  ],
  resumen:[
    'Her isim eril ya da dişildir; kelimeyi <b>artikeliyle</b> (el/la) ezberle.',
    '-o genelde eril, -a genelde dişil — ama <b>la mano, el día, el problema</b> gibi istisnalara dikkat.',
    'Çoğul: ünlüden sonra <b>-s</b>, ünsüzden sonra <b>-es</b>, -z → <b>-ces</b>.',
    'Sıfat ismin arkasına gelir ve <b>cinsiyet + sayı</b> bakımından ona uyar.',
    'Karışık gruplarda <b>eril çoğul</b> kullanılır.'
  ],
  mistakes:[
    ['la problema','el problema','-ma ile biten Yunanca kökenli kelimeler eril.'],
    ['las casas blanca','las casas blancas','Sıfat da çoğul olmalı.'],
    ['los lápizes','los lápices','-z çoğulda -ces olur.'],
    ['una chica amabla','una chica amable','-e ile biten sıfatlar dişilde değişmez.']
  ]
});
