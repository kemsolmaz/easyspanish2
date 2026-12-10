VG.unit({
  n:32,
  intro:'Türkçede artikel yok; bu yüzden İspanyolcada <b>ne zaman el/la</b>, <b>ne zaman un/una</b>, <b>ne zaman hiç artikel olmadan</b> konuşulacağı Türk öğrenciler için en zor konulardan biridir. Bu tekrar ünitesi kuralları tek yerde topluyor.',
  observe:{
    alt:'Belirli ve belirsiz artikeller',
    panels:[
      { bg:'sky', items:[
        {p:'dog', x:160, y:262, s:.8},
        {ch:'luis', id:'l', x:70, mood:'talk'},{ch:'abuela', id:'g', x:250, flip:true},
        {say:'Perdone, ¿hay **un**\nveterinario por aquí?', by:'l', x:100, y:40, tr:'Affedersiniz, buralarda bir veteriner var mı?'},
        {say:'Sí, **el** veterinario abre\n**a las** cinco.', by:'g', x:220, y:106, tr:'Evet, veteriner beşte açıyor.'} ] },
      { bg:'sand', items:[
        {ch:'camarero', id:'c', x:110, pose:'wave', mood:'talk'},
        {say:'¡Buenos días,\nseñor Pérez!', by:'c', x:150, y:46, tr:'Günaydın, Bay Pérez!'},
        {label:'**El** señor Pérez es cliente.', x:208, y:116, fs:12.5, box:'#fff'} ] },
      { bg:'mint', items:[
        {ch:'marta', id:'m', x:110, mood:'talk', pose:'hold', holds:'book'},
        {say:'Soy profesora.\nNo tengo hijos.', by:'m', x:150, y:50, tr:'Öğretmenim. Çocuğum yok.'} ] }
    ],
    q:'İlk kez söz edilen → <b class="hl">un</b> veterinario; bilinen → <b class="hl">el</b> veterinario. Hitapta artikel yok (<b>señor Pérez</b>), üçüncü kişi olarak söz ederken var (<b class="hl">el</b> señor Pérez). Meslek ve genel çoğulda artikel yok.'
  },
  forma:[
    {tables:[
      {cap:'Belirli', head:['','Eril','Dişil'], rows:[['Tekil','el','la'],['Çoğul','los','las']]},
      {cap:'Belirsiz', head:['','Eril','Dişil'], rows:[['Tekil','un','una'],['Çoğul','unos','unas']]}
    ]},
    {table:{cap:'Hatırla', head:['Kural','Örnek'], rows:[['a + el = **al** · de + el = **del**','Voy al banco. Vengo del médico.'],['Vurgulu a- / ha- ile başlayan dişil isimler tekilde **el / un** alır','**el** agua fría, **un** aula grande, **el** hambre (ama **las** aguas)']]}}
  ],
  uso:[
    {h:'Belirli artikel (el, la, los, las)', blocks:[{table:{head:['Ne zaman?','Örnek'], rows:[
      ['Bilinen, belli bir şey','Tráeme el libro. Hay que sacar al perro.'],['Saat','Es la una. El banco abre a las ocho.'],['Haftanın günleri (“-de” anlamında)','El sábado vi a Pepe. Los lunes voy a yoga.'],
      ['señor / señora + soyadı (3. kişi)','El señor Pérez tiene mucha experiencia. (Hitapta yok: ¡Señor Pérez!)'],['Tek olan şeyler','el sol, la luna, el Papa'],['gustar tipi fiillerle genel isim','No me gustan las frutas. Me encanta el café.'],
      ['Nehir, deniz, okyanus, dağ, ada','el Ebro, el Mediterráneo, las Canarias'],['Vücut parçaları ve giysiler (iyelik yerine)','Me duele la cabeza. Ponte el abrigo.']]}}]},
    {h:'Belirsiz artikel (un, una, unos, unas)', blocks:[{table:{head:['Ne zaman?','Örnek'], rows:[
      ['İlk kez söz edilen şey','Me he comprado un perro.'],['hay ile','¿Dónde hay un bolígrafo?'],['Sıfatla nitelenen meslek','Conozco a un electricista buenísimo. Es una médica excelente.'],['unos / unas = birkaç, yaklaşık','Tengo unos amigos en Lima. Cuesta unos diez euros.']]}}]},
    {h:'Artikelsiz', blocks:[{table:{head:['Ne zaman?','Örnek'], rows:[
      ['ser + meslek / milliyet / din','Mario es periodista. Soy turco.'],['Miktarı belirtilmeyen nesne (genel)','No tengo hijos. Dame azúcar. He comprado sillas nuevas.'],['hay + genel çoğul / sayılamayan','No hay trabajo. Hay flores en la mesa.'],['Hitap','Buenos días, señora García.'],['Ülke ve şehir adlarının çoğu','España, Madrid, Turquía (ama: la India, el Perú opsiyonel)']]}}]},
    {h:'Türk öğrenciler için', blocks:[{tr:'Türkçedeki “-i” belirtme eki çoğu zaman <b>el/la</b>’ya karşılık gelir: “Kitab<b>ı</b> getir” → <b>Trae el libro</b>. “bir” → <b>un/una</b>. “Kitap okuyorum” (genel) → <b>Leo libros</b> (artikelsiz).'}]}
  ],
  ej:[
    {t:'choice', title:'Doğru artikeli seç (— = artikel yok).', es:'Elija el artículo (— = sin artículo).', items:[
      'Mi hermano es {un|el|—*} médico.','Mi hermano es {un*|el|—} médico muy bueno.','{El*|Un|—} sábado vamos a la playa.','Perdone, ¿hay {la|una*|—} farmacia por aquí?',
      '{La*|Una|—} farmacia está en la plaza.','No me gusta {la*|una|—} cerveza.','No tengo {los|unos|—*} hermanos.','Son {las*|unas|—} tres y media.',
      'Buenos días, {la|—*} señora Martín.','{La*|Una|—} señora Martín no está.','Me duele {la*|mi|—} espalda.','Necesito {un*|el|—} bolígrafo, ¿me prestas uno?',
      'Hay {las|unas|—*} flores en la mesa.','{El*|Un} agua está muy fría.','Vivo en {—*|la} Turquía.','Cuesta {unos*|los|—} veinte euros.']},
    {t:'fill', title:'AL, DEL, EL ya da LA yaz.', es:'Complete con AL, DEL, EL o LA.', items:[
      'Mañana voy [al] dentista.','Vengo [del] mercado.','[El] lunes tengo clase de baile.','La casa [del] señor Ruiz es enorme.','[El] agua del mar está fría.','Te espero en la puerta [del] cine.']},
    {t:'fill', title:'Metni artikellerle tamamla (gerekmiyorsa “-” yaz).', es:'Complete el texto (si no hace falta, escriba -).', items:[
      'Ayer conocí a [un] chico muy simpático.','[El] chico se llama Daniel y es [-|—] arquitecto.','Vive en [un] piso pequeño en [el] centro.','Tiene [un] perro y dos gatos.','[El] perro se llama Toby.','Daniel es [-|—] argentino, pero vive en [-|—] Madrid.']}
  ],
  resumen:['Belirli: bilinen şey, saat, günler, señor + soyadı (3. kişi), tek olanlar, gustar, vücut parçaları.','Belirsiz: ilk kez söz, hay, sıfatlı meslek, unos = yaklaşık.','Artikelsiz: ser + meslek, genel çoğul/sayılamayan nesne, hitap, çoğu ülke adı.','al / del · el agua, el aula.'],
  mistakes:[['Es un profesor.','Es profesor.','ser + meslek.'],['Hay el banco aquí.','Hay un banco aquí.','hay + belirsiz.'],['Me gusta café.','Me gusta el café.','gustar ile artikel.'],['¡Hola, el señor López!','¡Hola, señor López!','Hitapta artikel yok.']]
});
