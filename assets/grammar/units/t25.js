VG.unit({
  n:25,
  intro:'<b class="hl">Pretérito imperfecto</b> (hablaba, comía) geçmişteki <b>alışkanlıkları</b> ve <b>betimlemeleri</b> anlatır: “eskiden… yapardım”, “hava soğuktu”, “on yaşındaydım”. Türkçedeki <b>-erdi / -ardı</b> (oynardım) ve <b>-iyordu</b> (yağmur yağıyordu) yapılarına çok yakındır.',
  observe:{
    alt:'Geçmişte alışkanlık ve betimleme',
    panels:[
      { bg:'lav', items:[
        {p:'chair', x:120, y:230},
        {ch:'abuelo', id:'o', x:90, mood:'talk'},{ch:'pablo', id:'p', x:250, flip:true, mood:'surprised'},
        {say:'Cuando **era** niño,\n**vivía** en un pueblo.', by:'o', x:120, y:46, tr:'Çocukken bir köyde yaşardım.'} ] },
      { bg:'#EFE2C8', items:[
        {p:'house', x:250, y:160, s:.7},{p:'tree', x:60, y:170, s:.6},{p:'ball', x:210, y:262},
        {ch:'pablo', id:'p', x:120, mood:'grin', pose:'both', hc:'#3B2A20', shirt:'#8C6A10'},
        {label:'Todos los días **jugaba**\nen la calle.', x:160, y:36, fs:15, font:'serif', box:'#fff'} ], cap:'(recuerdo · anı)' },
      { bg:'sand', items:[
        {p:'nosign', x:245, y:120, what:'tv'},
        {ch:'abuela', id:'g', x:95, mood:'talk'},
        {say:'Antes no **había**\ntelevisión.', by:'g', x:120, y:50, tr:'Eskiden televizyon yoktu.'} ] }
    ],
    q:'<b class="hl">era, vivía, jugaba, había</b>: geçmişteki bir dönemin resmi; “ne zaman başladı, ne zaman bitti” önemli değil.'
  },
  forma:[
    {table:{cap:'Düzenli imperfecto', head:['Şahıs','HABLAR','COMER','VIVIR'], rows:[
      ['yo','habl**aba**','com**ía**','viv**ía**'],['tú','habl**abas**','com**ías**','viv**ías**'],['él / ella / usted','habl**aba**','com**ía**','viv**ía**'],
      ['nosotros/-as','habl**ábamos**','com**íamos**','viv**íamos**'],['vosotros/-as','habl**abais**','com**íais**','viv**íais**'],['ellos / ellas / ustedes','habl**aban**','com**ían**','viv**ían**']],
      note:'<b>yo</b> ve <b>él</b> biçimleri aynıdır (hablaba, comía); gerekirse özne belirtilir. -er ve -ir ekleri aynıdır.'}},
    {table:{cap:'Sadece üç düzensiz fiil', head:['Şahıs','SER','IR','VER'], rows:[['yo','**era**','**iba**','**veía**'],['tú','eras','ibas','veías'],['él / ella / usted','era','iba','veía'],['nosotros/-as','éramos','íbamos','veíamos'],['vosotros/-as','erais','ibais','veíais'],['ellos / ellas / ustedes','eran','iban','veían']],
      note:'Kök değişimli fiiller imperfecto’da düzenlidir: quería, podía, dormía, tenía, hacía. <b>hay</b> → <b>había</b>.'}},
    {art:{timeline:{w:700,h:170,now:.92,title:'IMPERFECTO: GEÇMİŞTE SÜREN DÖNEM',marks:[{at:.08,to:.6,kind:'repeat',text:'jugaba (todos los días)',label:'de niño'},{at:.62,to:.82,kind:'wave',text:'llovía',label:'aquel día'}]}}}
  ],
  uso:[
    {h:'Geçmişteki alışkanlıklar', p:'Tipik ifadeler: <b>antes, de pequeño / de niño, cuando era joven, siempre, todos los días, a menudo, normalmente</b>.',
     ex:[['De pequeño jugaba al fútbol todos los días.','Küçükken her gün futbol oynardım.'],['Antes fumaba mucho; ahora no fumo.','Eskiden çok sigara içerdim; şimdi içmiyorum.'],['Los domingos íbamos a casa de mis abuelos.','Pazarları dedemlere giderdik.']]},
    {h:'Geçmişte kişi, yer ve şeyleri betimlemek', ex:[['Mi abuelo era alto y tenía bigote.','Dedem uzun boyluydu ve bıyıklıydı.'],['La casa era pequeña pero tenía un jardín precioso.','Ev küçüktü ama çok güzel bir bahçesi vardı.'],['Mi primer coche era rojo.','İlk arabam kırmızıydı.']]},
    {h:'Saat, yaş, hava: olayların arka planı', ex:[['Eran las once de la noche.','Saat gece on biriydi.'],['Tenía veinte años cuando conocí a Pedro.','Pedro’yla tanıştığımda yirmi yaşındaydım.'],['Hacía frío y llovía.','Hava soğuktu ve yağmur yağıyordu.']]},
    {h:'Kibar istek', p:'Mağazada, restoranda istekleri yumuşatmak için de kullanılır.',
     ex:[['Quería un kilo de tomates, por favor.','Bir kilo domates istiyordum (rica edeceğim).'],['Venía a preguntar por el piso.','Daire hakkında sormaya gelmiştim.']]},
    {h:'Türkçe karşılıklar', blocks:[{tr:'“Oynar<b>dım</b>” (alışkanlık) → <b>jugaba</b>. “Yağmur yağı<b>yordu</b>” (arka plan) → <b>llovía</b>. “Uzun boylu<b>ydu</b>” (betimleme) → <b>era alto</b>. Ama “dün sinemaya git<b>tim</b>” (bitmiş olay) → indefinido: <b>fui</b>. Bu ikisinin farkı Tema 26’da.'}]}
  ],
  ej:[
    {t:'fill', title:'Imperfecto ile çek.', es:'Complete con el pretérito imperfecto.', example:'De niño (yo) <b>vivía</b> en un pueblo. (vivir)', items:[
      'Antes mi padre [trabajaba] en un banco. (trabajar)','Cuando éramos pequeños, [jugábamos] en la calle. (jugar)','Mi abuela [hacía] unas galletas buenísimas. (hacer)','¿Dónde [vivías] tú antes? (vivir)',
      'Los niños siempre [comían] en el colegio. (comer)','(Nosotros) [tomábamos] café en esa cafetería. (tomar)','En verano mis tíos [alquilaban] una casa en la playa. (alquilar)','¿Vosotros [estudiabais] juntos? (estudiar)',
      'Yo no [sabía] nadar. (saber)','En mi pueblo no [había] cine. (haber)','Mi hermana [tenía] el pelo muy largo. (tener)','Antes la gente [escribía] cartas. (escribir)']},
    {t:'fill', title:'SER, IR ya da VER ile tamamla.', es:'Complete con SER, IR o VER.', items:[
      'Cuando (yo) [era] joven, [iba] a la discoteca todos los sábados.','Mi casa [era] muy grande.','Antes (nosotros) [veíamos] la tele en blanco y negro.','¿(Tú) [ibas] al colegio en autobús?',
      'Mis padres [eran] muy estrictos.','Los domingos (ellos) [iban] a misa.']},
    {t:'write', title:'Örnekteki gibi “antes” ile cümle kur.', es:'Antes y ahora.', example:'Ahora vivo en Madrid. (Sevilla) → <b>Antes vivía en Sevilla.</b>', items:[
      ['Ahora trabajo en casa. (en una oficina)','Antes trabajaba en una oficina.'],['Ahora no fumo. (mucho)','Antes fumaba mucho.'],['Ahora tengo el pelo corto. (largo)','Antes tenía el pelo largo.'],
      ['Ahora vamos en coche. (en bici)','Antes íbamos en bici.'],['Ahora somos vegetarianos. (comer carne)','Antes comíamos carne.'],['Ahora hay muchas tiendas. (pocas)','Antes había pocas tiendas.|Antes había pocas.']]},
    {t:'free', title:'Çocukluğunu anlat: nerede yaşardın, nasıl biriydin, ne yapardın?', es:'Hable de su infancia.', items:['¿Dónde vivías?','¿Cómo eras?','¿Qué hacías los fines de semana?','¿Qué no había entonces?'],
      model:['Vivía en un barrio cerca del mar, en Esmirna.','Era un niño tímido pero muy curioso.','Los fines de semana iba a la playa con mis primos.','No había móviles; jugábamos en la calle hasta la noche.']}
  ],
  resumen:['-ar: <b>-aba, -abas, -aba, -ábamos, -abais, -aban</b>.','-er/-ir: <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>.','Düzensiz yalnızca: <b>ser (era), ir (iba), ver (veía)</b>.','Kullanım: alışkanlık, betimleme, saat/yaş/hava, kibar istek.'],
  mistakes:[['yo comaba','yo comía','-er fiillerinde -ía.'],['Antes yo fui al cine cada semana.','Antes iba al cine cada semana.','Alışkanlık → imperfecto.'],['habían muchas personas','había muchas personas','hay → había, tekil kalır.']]
});
