VG.unit({
  n:13,
  intro:'<b class="hl">Pretérito perfecto</b> (he comido, has visto), içinde bulunduğumuz zaman dilimine bağlı geçmişi anlatır: “bugün”, “bu hafta”, “şimdiye kadar”. Türkçede “yedim / yemişim / hiç gittin mi?” cümlelerinin çoğu bu zamana denk gelir.',
  observe:{
    alt:'Pretérito perfecto: bugün ve hayat deneyimi',
    panels:[
      { bg:'sand', items:[
        {p:'plate', x:160, y:222},
        {ch:'luis', id:'l', x:70, mood:'talk'},{ch:'ana', id:'a', x:255, flip:true},
        {say:'¿**Has comido** ya?', by:'l', x:90, y:40, tr:'Yemek yedin mi?'},
        {say:'Sí, **he comido**\ncon Marta.', by:'a', x:235, y:100, tr:'Evet, Marta’yla yedim.'} ] },
      { bg:'rose', items:[
        {ch:'pablo', id:'p', x:130, mood:'surprised', pose:'shrug'},{p:'keys', x:250, y:236, r:-20},
        {say:'¡**He perdido**\nlas llaves!', by:'p', x:150, y:56, tr:'Anahtarları kaybettim!'} ] },
      { bg:'sky', items:[
        {p:'globe', x:255, y:80},{p:'plane', x:210, y:40, s:.5},
        {ch:'abuelo', id:'o', x:110, mood:'talk'},
        {say:'Nunca **he estado**\nen Japón.', by:'o', x:120, y:56, tr:'Japonya’da hiç bulunmadım.'} ] }
    ],
    q:'<b class="hl">he</b> + <b class="hl">comido</b>: haber fiilinin şimdiki zamanı + ortaç (participio). Zaman “ya” (artık, -di mi), “nunca” (hiç) gibi kelimelerle birlikte geliyor.'
  },
  forma:[
    {formula:['he / has / ha / hemos / habéis / han','+','-ado / -ido']},
    {table:{cap:'Pretérito perfecto', head:['Şahıs','HABER','HABLAR','COMER','VIVIR'], rows:[
      ['yo','**he**','hablado','comido','vivido'],['tú','**has**','hablado','comido','vivido'],['él / ella / usted','**ha**','hablado','comido','vivido'],
      ['nosotros/-as','**hemos**','hablado','comido','vivido'],['vosotros/-as','**habéis**','hablado','comido','vivido'],['ellos / ellas / ustedes','**han**','hablado','comido','vivido']],
      note:'Ortaç: -ar → <b>-ado</b>, -er / -ir → <b>-ido</b>. Ortaç bu zamanda <b>hiç değişmez</b> (cinsiyet/sayı almaz).'}},
    {table:{cap:'Düzensiz ortaçlar', head:['Mastar','Participio','Mastar','Participio'], rows:[
      ['abrir','**abierto**','poner','**puesto**'],['decir','**dicho**','romper','**roto**'],['escribir','**escrito**','ver','**visto**'],['hacer','**hecho**','volver','**vuelto**'],['morir','**muerto**','descubrir','**descubierto**'],['resolver','**resuelto**','leer / oír / traer','leído, oído, traído (aksanlı)']]}},
    {art:{timeline:{w:700,h:190,now:.82,title:'PERFECTO: ŞİMDİYİ İÇİNE ALAN ZAMAN DİLİMİ',marks:[{at:.55,to:.97,kind:'box',label:'HOY · ESTA SEMANA · ESTE AÑO',c:'#2F7D6E'},{at:.64,text:'he comido',c:'#2F7D6E'}]}}}
  ],
  uso:[
    {h:'Şimdiyi içine alan zaman dilimi', p:'Zaman ifadesi <b>hoy, esta mañana, esta semana, este mes, este año, últimamente</b> gibi henüz bitmemiş bir dilimi gösteriyorsa perfecto kullanılır.',
     ex:[['Hoy he trabajado mucho.','Bugün çok çalıştım.'],['Esta semana hemos ido dos veces al cine.','Bu hafta iki kez sinemaya gittik.'],['Este año he leído veinte libros.','Bu yıl yirmi kitap okudum.']]},
    {h:'Hayat deneyimi: alguna vez, nunca, ya, todavía no', ex:[['¿Has estado alguna vez en México?','Hiç Meksika’da bulundun mu?'],['Nunca he comido pulpo.','Hiç ahtapot yemedim.'],['¿Ya has terminado? — No, todavía no he terminado.','Bitirdin mi? — Hayır, henüz bitirmedim.']]},
    {h:'Zaman belirtilmeyen yeni haberler', p:'Zaman söylenmeden verilen ve şu anla ilgili haberlerde (İspanya’da) perfecto kullanılır.',
     ex:[['Victoria ha cambiado de trabajo.','Victoria iş değiştirdi.'],['¿Has visto mis fotos?','Fotoğraflarımı gördün mü?'],['¡Ha llegado el verano!','Yaz geldi!']]},
    {h:'Haber + ortaç ayrılmaz', p:'Olumsuzluk (no), dönüşlü ve nesne zamirleri <b>haber’in önüne</b> gelir; ikisinin arasına hiçbir şey girmez.',
     ex:[['No he dormido bien.','İyi uyuyamadım.'],['Me he levantado tarde.','Geç kalktım.'],['¿Lo has visto?','Onu gördün mü?']],
     blocks:[{mistakes:[['He no comido.','No he comido.'],['He me levantado.','Me he levantado.']]}]},
    {h:'Latin Amerika notu', p:'Latin Amerika’nın çoğunda ve Kanarya Adaları’nda bu durumların çoğunda <b>pretérito indefinido</b> tercih edilir: <i>¿Ya comiste?</i> Bu kursta İspanya kullanımını izliyoruz; karşılaştırma için Tema 19’a bak.'}
  ],
  ej:[
    {t:'fill', title:'Participio’yu yaz.', es:'Escriba el participio.', example:'hablar → <b>hablado</b>', items:[
      'comer → [comido]','vivir → [vivido]','trabajar → [trabajado]','hacer → [hecho]','decir → [dicho]','escribir → [escrito]',
      'ver → [visto]','poner → [puesto]','volver → [vuelto]','abrir → [abierto]','romper → [roto]','leer → [leído]']},
    {t:'fill', title:'Pretérito perfecto ile tamamla.', es:'Complete con el pretérito perfecto.', example:'Hoy <b>he comido</b> en casa. (comer)', items:[
      'Esta mañana (yo) [he ido] al médico. (ir)','¿(Tú) [has visto] la última película de Almodóvar? (ver)','Mis padres nunca [han estado] en Asia. (estar)','Este año (nosotros) [hemos viajado] mucho. (viajar)',
      '¿Quién [ha abierto] la ventana? (abrir)','Mi hermano [ha roto] el jarrón. (romper)','¿Vosotros [habéis hecho] los deberes? (hacer)','Hoy no (yo) [he desayunado]. (desayunar)',
      'Ana me [ha escrito] un mensaje. (escribir)','¿Qué te [ha dicho] el profesor? (decir)']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Esta semana {he trabajado*|he trabajada} mucho.','Mi madre {ha volvido|ha vuelto*} de Italia.','{No he visto*|He no visto} a Carlos hoy.','Las niñas {han salido*|han salidas} al jardín.',
      '¿{Te has duchado*|Has te duchado} ya?','Nosotros {hemos ponido|hemos puesto*} la mesa.']},
    {t:'order', title:'Kelimeleri sıraya koy.', es:'Ordene las frases.', items:[
      'Todavía no he terminado el libro. || No he terminado el libro todavía.','¿Has estado alguna vez en Cuba?','Nunca hemos visto la nieve. || No hemos visto nunca la nieve.','Ya he hecho la cena.','Me he levantado muy tarde.']},
    {t:'free', title:'Bugün yaptığın beş şeyi ve henüz yapmadığın üç şeyi yaz.', es:'¿Qué ha hecho hoy? ¿Qué no ha hecho todavía?', items:['Ya he…','Ya he…','Todavía no he…'],
      model:['Hoy me he levantado a las siete y he desayunado con mi hija.','Ya he ido al gimnasio y he contestado los correos.','Todavía no he llamado a mi madre ni he hecho la compra.']}
  ],
  resumen:['he / has / ha / hemos / habéis / han + <b>-ado / -ido</b>.','Düzensiz: hecho, dicho, visto, puesto, escrito, abierto, vuelto, roto, muerto.','Kullanım: hoy, esta semana, este año · alguna vez, nunca, ya, todavía no · yeni haberler.','no ve zamirler haber’den önce; haber + ortaç ayrılmaz.'],
  mistakes:[['He hacido','He hecho','hacer → hecho.'],['Las chicas han llegadas.','Las chicas han llegado.','Ortaç değişmez.'],['Ayer he ido al cine.','Ayer fui al cine.','“ayer” bitmiş bir zaman → indefinido (Tema 19).']]
});
