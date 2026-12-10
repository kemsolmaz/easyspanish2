VG.unit({
  n:23,
  intro:'Türkçede “-e, -de, -den, ile” gibi hal ekleri kelimenin sonuna gelir; İspanyolcada bu işi kelimenin <b>önüne</b> gelen edatlar görür. Bu ünitede en sık beş edatı görüyoruz: <b class="hl">a, con, de, desde, en</b>.',
  observe:{
    alt:'a, con, de, desde, en edatları',
    panels:[
      { bg:'sky', items:[
        {p:'train', x:210, y:230, s:1.1},{p:'clock', x:265, y:70, h:3, m:0, s:.8},
        {ch:'luis', id:'l', x:70, mood:'talk'},
        {say:'El tren **de** Londres\nllega **a** las tres.', by:'l', x:150, y:46, tr:'Londra treni saat üçte varıyor.'} ] },
      { bg:'rose', items:[
        {p:'house', x:250, y:150, s:.8},
        {ch:'ana', id:'a', x:80, mood:'talk'},{ch:'abuela', id:'g', x:180, s:.9},
        {say:'Vivo **con** mi madre\n**en** Madrid.', by:'a', x:140, y:46, tr:'Annemle Madrid’de yaşıyorum.'} ] },
      { bg:'sand', items:[
        {p:'shirt', x:240, y:170, c:'#B65E8C', s:1.3},
        {ch:'marta', id:'m', x:90, mood:'talk', pose:'point'},
        {say:'Quiero un jersey\n**de** lana.', by:'m', x:130, y:50, tr:'Yün bir kazak istiyorum.'} ] }
    ],
    q:'<b class="hl">de</b> Londres (nereden), <b class="hl">a</b> las tres (saat), <b class="hl">con</b> mi madre (ile), <b class="hl">en</b> Madrid (-de), <b class="hl">de</b> lana (malzeme).'
  },
  forma:[
    {table:{cap:'Türkçe hal ekleriyle kaba karşılıklar', head:['Türkçe','İspanyolca','Örnek'], rows:[['-e / -a (yön)','**a**','Voy **a** Madrid. (Madrid’e)'],['-de / -da (yer)','**en**','Estoy **en** casa. (evde)'],['-den / -dan','**de** / **desde**','Vengo **de** Bursa. (Bursa’dan)'],['ile','**con**','Voy **con** Ana. (Ana ile)'],['-in (sahiplik)','**de**','el coche **de** Ana (Ana’nın arabası)']]}},
    {table:{cap:'Zorunlu birleşmeler', head:['','',''], firstMuted:false, rows:[['**a + el = al**','Voy al cine.','(a el cine değil)'],['**de + el = del**','Vengo del trabajo.','(de el trabajo değil)'],['con + mí / ti','**conmigo, contigo**','¿Vienes conmigo?']], note:'<b>a la, de la, a los, de las</b> birleşmez. Özel isimlerdeki “El” de birleşmez: <i>Voy a El Cairo.</i>'}}
  ],
  uso:[
    {h:'A: yön, saat, amaç, dolaylı nesne', ex:[['Mañana voy a Sevilla.','Yarın Sevilla’ya gidiyorum.'],['La clase empieza a las ocho.','Ders sekizde başlıyor.'],['Vengo a comprar pan.','Ekmek almaya geldim.'],['¿Le has dado el regalo a tu hermana?','Hediyeyi kız kardeşine verdin mi?']]},
    {h:'Kişi nesnesinden önce “a” (a personal)', p:'Doğrudan nesne <b>belirli bir kişi</b> (ya da evcil hayvan) ise önüne <b>a</b> gelir. Türkçede bu “-i” belirtme ekine benzer.',
     ex:[['He visto a tu marido en el café.','Kocanı kafede gördüm.'],['Quiero mucho a mis abuelos.','Dedemle ninemi çok severim.'],['Busco a mi perro.','Köpeğimi arıyorum.'],['Busco un piso. (şey → a yok)','Bir daire arıyorum.']]},
    {h:'CON: birliktelik, araç, tarz', ex:[['Vive con sus padres.','Annesi ve babasıyla yaşıyor.'],['Lo ha escrito con lápiz.','Onu kurşun kalemle yazdı.'],['Trabaja con mucho interés.','Büyük bir ilgiyle çalışıyor.'],['Un café con leche, por favor.','Sütlü bir kahve, lütfen.']]},
    {h:'DE: sahiplik, malzeme, köken, içerik, “-den … -e”', ex:[['¿De quién es este coche? — De mi hermana.','Bu araba kimin? — Kız kardeşimin.'],['Una mesa de madera / un helado de fresa','Ahşap masa / çilekli dondurma'],['Este café es de Colombia.','Bu kahve Kolombiya’dan.'],['Trabajo de nueve a cinco.','Dokuzdan beşe kadar çalışıyorum.'],['un vaso de agua','bir bardak su'],['La chica del sombrero es mi prima.','Şapkalı kız kuzenim.'],['Son las cinco de la mañana.','Sabahın beşi.']]},
    {h:'DESDE: başlangıç noktası (yer ve zaman)', p:'<b>desde … hasta</b> (-den … -e kadar), <b>desde</b> + zaman noktası, <b>desde hace</b> + süre.',
     ex:[['Fui andando desde mi casa hasta el centro.','Evimden merkeze kadar yürüdüm.'],['Vivo aquí desde 2018.','2018’den beri burada yaşıyorum.'],['Estudio español desde hace dos años.','İki yıldır İspanyolca öğreniyorum.']]},
    {h:'EN: yer, ulaşım, ay/yıl/mevsim, dil', ex:[['Las llaves están en el cajón.','Anahtarlar çekmecede.'],['Voy al trabajo en metro.','İşe metroyla giderim. (ama: a pie)'],['Nací en julio / en 1990 / en verano.','Temmuzda / 1990’da / yazın doğdum.'],['¿Cómo se dice en español?','İspanyolcada nasıl denir?']],
     blocks:[{warn:'Günlerde ve tarihlerde <b>en</b> kullanılmaz, artikel kullanılır: <i>Te veo <b>el</b> lunes</i> (pazartesi), <i><b>el</b> 3 de mayo</i>.'}]}
  ],
  ej:[
    {t:'choice', title:'Doğru edatı seç.', es:'Elija la preposición correcta.', items:[
      'Voy {a*|en|de} la playa.','Mis padres viven {en*|a|con} Valencia.','Este reloj es {de*|con|en} oro.','Siempre voy {en*|con|a} autobús.',
      'Ella trabaja {desde*|en|a} las ocho {hasta*|a|en} las tres.','He quedado {con*|a|de} Marta.','La película empieza {a*|en|de} las nueve.','Nací {en*|a|de} 1995.',
      '¿De quién es? — Es {de*|a|con} Pedro.','Vengo {de*|a|en} la oficina.','Escribe {con*|en|de} la mano izquierda.','Estudio inglés {desde*|en|de} hace tres años.',
      '¿Quieres un vaso {de*|con|en} agua?','Voy al trabajo {a*|en} pie.']},
    {t:'fill', title:'AL, DEL, A LA ya da DE LA yaz.', es:'Complete con AL, DEL, A LA, DE LA.', items:[
      'Esta tarde voy [al] médico.','Vuelvo [del] supermercado.','Llevo a los niños [a la] escuela.','Es la hermana [del] director.','Salgo [de la] oficina a las seis.','¿Vamos [al] parque?']},
    {t:'choice', title:'Kişi nesnesi: A gerekli mi?', es:'¿Con A o sin A?', items:[
      'Ayer vi {a*|—} tu hermano en el centro.','Ayer vi {a|—*} una película muy buena.','Busco {a|—*} un trabajo nuevo.','Busco {a*|—} mi hijo, ¿lo has visto?',
      'Conozco {a*|—} muchas personas aquí.','Quiero {a|—*} un café, por favor.']},
    {t:'fill', title:'Uygun edatı yaz (a, con, de, desde, en).', es:'Complete con la preposición adecuada.', items:[
      'Mi hermano estudia [en] la Universidad de Granada.','Hoy cenamos [con] unos amigos.','Este tren viene [de] Barcelona.','La tienda está abierta [de] nueve a dos.',
      'No he dormido bien [desde] el lunes.','Vamos [a] casa de mi abuela.','Me gusta el té [con] limón.','Mi cumpleaños es [en] agosto.']}
  ],
  resumen:['a: yön, saat, amaç, dolaylı nesne, kişi nesnesi · <b>a + el = al</b>.','con: ile · conmigo, contigo.','de: sahiplik, malzeme, köken, içerik, de … a · <b>de + el = del</b>.','desde: başlangıç (desde … hasta, desde hace).','en: yer, ulaşım, ay/yıl/mevsim, dil (ama a pie, el lunes).'],
  mistakes:[['Voy a el cine.','Voy al cine.','a + el = al.'],['Vi tu madre.','Vi a tu madre.','Belirli kişi → a.'],['en el lunes','el lunes','Günlerde edat yok.'],['con mí','conmigo','Özel biçim.']]
});
