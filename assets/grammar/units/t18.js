VG.unit({
  n:18,
  intro:'En sık kullanılan fiillerin indefinido’su düzensizdir: <b class="hl">fui, tuve, hice, estuve, dije</b>… İyi haber: çoğu aynı ek takımını paylaşır (-e, -iste, -o, -imos, -isteis, -ieron) ve <b>hiç aksan almaz</b>.',
  observe:{
    alt:'Düzensiz pretérito indefinido',
    panels:[
      { bg:'sky', items:[
        {p:'suitcase', x:250, y:212, s:1.2},{p:'sun', x:260, y:60},
        {ch:'javi', id:'j', x:95, mood:'grin', pose:'wave'},
        {say:'El verano pasado\n**fui** a Sevilla.', by:'j', x:120, y:48, tr:'Geçen yaz Sevilla’ya gittim.'} ] },
      { bg:'mint', items:[
        {ch:'marta', id:'m', x:80, mood:'talk'},{ch:'elena', id:'e', x:245, flip:true, mood:'sleepy'},
        {say:'¿Qué **hiciste** ayer?', by:'m', x:105, y:44, tr:'Dün ne yaptın?'},
        {say:'**Estuve** en casa\ntodo el día.', by:'e', x:225, y:100, tr:'Bütün gün evdeydim.'} ] },
      { bg:'rose', items:[
        {p:'gift', x:240, y:214, s:1.3},
        {ch:'pablo', id:'p', x:100, mood:'grin', pose:'both'},
        {say:'¡El abuelo me\n**trajo** un regalo!', by:'p', x:140, y:60, tr:'Dedem bana bir hediye getirdi!'} ] }
    ],
    q:'<b class="hl">fui</b> (ir), <b class="hl">hiciste</b> (hacer), <b class="hl">estuve</b> (estar), <b class="hl">trajo</b> (traer): kökler tamamen değişiyor ve aksan yok.'
  },
  forma:[
    {table:{cap:'Güçlü kökler + ortak ekler', head:['Mastar','Kök','yo','él / ella','ellos'], rows:[
      ['tener','**tuv-**','tuve','tuvo','tuvieron'],['estar','**estuv-**','estuve','estuvo','estuvieron'],['andar','**anduv-**','anduve','anduvo','anduvieron'],['poder','**pud-**','pude','pudo','pudieron'],
      ['poner','**pus-**','puse','puso','pusieron'],['saber','**sup-**','supe','supo','supieron'],['venir','**vin-**','vine','vino','vinieron'],['querer','**quis-**','quise','quiso','quisieron'],
      ['hacer','**hic-**','hice','**hizo**','hicieron'],['decir','**dij-**','dije','dijo','**dijeron**'],['traer','**traj-**','traje','trajo','**trajeron**'],['conducir','**conduj-**','conduje','condujo','**condujeron**']],
      note:'Ortak ekler: <b>-e, -iste, -o, -imos, -isteis, -ieron</b>. Kökü <b>j</b> ile bitenlerde ellos eki <b>-eron</b> olur (dijeron, trajeron).'}},
    {tables:[
      {cap:'IR = SER (aynı biçim)', head:['Şahıs',''], rows:[['yo','**fui**'],['tú','**fuiste**'],['él / ella / usted','**fue**'],['nosotros/-as','**fuimos**'],['vosotros/-as','**fuisteis**'],['ellos / ellas / ustedes','**fueron**']]},
      {cap:'DAR ve VER', head:['Şahıs','DAR','VER'], rows:[['yo','di','vi'],['tú','diste','viste'],['él / ella / usted','dio','vio'],['nosotros/-as','dimos','vimos'],['vosotros/-as','disteis','visteis'],['ellos / ellas / ustedes','dieron','vieron']]}
    ]},
    {table:{cap:'-ir fiillerinde 3. şahıs kök değişimi (e → i, o → u)', head:['Mastar','él / ella / usted','ellos / ellas / ustedes'], rows:[['pedir','p**i**dió','p**i**dieron'],['sentir','s**i**ntió','s**i**ntieron'],['preferir','pref**i**rió','pref**i**rieron'],['servir','s**i**rvió','s**i**rvieron'],['dormir','d**u**rmió','d**u**rmieron'],['morir','m**u**rió','m**u**rieron']],
      note:'Diğer şahıslar düzenli: pedí, pediste, pedimos, pedisteis.'}}
  ],
  uso:[
    {h:'Güçlü köklü fiiller aksan almaz', ex:[['Tuve un accidente con la bici.','Bisikletle kaza yaptım.'],['¿Dónde estuviste el sábado?','Cumartesi neredeydin?'],['No pude dormir en toda la noche.','Bütün gece uyuyamadım.'],['Hizo mucho calor en agosto.','Ağustosta çok sıcak oldu.']]},
    {h:'ir ve ser aynı: bağlamdan anla', ex:[['Fui al mercado. (ir)','Pazara gittim.'],['Fue un día precioso. (ser)','Harika bir gündü.'],['¿Cómo fue la entrevista? (ser)','Mülakat nasıl geçti?']]},
    {h:'decir, traer, conducir: -eron', ex:[['Me dijeron que no.','Bana hayır dediler.'],['Los niños trajeron flores.','Çocuklar çiçek getirdi.']],
     blocks:[{mistakes:[['dijieron','dijeron'],['trajieron','trajeron']]}]},
    {h:'-ir fiillerinde 3. şahıs', ex:[['Pidió una pizza y se durmió en el sofá.','Pizza söyledi ve kanepede uyuyakaldı.'],['Mis abuelos murieron hace años.','Dedemle ninem yıllar önce öldü.']]},
    {h:'Bazı fiillerde anlam incelir', p:'<b>conocer</b> indefinido’da “tanışmak”, <b>saber</b> “öğrenmek, haber almak” anlamına gelir.',
     ex:[['Conocí a mi mujer en 2005.','Karımla 2005’te tanıştım.'],['Ayer supe la noticia.','Haberi dün öğrendim.']]}
  ],
  ej:[
    {t:'fill', title:'Pretérito indefinido ile çek.', es:'Complete con el pretérito indefinido.', example:'Ayer (yo) <b>tuve</b> un examen. (tener)', items:[
      'El sábado (nosotros) [fuimos] a la playa. (ir)','¿Qué [hiciste] el domingo? (hacer, tú)','Mi madre [estuvo] enferma la semana pasada. (estar)','Ayer no (yo) [pude] ir a clase. (poder)',
      'Mis amigos [vinieron] a casa. (venir)','¿Quién te [dijo] eso? (decir)','Los vecinos [trajeron] un pastel. (traer)','(Yo) [puse] las llaves en la mesa. (poner)',
      '¿Vosotros [estuvisteis] en la reunión? (estar)','El concierto [fue] fantástico. (ser)','Ella no [quiso] venir. (querer)','(Nosotros) [tuvimos] mucha suerte. (tener)']},
    {t:'choice', title:'Bu cümlede “fue/fui…” hangi fiil? IR mi SER mi?', es:'¿IR o SER?', items:[
      {q:'Ayer <b>fui</b> al dentista.', o:['ir','ser'], a:0},{q:'La fiesta <b>fue</b> muy divertida.', o:['ir','ser'], a:1},{q:'¿<b>Fuiste</b> tú quien llamó?', o:['ir','ser'], a:1},
      {q:'<b>Fuimos</b> a Roma en tren.', o:['ir','ser'], a:0},{q:'Picasso <b>fue</b> un pintor español.', o:['ir','ser'], a:1},{q:'Los niños <b>fueron</b> al parque.', o:['ir','ser'], a:0}]},
    {t:'fill', title:'-ir fiillerinin 3. şahsını yaz.', es:'Escriba la tercera persona.', items:[
      'Mi hijo [durmió] diez horas. (dormir)','Los clientes [pidieron] la cuenta. (pedir)','Ella [prefirió] quedarse en casa. (preferir)','El camarero nos [sirvió] el café. (servir)','¿Qué [sintieron] ustedes? (sentir)','El rey [murió] en 1700. (morir)']},
    {t:'write', title:'Cümleyi “ayer” ile geçmişe çevir.', es:'Pase a pretérito indefinido con AYER.', example:'Hago la compra. → <b>Ayer hice la compra.</b>', items:[
      ['Voy al gimnasio.','Ayer fui al gimnasio.'],['Tengo una reunión.','Ayer tuve una reunión.'],['Estamos en casa.','Ayer estuvimos en casa.'],['No puedo salir.','Ayer no pude salir.'],['Ellos vienen a cenar.','Ayer vinieron a cenar.|Ayer ellos vinieron a cenar.'],['Le digo la verdad.','Ayer le dije la verdad.']]},
    {t:'free', title:'Unutamadığın bir yolculuğu anlat.', es:'Cuente un viaje inolvidable.', items:['¿Adónde fuiste y con quién?','¿Qué hiciste?','¿Qué tal fue?'],
      model:['Hace dos años fui a Marruecos con mi hermana.','Estuvimos en Fez, anduvimos por el desierto y dormimos en una tienda.','Fue un viaje increíble; tuvimos mucha suerte con el tiempo.']}
  ],
  resumen:['Güçlü kökler: tuv-, estuv-, pud-, pus-, sup-, vin-, quis-, hic-, dij-, traj-.','Ekler: <b>-e, -iste, -o, -imos, -isteis, -ieron</b> (aksansız).','ir = ser: fui, fuiste, fue, fuimos, fuisteis, fueron.','-ir: pidió, durmió (sadece 3. şahıslar).'],
  mistakes:[['tuvé','tuve','Güçlü köklerde aksan yok.'],['hició','hizo','hacer → hizo.'],['dijieron','dijeron','-j kökte -eron.'],['pedió','pidió','e → i.']]
});
