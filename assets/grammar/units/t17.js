VG.unit({
  n:17,
  intro:'<b class="hl">Pretérito indefinido</b> (hablé, comí), geçmişte <b>bitmiş ve zamanı belli</b> eylemleri anlatır: dün, geçen hafta, 2015’te. Hikâye anlatırken olayları sırayla dizmek için de bu zaman kullanılır. Türkçedeki “-dı/-di” geçmişine en çok benzeyen zamandır.',
  observe:{
    alt:'Pretérito indefinido: geçmişte bitmiş eylemler',
    panels:[
      { bg:'sand', items:[
        {p:'calendar', x:255, y:76, top:'AYER', text:'★'},{p:'plate', x:220, y:226},
        {ch:'ana', id:'a', x:90, mood:'talk'},
        {say:'Ayer **cené**\ncon mis padres.', by:'a', x:120, y:46, tr:'Dün annemle babamla akşam yemeği yedim.'} ] },
      { bg:'mint', items:[
        {p:'ball', x:250, y:226, s:1.3},
        {ch:'luis', id:'l', x:110, mood:'grin', pose:'both'},
        {say:'El sábado **jugué**\nal fútbol y **ganamos**.', by:'l', x:150, y:46, tr:'Cumartesi futbol oynadım ve kazandık.'} ] },
      { bg:'lav', items:[
        {p:'calendar', x:255, y:76, top:'1952', text:'✿'},
        {ch:'abuela', id:'g', x:110, mood:'talk'},
        {say:'**Nací** en Sevilla\nen 1952.', by:'g', x:130, y:50, tr:'1952’de Sevilla’da doğdum.'} ] }
    ],
    q:'Her cümlede bitmiş bir zaman var: <b class="hl">ayer</b>, <b class="hl">el sábado</b>, <b class="hl">en 1952</b>. Fiil sonları: cen<b class="hl">é</b>, jugu<b class="hl">é</b>, gan<b class="hl">amos</b>, nac<b class="hl">í</b>.'
  },
  forma:[
    {table:{cap:'Düzenli fiiller — pretérito indefinido', head:['Şahıs','HABLAR','COMER','VIVIR'], rows:[
      ['yo','habl**é**','com**í**','viv**í**'],['tú','habl**aste**','com**iste**','viv**iste**'],['él / ella / usted','habl**ó**','com**ió**','viv**ió**'],
      ['nosotros/-as','habl**amos**','com**imos**','viv**imos**'],['vosotros/-as','habl**asteis**','com**isteis**','viv**isteis**'],['ellos / ellas / ustedes','habl**aron**','com**ieron**','viv**ieron**']],
      note:'-er ve -ir fiillerinin ekleri tamamen aynıdır. <b>hablamos / vivimos</b> biçimi presente ile aynıdır; anlamı zaman ifadesinden anlarız.'}},
    {warn:'Aksan anlamı değiştirir: <b>hablo</b> (konuşurum, presente) ≠ <b>habló</b> (konuştu). Yazarken -é ve -ó aksanlarını unutma.'},
    {table:{cap:'Yazım değişiklikleri (yo)', head:['Bitiş','Neden','Örnek'], rows:[['-car → **-qué**','sesi korumak için','buscar → bus**qué**, tocar → to**qué**'],['-gar → **-gué**','sesi korumak için','llegar → lle**gué**, pagar → pa**gué**, jugar → ju**gué**'],['-zar → **-cé**','z + e → ce','empezar → empe**cé**, cruzar → cru**cé**'],['ünlü + -er/-ir','3. şahısta **y**','leer → le**yó**, le**yeron**; oír → o**yó**; caer → ca**yó**']]}},
    {art:{timeline:{w:700,h:180,now:.9,title:'INDEFINIDO: BİTMİŞ, ZAMANI BELLİ OLAYLAR',marks:[{at:.12,text:'nací',label:'1952'},{at:.45,text:'me casé',label:'1975',lift:10},{at:.7,text:'jugué',label:'el sábado'},{at:.8,text:'cené',label:'ayer',lift:18}]}}}
  ],
  uso:[
    {h:'Geçmişte belli bir zamanda bitmiş eylem', p:'Tipik zaman ifadeleri: <b>ayer, anteayer, anoche, el lunes (pasado), la semana pasada, el mes pasado, el año pasado, en 2010, hace dos años</b>.',
     ex:[['Anoche vi una película muy buena.','Dün gece çok güzel bir film izledim.'],['El año pasado viajamos a Perú.','Geçen yıl Peru’ya gittik.'],['Terminé la carrera hace tres años.','Üç yıl önce üniversiteyi bitirdim.']]},
    {h:'Hikâyede olayların sırası', ex:[['Llegué a casa, me duché y cené.','Eve geldim, duş aldım ve akşam yemeği yedim.'],['Abrió la puerta, miró a su alrededor y salió.','Kapıyı açtı, etrafına baktı ve çıktı.']]},
    {h:'Süresi belli, bitmiş dönem', ex:[['Viví en Roma cinco años.','Roma’da beş yıl yaşadım.'],['Estudié inglés de 2010 a 2014.','2010’dan 2014’e kadar İngilizce çalıştım.']]},
    {h:'“hace” + süre = “… önce”', ex:[['Me casé hace diez años.','On yıl önce evlendim.'],['¿Cuándo llegaste? — Hace una hora.','Ne zaman geldin? — Bir saat önce.']],
     blocks:[{tr:'Türkçede “önce” süreden sonra gelir (“iki yıl önce”); İspanyolcada <b>hace</b> öne gelir: <b>hace dos años</b>.'}]}
  ],
  ej:[
    {t:'fill', title:'Pretérito indefinido ile çek.', es:'Complete con el pretérito indefinido.', example:'Ayer (yo) <b>hablé</b> con Ana. (hablar)', items:[
      'Anoche (nosotros) [cenamos] en un restaurante. (cenar)','¿(Tú) [compraste] el pan? (comprar)','Mi padre [trabajó] cuarenta años en la fábrica. (trabajar)','Ellos [vivieron] en Chile. (vivir)',
      'El lunes (yo) [comí] con mis compañeros. (comer)','¿A qué hora [salisteis] de la fiesta? (salir)','Mi hermana [escribió] un libro. (escribir)','Ayer (ellos) no [abrieron] la tienda. (abrir)',
      'Usted [nació] en Toledo, ¿verdad? (nacer)','Nosotros [bebimos] demasiado. (beber)','La película [terminó] muy tarde. (terminar)','¿Vosotras [visitasteis] el museo? (visitar)']},
    {t:'fill', title:'“yo” biçimini yaz (yazım değişikliğine dikkat).', es:'Escriba la forma de YO.', example:'buscar → <b>busqué</b>', items:[
      'llegar → [llegué]','pagar → [pagué]','empezar → [empecé]','tocar → [toqué]','jugar → [jugué]','cruzar → [crucé]']},
    {t:'fill', title:'Kutudaki fiillerle tamamla.', es:'Complete con un verbo del recuadro.', box:['conocer','llover','ganar','leer','llamar','cambiar','olvidar','perder'], items:[
      'El verano pasado [llovió] mucho.','Nuestro equipo [ganó] el partido.','Ayer (yo) [leí] tu artículo. ¡Me encantó!','Te [llamé] tres veces, ¿por qué no contestaste?',
      'Mis padres se [conocieron] en una boda.','(Yo) [perdí] el autobús y llegué tarde.','Mi hermano [cambió] de trabajo el año pasado.','¡Ay! (Yo) [olvidé] las llaves en el coche.']},
    {t:'order', title:'Kelimeleri sıraya koy.', es:'Ordene las frases.', items:[
      'Ayer llegué tarde a casa. || Llegué tarde a casa ayer.','Mis padres se casaron en 1980. || En 1980 se casaron mis padres.','¿Dónde naciste tú? || ¿Tú dónde naciste?','Terminé la universidad hace dos años. || Hace dos años terminé la universidad.']},
    {t:'free', title:'Geçen hafta sonu ne yaptın? Olayları sırayla anlat.', es:'¿Qué hizo el fin de semana pasado?', items:['El sábado por la mañana…','Por la tarde…','El domingo…'],
      model:['El sábado por la mañana me levanté tarde y desayuné en una cafetería.','Por la tarde visité a mi abuela y luego caminé por la playa.','El domingo cociné para mis amigos y por la noche vimos una película.']}
  ],
  resumen:['-ar: <b>é, aste, ó, amos, asteis, aron</b>.','-er/-ir: <b>í, iste, ió, imos, isteis, ieron</b>.','yo: busqué, llegué, empecé · 3. şahıs: leyó, oyeron.','Zaman ifadeleri: ayer, anoche, el año pasado, en 2010, hace + süre.'],
  mistakes:[['Ayer hablo con él.','Ayer hablé con él.','Geçmiş için aksanlı ek.'],['llegé','llegué','g + e için gu.'],['hace dos años atrás','hace dos años','“atrás” fazladan.']]
});
