VG.unit({
  n:2,
  intro:'<b class="hl">Ser</b>, “olmak” fiilinin kalıcı ve tanımlayıcı yüzüdür: kim olduğumuzu, ne iş yaptığımızı, nereli olduğumuzu ve bir şeyin nasıl bir şey olduğunu anlatır. Türkçedeki <b>-im, -sin, -dir</b> eklerinin işini İspanyolcada çoğu zaman bu fiil görür.',
  observe:{
    alt:'Ser fiilinin kullanımını gösteren üç sahne',
    panels:[
      { bg:'sky', items:[
        {ch:'ana', id:'a', x:85, pose:'wave', mood:'talk'},{ch:'luis', id:'l', x:240, flip:true},
        {say:'¡Hola! ¿De dónde **eres**?', by:'a', x:110, y:40, tr:'Merhaba! Nerelisin?'},
        {say:'**Soy** de México.', by:'l', x:225, y:96, tr:'Meksikalıyım.'} ] },
      { bg:'sand', items:[
        {p:'museum', x:240, y:150, s:1.1},
        {ch:'javi', id:'j', x:70, pose:'point', mood:'surprised'},
        {say:'¿Qué **es** eso?', by:'j', x:100, y:40, tr:'O ne?'},
        {say:'**Es** un museo.', x:240, y:52, notail:true, c:'#FFF8E1', tr:'(O) bir müze.'} ] },
      { bg:'mint', items:[
        {ch:'elena', id:'e', x:120, pose:'phone', mood:'talk'},
        {say:'Hola, Juan,\n**soy** Elena.', by:'e', x:200, y:56, tr:'Merhaba Juan, ben Elena.'} ] }
    ],
    q:'Üç sahnede de “olmak” anlamı var: köken (<b class="hl">soy de México</b>), tanım (<b class="hl">es un museo</b>) ve kimlik (<b class="hl">soy Elena</b>).'
  },
  forma:[
    {table:{cap:'SER — şimdiki zaman (presente)', head:['Şahıs','SER','Türkçe'], rows:[
      ['yo','**soy**','-im'],['tú','**eres**','-sin'],['él / ella / usted','**es**','-dir / siz (kibar)'],
      ['nosotros / nosotras','**somos**','-iz'],['vosotros / vosotras','**sois**','-siniz'],['ellos / ellas / ustedes','**son**','-dirler / siz (kibar, çoğul)']],
      note:'<b>usted</b> (kibar “siz”) ve <b>ustedes</b> fiili 3. şahıs gibi çeker: <i>¿Usted es el señor García?</i>'}},
    {tip:'Fiil çekimi zaten kişiyi gösterdiği için özne zamiri genelde söylenmez: <b class="hl">Soy turco.</b> (Yo soy turco da doğru ama vurgu katar: “<i>Ben</i> Türk’üm.”)'},
    {tr:'<b>vosotros</b> sadece İspanya’da kullanılır. Latin Amerika’da “siz” (çoğul) için her durumda <b>ustedes</b> denir: <i>¿Ustedes son hermanos?</i>'}
  ],
  uso:[
    {h:'Kişiyi veya şeyi tanıtmak, tanımlamak', ex:[['Esta es Rosa y este es Paco.','Bu Rosa, bu da Paco.'],['¿Qué es esto? — Es un regalo.','Bu ne? — Bir hediye.'],['Soy Kemal, el profesor de español.','Ben Kemal, İspanyolca öğretmeni.']]},
    {h:'Meslek', p:'Meslek söylerken <b>artikel kullanılmaz</b>; meslek bir sıfatla nitelenirse artikel gelir.',
     ex:[['Daniel es médico.','Daniel doktor.'],['Mis hermanos son abogados.','Kardeşlerim avukat.'],['Es **un** médico excelente.','Mükemmel bir doktor. (sıfat var → un)']]},
    {h:'Milliyet ve köken', ex:[['Pilar es española; es de Granada.','Pilar İspanyol; Granadalı.'],['¿De dónde sois? — Somos de Izmir.','Nerelisiniz? — İzmirliyiz.'],['Este café es de Colombia.','Bu kahve Kolombiya’dan.']]},
    {h:'Kişi ve eşyaları betimlemek (karakter, görünüş, nitelik)', ex:[['Mi padre es alto y moreno.','Babam uzun boylu ve esmer.'],['La clase de Historia es muy interesante.','Tarih dersi çok ilginç.'],['Las naranjas de Valencia son muy dulces.','Valensiya portakalları çok tatlı.']]},
    {h:'Sahiplik: ser + de + kişi', ex:[['Las llaves son de Manolo.','Anahtarlar Manolo’nun.'],['¿De quién es este abrigo? — Es de Ana.','Bu palto kimin? — Ana’nın.']]},
    {h:'Malzeme: ser + de', ex:[['La mesa es de madera.','Masa ahşap.'],['Estos anillos son de oro.','Bu yüzükler altın.']]},
    {h:'Saat, gün, tarih ve fiyat', ex:[['Son las tres. / Es la una.','Saat üç. / Saat bir.'],['Hoy es lunes.','Bugün pazartesi.'],['¿Cuánto es? — Son diez euros.','Ne kadar? — On avro.']]},
    {h:'Olumsuz ve soru cümlesi', p:'Olumsuzluk için fiilin önüne <b>no</b> gelir. Soru cümlesinde sırası değişmeyebilir; yazıda başta ters soru işareti <b>¿</b> konur.',
     ex:[['No soy francés, soy belga.','Fransız değilim, Belçikalıyım.'],['¿Eres estudiante?','Öğrenci misin?'],['¿Es usted la señora Martín?','Siz Bayan Martín misiniz?']]}
  ],
  ej:[
    {t:'fill', title:'SER fiilini doğru çekimle yaz.', es:'Complete con el verbo SER.', example:'Yo <b>soy</b> estudiante.', items:[
      'Ellos [son] periodistas.','María [es] diseñadora.','Nosotros [somos] médicos.','¿Tú [eres] cantante?',
      '¿Vosotros [sois] de Barcelona?','Yo [soy] de Ankara.','Usted [es] muy amable.','Mi piso [es] pequeño, pero la cocina [es] grande.',
      'Las llaves [son] de mi hermano.','Hoy [es] domingo.','Mis padres [son] alemanes, pero yo [soy] española.']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Jorge y Montse {es|son*} de Valencia.','¿De dónde {eres*|es} tú?','Mi novia {es*|eres} azafata.','Nosotras {son|somos*} hermanas.',
      'Ustedes {sois|son*} muy simpáticos.','Esta calle {es*|son} muy larga.','Ana y yo {somos*|sois} compañeras de trabajo.','¿{Es*|Eres} usted el director?']},
    {t:'fill', title:'Kutudaki mesleklerden uygun olanı yaz.', es:'Complete con SER + profesión.', box:['enfermera','camarero','estudiantes','abogados','peluquera','profesor'], items:[
      'Ana trabaja en un hospital: es [enfermera].','Juan trabaja en un bar: es [camarero].','Lucía corta el pelo: es [peluquera].',
      'Mis hermanos defienden a sus clientes: son [abogados].','Luis enseña matemáticas: es [profesor].','Nosotros estudiamos en la universidad: somos [estudiantes].']},
    {t:'order', title:'Kelimeleri sıraya koyarak cümle kur.', es:'Ordene las frases.', items:[
      'La clase es pequeña.','Nosotros no somos españoles.','Mis abuelos son mexicanos.','Mi habitación es azul.','¿De dónde eres tú? || ¿Tú de dónde eres?','Las verduras son buenas.']},
    {t:'write', title:'Cümleyi olumsuz yap.', es:'Escriba la frase en forma negativa.', example:'Soy rica. → <b>No soy rica.</b>', items:[
      ['Somos hermanos.','No somos hermanos.'],['Eres de aquí.','No eres de aquí.'],['El examen es difícil.','El examen no es difícil.'],['Ellos son electricistas.','Ellos no son electricistas.'],['Es la una.','No es la una.']]},
    {t:'free', title:'Kendini tanıt: adın, mesleğin, nereli olduğun ve nasıl biri olduğun.', es:'Preséntese.', items:['Me llamo / Soy…','Profesión','Origen','Carácter'],
      model:['Soy Kemal.','Soy profesor de español.','Soy turco, de Estambul.','Soy tranquilo y bastante simpático.']}
  ],
  resumen:['SER: <b>soy, eres, es, somos, sois, son</b>.','Kimlik, meslek, köken, betimleme, sahiplik, malzeme, saat/tarih/fiyat için kullanılır.','Meslekte artikel yok: <b>Es médico</b>.','Özne zamiri çoğu zaman düşer: <b>Soy turco</b>.'],
  mistakes:[['Soy un profesor.','Soy profesor.','Meslekte artikel kullanılmaz.'],['Yo es estudiante.','Yo soy estudiante.','Her şahsın kendi çekimi var.'],['Es de Pedro el coche.','El coche es de Pedro.','Sahiplik: şey + ser + de + kişi.']]
});
