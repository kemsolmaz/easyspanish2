VG.unit({
  n:14,
  intro:'Emir kipi (<b class="hl">imperativo</b>) talimat vermek, rica etmek, tavsiyede bulunmak ve yol tarif etmek için kullanılır. Türkçedeki “gel / gelin / geliniz” ayrımı burada da var: <b>tú</b> (samimi), <b>usted</b> (kibar), <b>vosotros</b> ve <b>ustedes</b> (çoğul).',
  observe:{
    alt:'Emir kipinin kullanımı',
    panels:[
      { bg:'sky', items:[
        {ch:'medico', id:'m', x:90, mood:'talk', pose:'give', holds:'bottle'},{ch:'carlos', id:'c', x:255, flip:true, mood:'sick'},
        {say:'**Tome** estas pastillas\ny **beba** mucha agua.', by:'m', x:130, y:40, tr:'Bu hapları alın ve bol su için.'} ] },
      { bg:'rose', items:[
        {p:'plate', x:220, y:222, c:'#6FA275'},
        {ch:'ana', id:'a', x:80, mood:'angry', pose:'point'},{ch:'pablo', id:'p', x:255, flip:true, mood:'sad'},
        {say:'¡**Come** la verdura!', by:'a', x:110, y:50, tr:'Sebzeni ye!'} ] },
      { bg:'sand', items:[
        {p:'map', x:220, y:210},
        {ch:'luis', id:'l', x:90, mood:'talk', pose:'point'},
        {say:'**Siga** todo recto\ny **gire** a la derecha.', by:'l', x:150, y:50, tr:'Dümdüz devam edin ve sağa dönün.'} ] }
    ],
    q:'Doktor ve yol tarifi <b>usted</b> ile (<b class="hl">tome, beba, siga, gire</b>), anne çocuğuna <b>tú</b> ile (<b class="hl">come</b>) konuşuyor.'
  },
  forma:[
    {table:{cap:'Olumlu emir — düzenli fiiller', head:['','HABLAR','COMER','ESCRIBIR'], rows:[
      ['tú','habl**a**','com**e**','escrib**e**'],['usted','habl**e**','com**a**','escrib**a**'],['vosotros/-as','habl**ad**','com**ed**','escrib**id**'],['ustedes','habl**en**','com**an**','escrib**an**']],
      note:'<b>tú</b> = presente’nin “él” biçimi (habla). <b>vosotros</b> = mastarın -r’si yerine <b>-d</b>. <b>usted/ustedes</b> = -ar fiillerinde -e/-en, -er/-ir fiillerinde -a/-an (ünlü “yer değiştirir”).'}},
    {table:{cap:'Düzensiz tú emirleri', head:['Mastar','tú','Mastar','tú'], rows:[['decir','**di**','salir','**sal**'],['hacer','**haz**','ser','**sé**'],['ir','**ve**','tener','**ten**'],['poner','**pon**','venir','**ven**']]}},
    {table:{cap:'usted / ustedes: “yo” biçiminden türer', head:['yo (presente)','usted','ustedes'], rows:[
      ['teng**o**','**tenga**','**tengan**'],['hag**o**','**haga**','**hagan**'],['pong**o**','**ponga**','**pongan**'],['vuelv**o**','**vuelva**','**vuelvan**'],['pid**o**','**pida**','**pidan**'],['—','ir → **vaya**, ser → **sea**, dar → **dé**, estar → **esté**, saber → **sepa**','vayan, sean, den, estén, sepan']]}},
    {table:{cap:'Olumsuz emir: no + (usted biçiminden türeyen kök)', head:['','HABLAR','COMER','HACER'], rows:[
      ['tú','no habl**es**','no com**as**','no hag**as**'],['usted','no habl**e**','no com**a**','no hag**a**'],['vosotros/-as','no habl**éis**','no com**áis**','no hag**áis**'],['ustedes','no habl**en**','no com**an**','no hag**an**']],
      note:'Olumsuz emirde tú ve vosotros biçimleri olumludan farklıdır: <b>come → no comas</b>, <b>venid → no vengáis</b>.'}}
  ],
  uso:[
    {h:'Talimat ve emir', ex:[['Abre la ventana, por favor.','Pencereyi aç lütfen.'],['Cierren el libro y escuchen.','Kitabı kapatın ve dinleyin.'],['¡No toques eso!','Ona dokunma!']]},
    {h:'Rica ve teklif', p:'İspanyolcada emir kipi kaba değildir; <b>por favor</b> ve uygun tonla çok doğal bir rica biçimidir. Misafire bir şey ikram ederken de kullanılır.',
     ex:[['Pasa, pasa, estás en tu casa.','Gel, gel, kendi evindesin.'],['Coja otro pastel, por favor.','Bir kek daha alın, lütfen.'],['Ven a mi fiesta el sábado.','Cumartesi partime gel.']]},
    {h:'Tavsiye', ex:[['Haz deporte y duerme ocho horas.','Spor yap ve sekiz saat uyu.'],['No bebas café por la noche.','Geceleri kahve içme.'],['Vaya al médico si no mejora.','İyileşmezseniz doktora gidin.']]},
    {h:'Yol tarifi ve kullanım talimatı', ex:[['Siga recto y tome la segunda calle a la izquierda.','Düz gidin ve soldan ikinci sokağa sapın.'],['Pulse el botón verde.','Yeşil düğmeye basın.'],['Cruce la plaza y pregunte allí.','Meydanı geçin ve orada sorun.']]},
    {h:'Daha kibar alternatif', p:'Emri yumuşatmak için soru kalıbı kullanılabilir.',
     ex:[['¿Puedes cerrar la puerta?','Kapıyı kapatabilir misin?'],['¿Me pasa la sal, por favor?','Tuzu uzatır mısınız lütfen?']],
     blocks:[{tr:'Türkçede “gel” (sen) / “gelin, geliniz” (siz) ayrımı İspanyolcada <b>ven</b> (tú) / <b>venga</b> (usted) / <b>venid</b> (vosotros) / <b>vengan</b> (ustedes) biçimlerine karşılık gelir.'}]}
  ],
  ej:[
    {t:'fill', title:'TÚ için olumlu emir yaz.', es:'Escriba el imperativo afirmativo (tú).', example:'hablar → <b>habla</b>', items:[
      'escuchar → [escucha]','leer → [lee]','abrir → [abre]','cerrar → [cierra]','venir → [ven]','hacer → [haz]','poner → [pon]','salir → [sal]','decir → [di]','ir → [ve]']},
    {t:'fill', title:'USTED için olumlu emir yaz.', es:'Escriba el imperativo afirmativo (usted).', example:'tomar → <b>tome</b>', items:[
      'pasar → [pase]','beber → [beba]','escribir → [escriba]','firmar → [firme]','hacer → [haga]','tener → [tenga]','ir → [vaya]','volver → [vuelva]']},
    {t:'fill', title:'Olumsuz emre çevir.', es:'Escriba el imperativo negativo.', example:'(tú) Fuma. → <b>No fumes.</b>', items:[
      '(tú) Habla. → No [hables].','(tú) Come. → No [comas].','(tú) Abre la puerta. → No [abras] la puerta.','(usted) Pase. → No [pase].',
      '(vosotros) Gritad. → No [gritéis].','(ustedes) Esperen. → No [esperen].','(tú) Ven. → No [vengas].','(tú) Hazlo así. → No lo [hagas] así.']},
    {t:'match', title:'Duruma uygun emri eşleştir.', es:'Relacione.', pairs:[
      ['Me duele la cabeza.','Tómate una aspirina.'],['Tengo mucho calor.','Abre la ventana.'],['No entiendo esta palabra.','Busca en el diccionario.'],
      ['Tengo sueño.','Acuéstate pronto.'],['Llego tarde al trabajo.','Coge un taxi.'],['Quiero aprender español.','Ve a clase y practica cada día.']]},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Señora, {siéntese*|siéntate} aquí.','Niños, {abrid*|abrís} los libros.','Pablo, no {comes|comas*} tan rápido.','Señores, {pasen*|pasad} por aquí, por favor.',
      'María, {di*|dice} la verdad.','No {hacéis|hagáis*} ruido, el bebé duerme.']},
    {t:'free', title:'Şehrine gelen bir arkadaşa beş tavsiye ver (tú).', es:'Dé cinco consejos a un amigo que visita su ciudad.', items:['1.','2.','3.','4.','5.'],
      model:['Visita el barrio antiguo por la mañana.','Come pescado en el puerto.','No cojas taxi en hora punta; usa el metro.','Ve al mercado el sábado.','Haz una excursión en barco al atardecer.']}
  ],
  resumen:['tú: presente’nin él biçimi (habla, come) · düzensiz: di, haz, ve, pon, sal, sé, ten, ven.','usted/ustedes: -ar → -e/-en; -er/-ir → -a/-an; kök “yo”dan (tenga, haga).','vosotros: -r → -d (hablad, comed).','Olumsuz: no + hables / hable / habléis / hablen.'],
  mistakes:[['No come eso. (tú)','No comas eso.','Olumsuz tú emri farklı.'],['Hace los deberes. (tú, emir)','Haz los deberes.','hacer → haz.'],['Señor, ven aquí.','Señor, venga aquí.','Kibar hitap → usted.']]
});
