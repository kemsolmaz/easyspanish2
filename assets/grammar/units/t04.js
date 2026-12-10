VG.unit({
  n:4,
  intro:'Türkçede sahipliği kelimenin sonuna ek koyarak gösteririz: kitab<b>ım</b>, kitab<b>ın</b>. İspanyolcada ise ismin <b>önüne</b> bir iyelik sıfatı (<b class="hl">mi libro</b>) ya da ismin yerine/arkasına bir iyelik zamiri (<b class="hl">el mío</b>) gelir. Altın kural: iyelik sözcüğü <b>sahibine değil, sahip olunan şeye</b> uyar.',
  observe:{
    alt:'İyelik sözcüklerini gösteren üç sahne',
    panels:[
      { bg:'rose', items:[
        {p:'book', x:160, y:206, c:'#2F7D6E'},{p:'book', x:210, y:214, c:'#D9633B', s:.9},
        {ch:'pablo', id:'p', x:70, pose:'point', mood:'talk'},{ch:'sofia', id:'s', x:265, flip:true},
        {say:'Este libro\nes **mío**, ¿no?', by:'p', x:90, y:50, tr:'Bu kitap benim, değil mi?'},
        {say:'Sí, ese es **el tuyo**\ny este es **el mío**.', by:'s', x:225, y:110, tr:'Evet, o seninki, bu da benimki.'} ] },
      { bg:'sky', items:[
        {ch:'ana', id:'a', x:80, mood:'talk'},{ch:'luis', id:'l', x:245, flip:true},
        {say:'**Mi** hermano vive\nen Londres.', by:'a', x:105, y:46, tr:'Erkek kardeşim Londra’da yaşıyor.'},
        {say:'¿Y **tus** padres?', by:'l', x:235, y:112, tr:'Ya annenle baban?'} ] },
      { bg:'lav', items:[
        {ch:'abuela', id:'g', x:85, mood:'surprised', pose:'head'},{ch:'abuelo', id:'o', x:240, flip:true, mood:'grin'},
        {say:'¿Dónde están\n**mis** gafas?', by:'g', x:100, y:46, tr:'Gözlüğüm nerede?'},
        {say:'¡En **tu** cara!', by:'o', x:240, y:108, tr:'Yüzünde!'} ] }
    ],
    q:'<b class="hl">mis</b> gafas: tek sahip (abuela) ama gözlük çoğul → <b>mis</b>. Uyum sahibe göre değil, şeye göre.'
  },
  forma:[
    {table:{cap:'İyelik sıfatları — ismin ÖNÜNDE', head:['Sahip','Tekil şey','Çoğul şey'], rows:[
      ['yo','**mi** coche, **mi** casa','**mis** coches, **mis** casas'],
      ['tú','**tu** coche, **tu** casa','**tus** coches, **tus** casas'],
      ['él / ella / usted','**su** coche, **su** casa','**sus** coches, **sus** casas'],
      ['nosotros/-as','**nuestro** coche, **nuestra** casa','**nuestros** coches, **nuestras** casas'],
      ['vosotros/-as','**vuestro** coche, **vuestra** casa','**vuestros** coches, **vuestras** casas'],
      ['ellos / ellas / ustedes','**su** coche, **su** casa','**sus** coches, **sus** casas']]}},
    {table:{cap:'İyelik zamirleri — ismin ARKASINDA ya da tek başına', head:['Sahip','Eril tekil / çoğul','Dişil tekil / çoğul'], rows:[
      ['yo','(el) **mío** / (los) **míos**','(la) **mía** / (las) **mías**'],
      ['tú','(el) **tuyo** / (los) **tuyos**','(la) **tuya** / (las) **tuyas**'],
      ['él / ella / usted','(el) **suyo** / (los) **suyos**','(la) **suya** / (las) **suyas**'],
      ['nosotros/-as','(el) **nuestro** / (los) **nuestros**','(la) **nuestra** / (las) **nuestras**'],
      ['vosotros/-as','(el) **vuestro** / (los) **vuestros**','(la) **vuestra** / (las) **vuestras**'],
      ['ellos / ellas / ustedes','(el) **suyo** / (los) **suyos**','(la) **suya** / (las) **suyas**']]}}
  ],
  uso:[
    {h:'İyelik sıfatı ismin önüne gelir ve şeye uyar', p:'mi/tu/su sadece sayıca (tekil/çoğul) değişir; nuestro ve vuestro hem cinsiyet hem sayıca değişir.',
     ex:[['¿Tu marido es profesor?','Kocan öğretmen mi?'],['Nuestra madre es escritora.','Annemiz yazar.'],['No me gustan tus bromas.','Şakalarını sevmiyorum.'],['Ana y Luis venden su piso.','Ana ve Luis dairelerini satıyor.']]},
    {h:'“su” birden fazla anlama gelebilir', p:'<b>su / sus</b>: onun (erkek/kadın), sizin (usted), onların, sizin (ustedes). Anlam belirsizse <b>de + kişi</b> ile netleştirilir.',
     ex:[['Es su coche. → Es el coche de él / de ella / de usted.','Onun / sizin arabanız.'],['¿Es este su abrigo, señora?','Bu sizin paltonuz mu, hanımefendi?']]},
    {h:'İyelik zamiri: ismin arkasında', p:'İsmin arkasında kullanılan biçim vurgu taşır ve genelde “benim bir …” anlamı verir.',
     ex:[['Una prima mía está casada con un australiano.','Kuzenlerimden biri bir Avustralyalıyla evli.'],['¡Ven aquí, hijo mío!','Gel buraya, oğlum!'],['Es un problema tuyo, no mío.','Bu senin sorunun, benim değil.']]},
    {h:'İyelik zamiri: ismin yerine', p:'Bilinen ismin yerine geçerken çoğunlukla artikelle kullanılır. <b>ser</b> fiilinden sonra artikel genelde düşer.',
     ex:[['Esta taza es la mía; ¿dónde está la tuya?','Bu fincan benimki; seninki nerede?'],['Mi coche es rojo y el suyo es azul.','Benim arabam kırmızı, onunki mavi.'],['¿Este libro es tuyo o mío?','Bu kitap senin mi benim mi?']]},
    {h:'Artikel + iyelik sıfatı birlikte kullanılmaz', p:'Türkçe düşünerek “the my” yapmamak gerekir.', blocks:[{mistakes:[['el mi libro','mi libro / el libro mío']]},
      {tr:'Vücut parçaları ve giysilerde İspanyolca genelde iyelik değil <b>artikel</b> kullanır: <i>Me duele <b>la</b> cabeza</i> (Başım ağrıyor), <i>Lávate <b>las</b> manos</i> (Ellerini yıka). Bunu Tema 8 ve 11’de göreceğiz.'}]}
  ],
  ej:[
    {t:'fill', title:'Örnekteki gibi iki biçimi de yaz.', es:'Siga el modelo.', example:'(yo) libro → Es <b>mi</b> libro; es <b>mío</b>.', items:[
      '(tú) gafas → Son [tus] gafas; son [tuyas].','(ella) falda → Es [su] falda; es [suya].','(yo) mesa → Es [mi] mesa; es [mía].',
      '(usted) pasaporte → Es [su] pasaporte; es [suyo].','(yo) amigos → Son [mis] amigos; son [míos].','(tú) reloj → Es [tu] reloj; es [tuyo].']},
    {t:'fill', title:'Birden çok sahip: örnekteki gibi tamamla.', es:'Haga lo mismo con varios poseedores.', example:'(nosotros) discos → Son <b>nuestros</b> discos; los discos son <b>nuestros</b>.', items:[
      '(vosotros) coche → Es [vuestro] coche.','(nosotras) amigas → Son [nuestras] amigas.','(vosotros) hijos → Son [vuestros] hijos.',
      '(nosotros) casa → Es [nuestra] casa.','(ellos) ordenadores → Son [sus] ordenadores.','(vosotras) pueblo → Es [vuestro] pueblo.']},
    {t:'choice', title:'Vosotros mu, ustedes mi? Uygun iyelik sözcüğünü seç.', es:'Elija VUESTRO / SU.', items:[
      '(vosotros) ¿Cómo está {vuestro*|vuestra|su} padre?','(ustedes) ¿Cómo están {vuestros|sus*} abuelos?','(vosotros) ¿Cómo está {vuestra*|vuestro|su} madre?',
      '(ustedes) ¿Cómo están {sus*|vuestras} hijas?','(vosotras) ¿Dónde están {vuestros*|sus} hermanos?','(ustedes) ¿Es esta {vuestra|su*} maleta?']},
    {t:'fill', title:'Parantezdeki kişiye göre iyelik zamirini yaz (artikelle).', es:'Complete con el pronombre posesivo.', example:'Mi coche es rojo, ¿y <b>el tuyo</b>? (tú)', items:[
      'Mi casa es pequeña; [la suya] es enorme. (ellos)','Tus padres son simpáticos; [los míos] también. (yo)','Esta no es mi maleta; [la mía] es negra. (yo)',
      'Nuestro profesor es español; ¿y [el vuestro]? (vosotros)','Vuestras notas son buenas, pero [las nuestras] son mejores. (nosotros)','Mi teléfono no funciona, ¿me dejas [el tuyo]? (tú)']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Estos son {mi|mis*} padres.','¿Es {tuyo*|tu} este bolígrafo?','Una amiga {mía*|mi} vive en Lima.','Marta y {su*|sus} marido viven aquí.',
      'Estas fotos son {nuestros|nuestras*}.','{Mi*|Mía} madre es de Bursa.','Mi bici es nueva; {la tuya*|tu} es vieja.','Me duele {la*|mi} cabeza.']}
  ],
  resumen:['Sıfat (önde): <b>mi, tu, su, nuestro/-a, vuestro/-a, su</b> + çoğulda -s.','Zamir (arkada/yerine): <b>mío, tuyo, suyo, nuestro, vuestro, suyo</b> (+ -a, -os, -as).','Uyum sahip olunan şeye göredir: <b>mis gafas</b>, <b>nuestra casa</b>.','Artikel + mi birlikte olmaz: <b>mi libro</b> / <b>el libro mío</b>.'],
  mistakes:[['el mi coche','mi coche','Artikel ve iyelik sıfatı birlikte gelmez.'],['nuestro casa','nuestra casa','nuestro/vuestro şeyin cinsiyetine uyar.'],['Es mía coche.','Es mi coche. / El coche es mío.','mía ismin önüne gelmez.']]
});
