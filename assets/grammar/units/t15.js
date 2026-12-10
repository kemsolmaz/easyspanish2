VG.unit({
  n:15,
  intro:'Dönüşlü fiillerle (levantarse, sentarse…) emir verirken zamir <b>fiilin sonuna bitişik</b> yazılır: <b class="hl">levántate, siéntese</b>. Olumsuz emirde ise zamir yine öne geçer: <b class="hl">no te levantes</b>. Vurguyu korumak için çoğu zaman aksan eklenir.',
  observe:{
    alt:'Emir kipi ve dönüşlü zamirler',
    panels:[
      { bg:'lav', items:[
        {p:'bed', x:230, y:236},{p:'clock', x:262, y:64, h:8, m:0},
        {ch:'ana', id:'a', x:85, mood:'angry', pose:'point'},{ch:'pablo', id:'p', x:220, flip:true, mood:'sleepy', y:250},
        {say:'¡**Levántate**,\nson las ocho!', by:'a', x:110, y:46, tr:'Kalk, saat sekiz!'} ] },
      { bg:'sky', items:[
        {p:'chair', x:250, y:210, s:1.3},
        {ch:'medico', id:'m', x:100, mood:'talk', pose:'point'},
        {say:'**Siéntese**,\npor favor.', by:'m', x:140, y:56, tr:'Oturun, lütfen.'} ] },
      { bg:'mint', items:[
        {ch:'luis', id:'l', x:80, mood:'talk', pose:'wave'},{ch:'sofia', id:'s', x:200, flip:true},{ch:'pablo', id:'p', x:275, flip:true},
        {say:'¡**Lavaos** las manos!', by:'l', x:120, y:50, tr:'Ellerinizi yıkayın!'} ] }
    ],
    q:'levanta + <b class="hl">te</b> = levánta<b class="hl">te</b>; siente + <b class="hl">se</b> = siénte<b class="hl">se</b>; lavad + <b class="hl">os</b> = lava<b class="hl">os</b> (d düşer).'
  },
  forma:[
    {table:{cap:'LEVANTARSE — emir', head:['','Olumlu','Olumsuz'], rows:[
      ['tú','**levántate**','no **te** levantes'],['usted','**levántese**','no **se** levante'],['vosotros/-as','**levantaos**','no **os** levantéis'],['ustedes','**levántense**','no **se** levanten']]}},
    {table:{cap:'Sık kullanılanlar', head:['Fiil','tú','usted','vosotros','ustedes'], rows:[
      ['sentarse','siéntate','siéntese','sentaos','siéntense'],['callarse','cállate','cállese','callaos','cállense'],['ponerse','ponte','póngase','poneos','pónganse'],['irse','vete','váyase','idos (*)','váyanse'],['acostarse','acuéstate','acuéstese','acostaos','acuéstense']],
      note:'(*) <b>irse</b> fiili vosotros’ta d’yi korur: <b>idos</b>. Konuşmada <b>iros</b> biçimi de çok sık duyulur.'}},
    {formula:['levanta','+','te','=','levántate']}
  ],
  uso:[
    {h:'Olumlu emirde zamir sona bitişir', p:'Zamir eklenince vurgulu hece sondan üçüncü heceye kayarsa aksan yazılır: <b>sienta → siéntate</b>. Tek heceli emirlerde (pon, ven) aksan gerekmez: <b>ponte</b>.',
     ex:[['Juanita, siéntate de una vez.','Juanita, artık otur şuraya.'],['Póngase cómodo.','Rahatınıza bakın.'],['Despiértate, que llegamos tarde.','Uyan, geç kalıyoruz.']]},
    {h:'vosotros: -d + os → -os', p:'vosotros emrine <b>os</b> eklenince sondaki <b>d</b> düşer.',
     ex:[['callad + os → callaos','susun'],['sentad + os → sentaos','oturun'],['Niños, poneos el abrigo.','Çocuklar, paltolarınızı giyin.']]},
    {h:'Olumsuz emirde zamir öne geçer', ex:[['No te preocupes.','Merak etme.'],['No se vaya todavía, por favor.','Lütfen henüz gitmeyin.'],['No os acostéis tarde.','Geç yatmayın.']]},
    {h:'Dönüşlü + nesne zamiri birlikte (ön bakış)', p:'Kişi kendisine bir şey yapıyorsa ve o şeyin zamiri de varsa sıra: <b>dönüşlü + lo/la/los/las</b>. Ayrıntılar Tema 29’da.',
     ex:[['Tienes mucha barba: aféitatela.','Sakalın çok uzamış: onu tıraş et.'],['Hace frío; el abrigo, póntelo.','Hava soğuk; paltoyu giy.'],['Coge el paraguas y llévalo.','Şemsiyeyi al ve götür.']]}
  ],
  ej:[
    {t:'fill', title:'TÚ ve USTED için emri yaz.', es:'Escriba el imperativo (tú / usted).', example:'acostarse → <b>acuéstate</b> / <b>acuéstese</b>', items:[
      'callarse → [cállate] / [cállese]','lavarse → [lávate] / [lávese]','levantarse → [levántate] / [levántese]','sentarse → [siéntate] / [siéntese]','ponerse → [ponte] / [póngase]','ducharse → [dúchate] / [dúchese]']},
    {t:'fill', title:'VOSOTROS ve USTEDES için emri yaz.', es:'Escriba el imperativo (vosotros / ustedes).', example:'callarse → <b>callaos</b> / <b>cállense</b>', items:[
      'sentarse → [sentaos] / [siéntense]','levantarse → [levantaos] / [levántense]','lavarse → [lavaos] / [lávense]','acostarse → [acostaos] / [acuéstense]']},
    {t:'fill', title:'Olumsuz emre çevir.', es:'Escriba en forma negativa.', example:'Levántate. → <b>No te levantes.</b>', items:[
      'Siéntate. → No [te sientes].','Acuéstese. → No [se acueste].','Duchaos. → No [os duchéis].','Vete. → No [te vayas].','Pónganse aquí. → No [se pongan] aquí.','Cállate. → No [te calles].']},
    {t:'choice', title:'Doğru yazımı seç.', es:'Elija la forma correcta.', items:[
      '{Sientate|Siéntate*} aquí, Ana.','Niños, {lavaos*|lavados|lavaros} los dientes.','Señor, {siéntese*|se siente} por favor.','No {te preocupes*|preocúpate}, todo va bien.',
      '{Ponte*|Pónte} la chaqueta.','Chicos, {callaos*|callados}, por favor.']},
    {t:'free', title:'Sabah evde çocuklara (vosotros) ve bir misafire (usted) ne dersin? Dönüşlü fiillerle yaz.', es:'Dé instrucciones con verbos reflexivos.', items:['A los niños…','A un invitado…'],
      model:['¡Levantaos ya, lavaos la cara y vestíos rápido!','Pase, siéntese y póngase cómodo, por favor.']}
  ],
  resumen:['Olumlu emirde zamir sona: <b>levántate, siéntese, levantaos, levántense</b>.','Vurgu kayarsa aksan: siéntate, cállese.','vosotros + os: d düşer (sentaos); istisna: idos.','Olumsuz emirde zamir önde: <b>no te levantes</b>.'],
  mistakes:[['Te levanta.','Levántate.','Olumlu emirde zamir sonda.'],['Sentados. (vosotros)','Sentaos.','d düşer, os eklenir.'],['No levántate.','No te levantes.','Olumsuzda zamir önde, fiil farklı.']]
});
