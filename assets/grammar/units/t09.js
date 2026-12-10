VG.unit({
  n:9,
  intro:'Sayılar; saat, tarih, fiyat, adres ve telefon numarası için her gün gerekir. Mantığı Türkçeye çok benzer, ama birkaç tuzağı var: <b class="hl">cien / ciento</b>, <b class="hl">quinientos</b>, dişil yüzler (<b>doscientas</b> personas) ve saatlerde “menos”.',
  observe:{
    alt:'Sayılar, saat ve sıra sayıları',
    panels:[
      { bg:'rose', items:[
        {p:'calendar', x:245, y:120, s:1.4, top:'MARZO', text:'16'},
        {ch:'sofia', id:'s', x:95, mood:'grin', pose:'point'},
        {say:'Mi cumpleaños es\n**el dieciséis** de marzo.', by:'s', x:130, y:44, tr:'Doğum günüm 16 Mart’ta.'} ] },
      { bg:'night', items:[
        {p:'clock', x:272, y:205, h:11, m:45, s:.9},
        {ch:'javi', id:'j', x:70, mood:'talk'},{ch:'ana', id:'a', x:170, mood:'sleepy'},
        {say:'¿Qué hora es?', by:'j', x:75, y:40, tr:'Saat kaç?'},
        {say:'Son **las doce\nmenos cuarto**.', by:'a', x:215, y:150, tr:'On ikiye çeyrek var.'} ] },
      { bg:'sand', items:[
        {p:'stairs', x:240, y:200, s:1.2},{label:'**5.º**', x:268, y:122, fs:18, font:'serif', box:'#fff'},
        {ch:'abuela', id:'g', x:90, mood:'talk'},
        {say:'Vivo en el\n**quinto** piso.', by:'g', x:120, y:48, tr:'Beşinci katta oturuyorum.'} ] }
    ],
    q:'<b class="hl">dieciséis</b> tek kelime; saat söylerken <b class="hl">las</b> (las horas) kullanılır; sıra sayıları (<b class="hl">quinto</b>) sıfat gibi isme uyar.'
  },
  forma:[
    {tables:[
      {cap:'0 – 20', head:['','',''], firstMuted:false, rows:[['0 cero','7 siete','14 catorce'],['1 uno','8 ocho','15 quince'],['2 dos','9 nueve','16 **dieciséis**'],['3 tres','10 diez','17 diecisiete'],['4 cuatro','11 once','18 dieciocho'],['5 cinco','12 doce','19 diecinueve'],['6 seis','13 trece','20 veinte']]},
      {cap:'21 – 100', head:['',''], firstMuted:false, rows:[['21 veintiuno','30 treinta'],['22 **veintidós**','31 treinta **y** uno'],['23 **veintitrés**','40 cuarenta'],['26 **veintiséis**','50 cincuenta, 60 sesenta'],['27 veintisiete','70 setenta, 80 ochenta'],['29 veintinueve','90 noventa, 100 **cien**']]}
    ]},
    {table:{cap:'Yüzler ve binler', head:['Sayı','Yazılış','Not'], rows:[
      ['100','**cien**','tek başına ya da isimden önce: cien euros'],['101','**ciento** uno','100’den sonra bir sayı gelirse ciento'],['200','doscientos / doscientas','yüzler dişil isimle uyar'],
      ['500','**quinientos**','düzensiz'],['700','**setecientos**','düzensiz'],['900','**novecientos**','düzensiz'],['1.000','mil','değişmez: dos mil, diez mil'],['1.000.000','un millón (**de**)','un millón de personas'],['2026','dos mil veintiséis','yıllar sayı gibi okunur']]}},
    {table:{cap:'Sıra sayıları', head:['','',''], firstMuted:false, rows:[['1.º primero (**primer**)','5.º quinto','8.º octavo'],['2.º segundo','6.º sexto','9.º noveno'],['3.º tercero (**tercer**)','7.º séptimo','10.º décimo'],['4.º cuarto','','']], note:'Sıra sayıları sıfat gibi uyar: la segund<b>a</b> calle, los primer<b>os</b> días. <b>primero</b> ve <b>tercero</b>, eril tekil isimden önce -o’yu düşürür: el primer piso, el tercer día.'}}
  ],
  uso:[
    {h:'16–29 tek kelime, 31’den sonra “y” ile', ex:[['dieciocho, veinticinco','on sekiz, yirmi beş'],['treinta y cinco, cuarenta y ocho','otuz beş, kırk sekiz'],['noventa y nueve','doksan dokuz']],
     blocks:[{warn:'Aksanlılar: diecis<b>é</b>is, veintid<b>ó</b>s, veintitr<b>é</b>s, veintis<b>é</b>is. Diğerlerinde aksan yok.'}]},
    {h:'uno → un / una', p:'Bir isimden önce <b>uno</b> eril isimde <b>un</b>, dişil isimde <b>una</b> olur; bileşik sayılarda da aynısı geçerli.',
     ex:[['un libro, una mesa','bir kitap, bir masa'],['veintiún años','yirmi bir yaş'],['treinta y una personas','otuz bir kişi']]},
    {h:'cien mi ciento mu? Yüzlerde cinsiyet', ex:[['Cuesta cien euros.','Yüz avro tutuyor.'],['ciento cincuenta kilómetros','yüz elli kilometre'],['doscientas personas / trescientos coches','iki yüz kişi / üç yüz araba']]},
    {h:'mil ve millón', ex:[['dos mil quinientos','iki bin beş yüz'],['Madrid tiene más de tres millones de habitantes.','Madrid’in üç milyondan fazla nüfusu var.'],['en mil novecientos noventa y ocho (1998)','1998’de']]},
    {h:'Saat: ¿Qué hora es? / ¿A qué hora…?', p:'Saat 1 için <b>es la una</b>, diğerleri için <b>son las…</b>. Yarıma kadar <b>y</b> (geçiyor), yarımdan sonra bir sonraki saat + <b>menos</b> (var).',
     blocks:[{art:{scene:{h:170, panels:[
       {w:200, items:[{p:'clock',x:100,y:72,h:1,m:0,s:1.3},{label:'Es la una.',x:100,y:150,fs:15,font:'serif'}]},
       {w:200, items:[{p:'clock',x:100,y:72,h:3,m:15,s:1.3},{label:'las tres **y cuarto**',x:100,y:150,fs:15,font:'serif'}]},
       {w:200, items:[{p:'clock',x:100,y:72,h:6,m:30,s:1.3},{label:'las seis **y media**',x:100,y:150,fs:15,font:'serif'}]},
       {w:200, items:[{p:'clock',x:100,y:72,h:8,m:40,s:1.3},{label:'las nueve **menos veinte**',x:100,y:150,fs:14,font:'serif'}]}
     ]}}},{ex:[['¿Qué hora es? — Son las diez y diez.','Saat kaç? — Onu on geçiyor.'],['¿A qué hora empieza? — A las ocho de la tarde.','Saat kaçta başlıyor? — Akşam sekizde.'],['Abrimos de nueve a dos.','Dokuzdan ikiye kadar açığız.']]}]},
    {h:'Tarih', p:'Tarihte gün sayısı (el + sayı) kullanılır; ayın birinci günü için hem <b>uno</b> hem <b>primero</b> denir.',
     ex:[['Hoy es (el) doce de octubre.','Bugün 12 Ekim.'],['Nací el veinte de mayo de dos mil uno.','20 Mayıs 2001’de doğdum.'],['El uno / primero de enero es fiesta.','1 Ocak tatil.']]},
    {h:'Sıra sayıları: kat, sıra, yüzyıl adları', ex:[['Vivo en el tercer piso.','Üçüncü katta oturuyorum.'],['Es la primera vez que vengo.','İlk kez geliyorum.'],['Gire en la segunda calle a la derecha.','Sağdan ikinci sokağa dönün.']]}
  ],
  ej:[
    {t:'fill', title:'Sayıları yazıyla yaz.', es:'Escriba los números en letras.', example:'16 → <b>dieciséis</b>', items:[
      '15 → [quince]','22 → [veintidós]','37 → [treinta y siete]','48 → [cuarenta y ocho]','100 → [cien]','105 → [ciento cinco]',
      '500 → [quinientos]','700 → [setecientos]','999 → [novecientos noventa y nueve]','2.024 → [dos mil veinticuatro]']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      'Tengo {veintiuno|veintiún*} años.','En la sala hay {doscientos|doscientas*} personas.','Este abrigo cuesta {cien*|ciento} euros.','Son {ciento*|cien} veinte kilómetros.',
      'Vivo en el {tercero|tercer*} piso.','Es la {primer|primera*} vez que vengo.','Hay {un millón de*|un millón} habitantes.','Mi abuelo nació en {mil novecientos*|un mil novecientos} cuarenta.']},
    {t:'write', title:'Saati yazıyla yaz.', es:'¿Qué hora es?', example:'10:15 → <b>Son las diez y cuarto.</b>', items:[
      ['1:00','Es la una.|Es la una en punto.'],['3:30','Son las tres y media.'],['7:45','Son las ocho menos cuarto.'],['12:10','Son las doce y diez.'],['9:50','Son las diez menos diez.'],['1:20','Es la una y veinte.'],['5:35','Son las seis menos veinticinco.']]},
    {t:'fill', title:'Sıra sayısını doğru biçimde yaz.', es:'Complete con el ordinal.', items:[
      'Enero es el [primer] mes del año. (1.º)','Marzo es el [tercer] mes del año. (3.º)','Vivo en la [quinta] planta. (5.º)','Es el [segundo] día de clase. (2.º)','Llegó en [cuarto] lugar. (4.º)','Es la [décima] vez que te lo digo. (10.º)']},
    {t:'free', title:'Önemli tarihleri yaz: doğum günün, bir tatil, saat kaçta kalktığın.', es:'Escriba fechas y horas importantes.', items:['Mi cumpleaños…','Una fiesta de mi país…','Me levanto…'],
      model:['Mi cumpleaños es el tres de julio.','El veintinueve de octubre es fiesta en Turquía.','Me levanto a las siete menos cuarto.']}
  ],
  resumen:['16–29 tek kelime (dieciséis, veintidós); 31+ “y” ile (treinta y uno).','100 = <b>cien</b>; 101+ = <b>ciento</b> …; quinientos, setecientos, novecientos.','Yüzler dişil isimle uyar: dosci<b>entas</b> personas. <b>un millón de</b>.','Saat: es la una / son las dos y cuarto / son las tres menos diez.','primer / tercer (eril tekil isimden önce).'],
  mistakes:[['Son la una.','Es la una.','Saat 1 tekil.'],['ciento euros','cien euros','Tek başına 100 = cien.'],['cincocientos','quinientos','500 düzensiz.'],['un mil','mil','1000’de un yok.']]
});
