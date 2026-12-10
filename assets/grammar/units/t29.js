VG.unit({
  n:29,
  intro:'Tema 15’te dönüşlü zamirlerin olumlu emre bitiştiğini gördük (levántate). Aynı kural <b>nesne zamirleri</b> için de geçerli: <b class="hl">dame</b> (bana ver), <b class="hl">cómpralo</b> (onu al), <b class="hl">dímelo</b> (bana onu söyle). Olumsuz emirde ise zamirler öne geçer: <b class="hl">no me lo digas</b>.',
  observe:{
    alt:'Emir ve nesne zamirleri',
    panels:[
      { bg:'sand', items:[
        {p:'cup', x:160, y:248},
        {ch:'ana', id:'a', x:75, mood:'talk'},{ch:'luis', id:'l', x:255, flip:true, mood:'sleepy'},
        {say:'¿Te preparo\nun café?', by:'a', x:90, y:44, tr:'Sana bir kahve yapayım mı?'},
        {say:'Sí, **prepáramelo**,\npor favor.', by:'l', x:235, y:110, tr:'Evet, yap bana lütfen.'} ] },
      { bg:'rose', items:[
        {ch:'pablo', id:'p', x:240, flip:true, pose:'hold', holds:'ball', mood:'grin'},{ch:'sofia', id:'s', x:85, mood:'angry', pose:'point'},
        {say:'¡Es mi balón!\n¡**Dámelo**!', by:'s', x:110, y:60, tr:'O benim topum! Ver onu bana!'} ] },
      { bg:'sky', items:[
        {p:'table', x:165, y:258, w:120},
        {ch:'camarero', id:'c', x:250, flip:true},{ch:'elena', id:'e', x:80, mood:'talk'},
        {say:'¿Le traigo la cuenta?', by:'c', x:230, y:40, tr:'Hesabı getireyim mi?'},
        {say:'Sí, **tráigamela**,\npor favor.', by:'e', x:95, y:110, tr:'Evet, getirin lütfen.'} ] }
    ],
    q:'prepara + <b class="hl">me</b> + <b class="hl">lo</b> = prepár<b class="hl">amelo</b> · da + me + lo = <b class="hl">dámelo</b> · traiga + me + la = <b class="hl">tráigamela</b>. Önce kime (me), sonra ne (lo/la).'
  },
  forma:[
    {table:{cap:'Olumlu emir + zamirler (tek kelime)', head:['Zamir(ler)','tú','usted'], rows:[
      ['dönüşlü','levánta**te**','levánte**se**'],['doğrudan nesne','cóge**lo**','cója**lo**'],['dolaylı nesne','da**me**','dé**me**'],['dönüşlü + doğrudan','pón**telo**','póngase**lo**'],['dolaylı + doğrudan','tráe**melo**','tráiga**melo**'],['le/les + lo/la → se','dá**selo**','dé**selo**']]}},
    {table:{cap:'Olumsuz emir: zamirler öne', head:['Olumlu','Olumsuz'], rows:[['Dámelo.','No **me lo** des.'],['Cómpraselas.','No **se las** compres.'],['Dígaselo.','No **se lo** diga.'],['Explicádnoslo.','No **nos lo** expliquéis.']]}},
    {formula:['trae','+','me','+','lo','=','tráemelo']}
  ],
  uso:[
    {h:'Olumlu emirde zamirler sona bitişir', p:'Sıra: (dönüşlü / dolaylı) + doğrudan. Vurgu yerinde kalsın diye çoğu zaman aksan yazılır.',
     ex:[['Ponme el abrigo, por favor.','Paltomu giydir bana, lütfen.'],['Trae el abrigo y pónmelo.','Paltoyu getir ve bana giydir.'],['Dime la verdad.','Bana gerçeği söyle.']]},
    {h:'le / les + lo / la → se lo / se la', ex:[['¿Le doy la cena a la niña? — Sí, dásela, por favor.','Kıza yemeğini vereyim mi? — Evet, ver lütfen.'],['¿Les llevo estos pasteles a mis padres? — Sí, llévaselos.','Bu kekleri anneme babama götüreyim mi? — Evet, götür.']]},
    {h:'Olumsuz emirde zamirler öne geçer', ex:[['No me lo digas, ¡no quiero saberlo!','Bana söyleme, bilmek istemiyorum!'],['No se lo cuentes a nadie.','Kimseye anlatma.'],['No te la pongas, está sucia.','Onu giyme, kirli.']]},
    {h:'Aksan nerede?', p:'Zamir eklenince kelime sondan üçüncü (ya da dördüncü) heceden vurgulanır; bu yüzden aksan yazılır: <b>da → dámelo, compra → cómpralo, explica → explícaselo</b>. Tek heceli ve bir zamir alan biçimler aksansızdır: <b>dame, dime, ponlo</b>.'}
  ],
  ej:[
    {t:'write', title:'İsteği TÚ emriyle ve iki zamirle söyle.', es:'Responda con el imperativo (tú) y dos pronombres.', example:'Yo quiero esos libros, por favor… → <b>Dámelos.</b>', items:[
      ['El niño quiere ese cochecito…','Dáselo.'],['Ella quiere la blusa roja…','Dásela.'],['Ellos quieren la merienda…','Dásela.'],['Yo quiero tu teléfono…','Dámelo.'],['Nosotros queremos la maleta marrón…','Dánosla.'],['Nosotras queremos el diccionario…','Dánoslo.']]},
    {t:'write', title:'Aynısını USTED ile yap.', es:'Ahora con USTED.', example:'Yo quiero esos libros… → <b>Démelos.</b>', items:[
      ['El niño quiere ese cochecito…','Déselo.'],['Ella quiere la blusa roja…','Désela.'],['Yo quiero tu teléfono…','Démelo.'],['Nosotros queremos la maleta…','Dénosla.']]},
    {t:'fill', title:'Olumsuz emre çevir.', es:'Escriba en forma negativa.', example:'Dímelo. → <b>No me lo digas.</b>', items:[
      'Cómpramelo. → No [me lo compres].','Dáselas. → No [se las des].','Explícamelo. → No [me lo expliques].','Tráigamela. → No [me la traiga].','Póntelo. → No [te lo pongas].','Cuéntaselo. → No [se lo cuentes].']},
    {t:'choice', title:'Doğru yazımı seç.', es:'Elija la forma correcta.', items:[
      '{Damelo|Dámelo*} ahora mismo.','{Dime*|Díme} qué quieres.','{Cómpraselo*|Cómpralese} a tu hermano.','{Tráemelo*|Tráelome}, por favor.','No {me lo digas*|dígamelo|dímelo}.','{Póntelo*|Pónlote}, hace frío.']}
  ],
  resumen:['Olumlu emir: zamirler sona, tek kelime: <b>dámelo, póntelo, tráigamela</b>.','Sıra: dolaylı/dönüşlü + doğrudan.','le/les + lo/la → <b>se lo / se la</b>: dáselo.','Olumsuz emir: zamirler önde: <b>no me lo des</b>.'],
  mistakes:[['Dálelo.','Dáselo.','le + lo → se lo.'],['No dámelo.','No me lo des.','Olumsuzda zamir önde ve fiil farklı.'],['Damelo.','Dámelo.','Vurgu kayınca aksan.']]
});
