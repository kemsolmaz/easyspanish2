VG.unit({
  n:34,
  intro:'Soru kelimeleri İspanyolcada <b>her zaman aksanlıdır</b> ve soru cümlesi iki yönlü soru işaretiyle yazılır: <b>¿…?</b> En çok karıştırılan ikililer: <b class="hl">qué / cuál</b> ve <b class="hl">por qué / porque</b>. Edat varsa soru kelimesinin <b>önüne</b> gelir: <b class="hl">¿De dónde…? ¿Con quién…?</b>',
  observe:{
    alt:'Soru kelimeleri',
    panels:[
      { bg:'sky', items:[
        {p:'plane', x:250, y:60, s:.7},
        {ch:'elena', id:'e', x:80, pose:'phone', mood:'talk'},{ch:'carlos', id:'c', x:250, flip:true, pose:'phone'},
        {say:'¿**Desde dónde**\nme llamas?', by:'e', x:95, y:44, tr:'Nereden arıyorsun beni?'},
        {say:'Desde el aeropuerto.', by:'c', x:225, y:126, tr:'Havalimanından.'} ] },
      { bg:'sand', items:[
        {p:'apple', x:165, y:250},{p:'apple', x:185, y:256, c:'#6FA275'},
        {ch:'marta', id:'m', x:70, mood:'talk'},{ch:'camarero', id:'c', x:255, flip:true, bow:false, shirt:'#2F7D6E'},
        {say:'¿**Cuánto** cuestan\nlas manzanas?', by:'m', x:90, y:40, tr:'Elmalar ne kadar?'},
        {say:'Dos euros el kilo.\n¿**Cuántas** quiere?', by:'c', x:235, y:106, tr:'Kilosu iki avro. Kaç tane istersiniz?'} ] },
      { bg:'rose', items:[
        {p:'shirt', x:150, y:180, c:'#2F7D6E', s:.9},{p:'shirt', x:205, y:186, c:'#D9633B', s:.9},
        {ch:'luis', id:'l', x:65, mood:'talk'},{ch:'ana', id:'a', x:265, flip:true, mood:'neutral', pose:'think'},
        {say:'¿**Cuál** te gusta más?', by:'l', x:100, y:46, tr:'Hangisini daha çok beğendin?'},
        {say:'Mmm… la verde.', by:'a', x:240, y:110, tr:'Hmm… yeşili.'} ] }
    ],
    q:'<b class="hl">¿Desde dónde?</b> (edat önde) · <b class="hl">¿Cuánto?</b> fiille, <b class="hl">¿Cuántas?</b> isme uyar · <b class="hl">¿Cuál?</b> seçenekler arasından seçim.'
  },
  forma:[
    {table:{cap:'Soru kelimeleri', head:['Soru','Anlam','Ne ile?','Örnek'], rows:[
      ['**¿Qué?**','ne? hangi?','fiil / isim','¿Qué quieres? ¿Qué camisa prefieres?'],['**¿Cuál? ¿Cuáles?**','hangisi?','fiil (ser)','¿Cuál es tu número?'],['**¿Quién? ¿Quiénes?**','kim?','fiil','¿Quién es ese chico?'],
      ['**¿Cuánto/-a/-os/-as?**','ne kadar? kaç?','fiil / isim','¿Cuánto cuesta? ¿Cuántos hijos tienes?'],['**¿Dónde?**','nerede?','fiil','¿Dónde vives?'],['**¿Adónde?**','nereye?','hareket fiili','¿Adónde vas?'],
      ['**¿Cuándo?**','ne zaman?','fiil','¿Cuándo empieza?'],['**¿Cómo?**','nasıl?','fiil','¿Cómo te llamas?'],['**¿Por qué?**','neden?','fiil','¿Por qué no vienes? — Porque…']]}},
    {table:{cap:'Edat + soru kelimesi', head:['Soru','Anlam'], rows:[['¿De dónde eres?','Nerelisin?'],['¿A qué hora sale el tren?','Tren saat kaçta kalkıyor?'],['¿Con quién vives?','Kiminle yaşıyorsun?'],['¿Para qué sirve esto?','Bu ne işe yarar?'],['¿De quién es este móvil?','Bu telefon kimin?'],['¿Hasta cuándo te quedas?','Ne zamana kadar kalıyorsun?']]}}
  ],
  uso:[
    {h:'QUÉ: fiille veya isimle', ex:[['¿Qué quieres, pan o arroz?','Ne istersin, ekmek mi pilav mı?'],['¿Qué canción estás cantando?','Hangi şarkıyı söylüyorsun?'],['¿Qué es esto?','Bu ne?']]},
    {h:'CUÁL / CUÁLES: seçenekler arasından, ser ile bilgi sorarken', p:'<b>qué + isim</b>, <b>cuál + fiil</b>. “Adresin ne?” gibi bilgi sorularında <b>ser</b> ile <b>cuál</b> kullanılır.',
     ex:[['¿Cuál te gusta más, el rojo o el azul?','Hangisini daha çok seviyorsun, kırmızıyı mı maviyi mi?'],['¿Cuál es tu dirección?','Adresin ne?'],['¿Cuáles son tus libros?','Senin kitapların hangileri?']],
     blocks:[{mistakes:[['¿Qué es tu número de teléfono?','¿Cuál es tu número de teléfono?','Bilgi sorusu + ser → cuál.'],['¿Cuál camisa quieres?','¿Qué camisa quieres?','İsimden önce qué.']]}]},
    {h:'QUIÉN / QUIÉNES: kişi', ex:[['¿Quién es ese? — Juan, el hermano de Asun.','O kim? — Juan, Asun’un kardeşi.'],['¿Quiénes son aquellos? — Los primos de Daniel.','Şunlar kim? — Daniel’in kuzenleri.']]},
    {h:'CUÁNTO: fiille değişmez, isme uyar', ex:[['¿Cuánto vale esto?','Bu ne kadar?'],['¿Cuánta azúcar le pongo?','Ne kadar şeker koyayım?'],['¿Cuántos hijos tienes?','Kaç çocuğun var?'],['¿Cuántas galletas quieres?','Kaç kurabiye istersin?']]},
    {h:'POR QUÉ / PORQUE', ex:[['¿Por qué estudias español? — Porque me encanta.','Neden İspanyolca öğreniyorsun? — Çünkü bayılıyorum.']]},
    {h:'Dolaylı sorularda da aksan kalır', ex:[['No sé dónde vive.','Nerede oturduğunu bilmiyorum.'],['Dime qué quieres.','Ne istediğini söyle.'],['¿Sabes cuándo llega?','Ne zaman geldiğini biliyor musun?']],
     blocks:[{tr:'Türkçede soru eki (mi/mı) ve soru kelimesi cümlenin farklı yerlerinde olabilir; İspanyolcada soru kelimesi <b>cümlenin başına</b>, edat da onun <b>önüne</b> gelir: “Kiminle gidiyorsun?” → <b>¿Con quién vas?</b>'}]}
  ],
  ej:[
    {t:'choice', title:'Uygun soru kelimesini seç.', es:'Elija el interrogativo.', items:[
      '¿{Dónde*|Cuándo|Cómo} vives? — En Bilbao.','¿{Cuándo*|Dónde|Qué} es tu cumpleaños? — El 3 de mayo.','¿{Cómo*|Qué|Cuál} te llamas? — Leyla.','¿{Quién*|Qué|Cuál} es esa chica? — Mi prima.',
      '¿{Cuántos*|Cuántas|Cuánto} años tienes? — Treinta.','¿{Por qué*|Porque|Para qué} no viniste? — Porque estaba enfermo.','¿{Qué*|Cuál} quieres beber? — Agua.','¿{Cuál*|Qué} es tu película favorita?',
      '¿{Cuánto*|Cuántos} cuesta este libro? — Quince euros.','¿{Adónde*|Dónde} vas tan rápido? — Al trabajo.','¿{De dónde*|Dónde} eres? — De Turquía.','¿{Con quién*|Quién} vives? — Con mis padres.']},
    {t:'fill', title:'Cevaba bakarak soru kelimesini yaz.', es:'Escriba el interrogativo según la respuesta.', items:[
      '¿[Qué] estás leyendo? — Una novela de misterio.','¿[Cuántas] hermanas tienes? — Dos.','¿[Cuándo] vuelves? — El domingo.','¿[Cómo] está tu madre? — Muy bien, gracias.',
      '¿[Quiénes] son esos señores? — Los padres de Ana.','¿[Cuál] prefieres, el té o el café? — El té.','¿A [qué] hora empieza la clase? — A las nueve.','¿[Dónde] están las llaves? — En la mesa.',
      '¿[Cuánta] leche quieres? — Un poco.','¿[Por qué] estás triste? — Porque he perdido el trabajo.']},
    {t:'choice', title:'QUÉ mi CUÁL mı?', es:'¿QUÉ o CUÁL?', items:[
      '¿{Qué*|Cuál} libro estás leyendo?','¿{Qué|Cuál*} es tu dirección?','¿{Qué*|Cuál} haces los domingos?','¿{Qué|Cuáles*} son tus zapatos?','¿{Qué*|Cuál} color te gusta?','Tengo dos entradas. ¿{Qué|Cuál*} quieres?']},
    {t:'write', title:'Altı çizili bilgiyi soran soruyu yaz.', es:'Haga la pregunta.', example:'Vivo <b>en Sevilla</b>. → <b>¿Dónde vives?</b>', items:[
      ['Me llamo <b>Carmen</b>.','¿Cómo te llamas?'],['Tengo <b>tres</b> hermanos.','¿Cuántos hermanos tienes?'],['Soy <b>de Chile</b>.','¿De dónde eres?'],['La película empieza <b>a las diez</b>.','¿A qué hora empieza la película?'],
      ['Voy al cine <b>con Pedro</b>.','¿Con quién vas al cine?'],['Estudio español <b>porque quiero vivir en Madrid</b>.','¿Por qué estudias español?']]}
  ],
  resumen:['Soru kelimeleri hep aksanlı; soru ¿…? ile yazılır.','qué + isim / fiil · cuál + fiil (seçim, ser + bilgi).','cuánto fiille değişmez, isimle uyar.','Edat önde: ¿De dónde? ¿Con quién? ¿A qué hora?','¿Por qué? → Porque…'],
  mistakes:[['¿Donde vives?','¿Dónde vives?','Aksan şart.'],['¿Quién vives con?','¿Con quién vives?','Edat önde.'],['¿Cuánto hermanos?','¿Cuántos hermanos?','İsme uyar.']]
});
