VG.unit({
  n:5,
  intro:'İspanyolca fiiller mastar hâlinde üç gruba ayrılır: <b class="hl">-ar</b> (hablar), <b class="hl">-er</b> (comer), <b class="hl">-ir</b> (vivir). Düzenli fiillerde mastar ekini atıp köke şahıs eklerini ekleriz — tıpkı Türkçede “konuş-<b>uyorum</b>, konuş-<b>uyorsun</b>” gibi.',
  observe:{
    alt:'Düzenli fiillerin şimdiki zamanını gösteren üç sahne',
    panels:[
      { bg:'sky', items:[
        {p:'laptop', x:225, y:206},{p:'table', x:225, y:226, w:150},
        {ch:'javi', id:'j', x:80, mood:'talk'},
        {say:'**Trabajo** en\nuna oficina.', by:'j', x:120, y:52, tr:'Bir ofiste çalışıyorum.'} ] },
      { bg:'lav', items:[
        {ch:'ana', id:'a', x:110, pose:'hold', holds:'book', mood:'smile'},{p:'cup', x:250, y:196},
        {say:'Por la noche **leo**\ny **bebo** té.', by:'a', x:150, y:50, tr:'Akşamları kitap okur ve çay içerim.'} ] },
      { bg:'mint', items:[
        {p:'house', x:250, y:150, s:.8},
        {ch:'abuela', id:'g', x:70},{ch:'abuelo', id:'o', x:165, mood:'talk'},
        {say:'**Vivimos**\nen un pueblo.', by:'o', x:170, y:46, tr:'Bir köyde yaşıyoruz.'} ] }
    ],
    q:'trabaj-<b class="hl">o</b>, le-<b class="hl">o</b>, beb-<b class="hl">o</b>, viv-<b class="hl">imos</b>: kök aynı kalıyor, sadece son ek değişiyor.'
  },
  forma:[
    {formula:['habl-','+','-o / -as / -a / -amos / -áis / -an']},
    {table:{cap:'Düzenli fiiller — presente', head:['Şahıs','HABLAR','COMER','VIVIR'], rows:[
      ['yo','habl**o**','com**o**','viv**o**'],['tú','habl**as**','com**es**','viv**es**'],['él / ella / usted','habl**a**','com**e**','viv**e**'],
      ['nosotros/-as','habl**amos**','com**emos**','viv**imos**'],['vosotros/-as','habl**áis**','com**éis**','viv**ís**'],['ellos / ellas / ustedes','habl**an**','com**en**','viv**en**']],
      note:'-er ve -ir fiilleri sadece <b>nosotros</b> ve <b>vosotros</b>’ta ayrışır: comemos / vivimos, coméis / vivís.'}},
    {table:{cap:'Sık kullanılan düzenli fiiller', head:['-AR','-ER','-IR'], firstMuted:false, rows:[
      ['trabajar, estudiar, hablar','comer, beber, leer','vivir, escribir, abrir'],['escuchar, mirar, comprar','aprender, comprender','recibir, subir, decidir'],['llegar, tomar, cocinar','correr, vender, deber','compartir, permitir, discutir'],['bailar, cantar, viajar','creer, romper, meter','asistir, existir, cubrir']]}}
  ],
  uso:[
    {h:'Alışkanlıklar ve tekrarlanan eylemler', ex:[['Trabajo en una oficina.','Bir ofiste çalışıyorum / çalışırım.'],['Todos los días como a las dos.','Her gün saat ikide yemek yerim.'],['Los sábados mis amigos y yo jugamos al pádel.','Cumartesileri arkadaşlarımla padel oynarız.']]},
    {h:'Genel gerçekler ve şimdiki durum', ex:[['Hablo turco, inglés y un poco de español.','Türkçe, İngilizce ve biraz İspanyolca konuşuyorum.'],['El agua hierve a cien grados.','Su yüz derecede kaynar.'],['Vivimos en Esmirna.','İzmir’de yaşıyoruz.']]},
    {h:'Zaman ifadesiyle yakın gelecek', p:'Yanında “mañana, esta noche, el lunes…” gibi bir zaman ifadesi varsa presente gelecek anlamı da verir.',
     ex:[['Mañana trabajo en casa.','Yarın evden çalışıyorum.'],['Esta noche cenamos fuera.','Bu akşam dışarıda yiyoruz.']]},
    {h:'Olumsuz ve soru', p:'Olumsuzluk için fiilin hemen önüne <b>no</b> konur. Soru, tonlamayla ya da özne fiilin arkasına alınarak yapılır.',
     ex:[['¿Hablas inglés? — No, no hablo inglés.','İngilizce konuşur musun? — Hayır, konuşmam.'],['¿Dónde vive tu hermana?','Kız kardeşin nerede yaşıyor?'],['¿Trabaja usted aquí?','Siz burada mı çalışıyorsunuz?']]},
    {h:'Sıklık zarfları', p:'<b>siempre</b> (her zaman), <b>normalmente</b> (genelde), <b>a menudo</b> (sık sık), <b>a veces</b> (bazen), <b>nunca</b> (asla). <b>Nunca</b> fiilden sonra gelirse önüne <b>no</b> eklenir.',
     ex:[['Siempre desayuno café con leche.','Kahvaltıda hep sütlü kahve içerim.'],['A veces leemos el periódico.','Bazen gazete okuruz.'],['Nunca como carne. = No como carne nunca.','Asla et yemem.']]},
    {h:'Türkçe “-iyor” ile İspanyolca presente', p:'Türkçede “çalışıyorum” hem alışkanlık hem şu an demektir. İspanyolcada alışkanlık için <b>presente</b> yeterlidir; “tam şu an” vurgusu için <b>estar + gerundio</b> kullanılır (Tema 10).',
     blocks:[{tr:'“İspanyolca öğreniyorum” (bu dönem, genel olarak) → <b>Aprendo español.</b> / “Şu an ders çalışıyorum” → <b>Estoy estudiando.</b>'}]}
  ],
  ej:[
    {t:'fill', title:'Fiili doğru şahısla çek.', es:'Complete con el verbo en presente.', example:'Yo <b>hablo</b> tres idiomas. (hablar)', items:[
      'Tú [trabajas] mucho. (trabajar)','Nosotros [vivimos] en el centro. (vivir)','Ella [estudia] Medicina. (estudiar)','Vosotros [coméis] muy rápido. (comer)',
      '¿Usted [bebe] café? (beber)','Mis padres [escuchan] la radio. (escuchar)','Yo [leo] el periódico por la mañana. (leer)','¿Vosotras [vivís] juntas? (vivir)',
      'Los niños [aprenden] muy rápido. (aprender)','Tú [escribes] muy bien. (escribir)','Nosotros [compramos] el pan aquí. (comprar)','Ella [abre] la ventana. (abrir)']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Mi hermano {vive*|vives} en Berlín.','¿Vosotros {coméis*|comemos} en casa?','Yo no {fumo*|fuma}.','Ellos {escriben*|escribís} muchos correos.',
      'Nosotros {recibimos*|recibemos} visitas los domingos.','¿Tú {comprendes*|comprende} el ejercicio?','Usted {habla*|hablas} muy bien español.','Ana y yo {cocinamos*|cocinan} juntos.']},
    {t:'fill', title:'Kutudaki fiillerden uygun olanı seç ve çek.', es:'Complete con un verbo del recuadro.', box:['llegar','abrir','desayunar','vender','bailar','estudiar','correr','escribir'], items:[
      'El supermercado [abre] a las nueve.','Yo siempre [desayuno] tostadas con aceite.','Mi hijo [estudia] en la universidad.','En esa tienda [venden] ropa de segunda mano.',
      'Los domingos (nosotros) [corremos] por el parque.','¿Tú [bailas] salsa?','El tren [llega] a las ocho y diez.','Mi abuela me [escribe] cartas.']},
    {t:'order', title:'Kelimeleri sıraya koy (olumsuz ve sıklık zarflarına dikkat).', es:'Ordene las frases.', items:[
      'Yo no bebo alcohol.','Nunca comemos en restaurantes. || No comemos nunca en restaurantes.','¿Dónde vives tú? || ¿Tú dónde vives?','Mi padre siempre lee el periódico.','A veces escucho la radio.']},
    {t:'write', title:'Özneyi değiştirip cümleyi yeniden yaz.', es:'Cambie el sujeto.', example:'Yo vivo en Madrid. (nosotros) → <b>Vivimos en Madrid.</b>', items:[
      ['Yo trabajo en un banco. (ellas)','Trabajan en un banco.|Ellas trabajan en un banco.'],['Tú comes mucho. (vosotros)','Coméis mucho.|Vosotros coméis mucho.'],
      ['Él escribe novelas. (yo)','Escribo novelas.|Yo escribo novelas.'],['Nosotros bebemos agua. (usted)','Bebe agua.|Usted bebe agua.'],['Ella vive sola. (tú)','Vives sola.|Tú vives sola.|Vives solo.|Tú vives solo.']]},
    {t:'free', title:'Tipik bir hafta içi gününü anlat.', es:'Describa un día normal.', items:['Por la mañana…','Por la tarde…','Por la noche…'],
      model:['Por la mañana desayuno y tomo el autobús a las ocho.','Por la tarde trabajo en casa y estudio español.','Por la noche ceno con mi familia y leo un poco.']}
  ],
  resumen:['-ar: <b>o, as, a, amos, áis, an</b>','-er: <b>o, es, e, emos, éis, en</b>','-ir: <b>o, es, e, imos, ís, en</b>','Olumsuz: <b>no</b> + fiil · nunca fiilden sonra gelirse <b>no … nunca</b>.'],
  mistakes:[['Yo nunca no como carne.','Yo nunca como carne. / No como carne nunca.','nunca fiilden önce gelirse no kullanılmaz.'],['Nosotros vivemos','Nosotros vivimos','-ir fiillerinde nosotros: -imos.'],['Ella comes','Ella come','3. tekil şahısta -s yok.']]
});
