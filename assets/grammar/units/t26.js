VG.unit({
  n:26,
  intro:'Hikâye anlatmak bir film çekmeye benzer. <b class="hl">Imperfecto</b> sahneyi kurar: hava, mekân, kimin ne hâlde olduğu. <b class="hl">Indefinido</b> ise o sahnede <b>olan olayları</b> anlatır: bir şey oldu, biri geldi, telefon çaldı.',
  observe:{
    alt:'Imperfecto sahne, indefinido olay',
    panels:[
      { w:330, bg:'night', items:[
        {p:'rain', x:272, y:150, s:.7},
        {ch:'ana', id:'a', x:125, pose:'hold', holds:'book', mood:'sleepy'},
        {label:'**Llovía** y **hacía** frío.\nAna **leía** en el sofá…', x:165, y:40, fs:15, font:'serif', box:'#fff'} ], cap:'SAHNE → imperfecto' },
      { w:330, bg:'sky', items:[
        {ch:'ana', id:'a', x:125, pose:'phone', mood:'surprised'},
        {label:'¡RIIING!', x:258, y:150, fs:18, font:'mono', c:'#D9633B'},
        {label:'…cuando **sonó**\nel teléfono.', x:165, y:40, fs:15, font:'serif', box:'#fff'} ], cap:'OLAY → indefinido' }
    ],
    q:'Sahne: <b class="hl">llovía, hacía, leía</b> (ne zaman başladığı belli değil). Olay: <b class="hl">sonó</b> (bir anda oldu ve bitti).'
  },
  forma:[
    {art:{timeline:{w:700,h:190,now:.95,title:'SAHNE + OLAY',marks:[{at:.12,to:.82,kind:'wave',text:'llovía · Ana leía',label:'arka plan (imperfecto)'},{at:.6,text:'sonó',label:'olay (indefinido)',c:'#D9633B',lift:30}]}}},
    {cards:[
      {title:'IMPERFECTO', sub:'sahne · arka plan · alışkanlık', c:'teal', items:['Betimleme: Era un día gris.','Süren durum: Estaba cansado.','Saat, yaş: Eran las diez. Tenía 8 años.','Alışkanlık: Siempre llegaba tarde.','İşaretler: siempre, todos los días, antes, mientras']},
      {title:'INDEFINIDO', sub:'olay · bitmiş eylem', c:'coral', items:['Tek olay: Sonó el teléfono.','Olay dizisi: Entró, se sentó y habló.','Süresi belli, bitmiş: Viví 3 años en Roma.','İşaretler: ayer, de repente, una vez, el lunes, en 2010']}
    ]}
  ],
  uso:[
    {h:'Betimleme + olay', ex:[['Cuando llegué a casa, mis hijos dormían.','Eve vardığımda çocuklarım uyuyordu.'],['Hacía sol, así que fuimos a la playa.','Hava güneşliydi, o yüzden plaja gittik.'],['Era tarde y no había nadie en la calle. De repente, oí un ruido.','Geç olmuştu ve sokakta kimse yoktu. Birden bir ses duydum.']]},
    {h:'Alışkanlık mı, tek seferlik olay mı?', ex:[['Mi abuelo fumaba en pipa. (alışkanlık)','Dedem pipo içerdi.'],['Un día mi abuelo fumó un puro. (tek olay)','Bir gün dedem puro içti.'],['Siempre que recibía tus cartas, me ponía muy contento.','Mektuplarını her aldığımda çok sevinirdim.'],['El lunes, cuando recibí tu carta, me puse muy contento.','Pazartesi mektubunu aldığımda çok sevindim.']]},
    {h:'Süre belirtilen bitmiş dönem: indefinido', p:'Bir dönemin sınırları (ne kadar sürdüğü) söyleniyorsa ve bitmişse indefinido kullanılır; dönemin içindeki betimleme imperfecto ile yapılır.',
     ex:[['Los árabes vivieron en España casi 800 años.','Araplar İspanya’da yaklaşık 800 yıl yaşadı.'],['Viví en Canadá tres años. Cuando vivía allí, trabajaba en una fábrica.','Kanada’da üç yıl yaşadım. Oradayken bir fabrikada çalışıyordum.']]},
    {h:'Aynı fiil, iki farklı bakış', ex:[['Tenía un perro. (sahip olma durumu)','Bir köpeğim vardı.'],['Tuve un accidente. (olay)','Kaza geçirdim.'],['Conocía a Ana. (tanıyordum)','Ana’yı tanıyordum.'],['Conocí a Ana en 2015. (tanıştım)','Ana’yla 2015’te tanıştım.']]}
  ],
  ej:[
    {t:'choice', title:'Doğru zamanı seç.', es:'Elija el tiempo correcto.', items:[
      'Ayer no {salíamos|salimos*} de casa.','Federico {trabajó*|trabajaba} quince años en Suiza.','Mi abuelo {fumaba*|fumó} en pipa toda su vida.','Antes los periódicos {fueron|eran*} más baratos.',
      'Cuando yo {vivía*|viví} en Canadá, no {hubo|había*} mucho paro.','Alejandro y yo {jugamos*|jugábamos} tres partidas de ajedrez el domingo pasado.','En 2010 {estuve*|estaba} tres veces en París.','Mi abuela {cantaba*|cantó} ópera de joven.',
      'Después de cenar siempre {veíamos*|vimos} la televisión.','Una vez, mi tío {cantó*|cantaba} en la boda de mi prima.','Ayer los vecinos {tuvieron*|tenían} la música puesta hasta las tres.','Antes mi padre me {llevaba*|llevó} en moto al colegio.',
      '{Eran*|Fueron} las tres de la mañana cuando {sonaba|sonó*} el timbre.','De repente {empezaba|empezó*} a llover.']},
    {t:'fill', title:'Imperfecto ya da indefinido ile tamamla.', es:'Complete con imperfecto o indefinido.', example:'El verano pasado <b>llovió</b> mucho. (llover)', items:[
      'Cuando yo [tenía] quince años, [tuve] un accidente de moto. (tener, tener)','Luisa [se fue] de casa porque su padre [era] muy autoritario. (irse, ser)','El domingo [conocí] a una chica que [era] de Colombia. (conocer, ser)','Como no [había] entradas, no [entramos] al concierto. (haber, entrar)']},
    {t:'fill', title:'Hikâyeyi tamamla.', es:'Complete la historia.', items:[
      '[Era] una noche de invierno. (ser)','[Hacía] mucho frío y [nevaba]. (hacer, nevar)','Yo [estaba] solo en casa y [leía] un libro. (estar, leer)','De repente, alguien [llamó] a la puerta. (llamar)','[Abrí] la puerta y [vi] a mi hermano con una tarta. (abrir, ver)','¡Era mi cumpleaños y yo no me [acordaba]! (acordarse)']},
    {t:'free', title:'Başından geçen ilginç bir olayı anlat: önce sahneyi kur, sonra olayları sırala.', es:'Cuente una anécdota.', items:['La escena (¿dónde estabas?, ¿qué tiempo hacía?)','Lo que pasó','El final'],
      model:['Era agosto y estábamos de vacaciones en un pueblo; hacía muchísimo calor.','Una noche se fue la luz en todo el pueblo y salimos a la plaza.','Los vecinos sacaron sillas, alguien tocó la guitarra y fue la mejor noche del verano.']}
  ],
  resumen:['Imperfecto = sahne, arka plan, betimleme, alışkanlık.','Indefinido = olay, olay dizisi, sınırları belli bitmiş dönem.','Kalıp: [imperfecto] … cuando [indefinido].','tenía (durum) / tuve (olay) · conocía (tanırdım) / conocí (tanıştım).'],
  mistakes:[['Cuando llegué, mis hijos durmieron.','Cuando llegué, mis hijos dormían.','Arka plan → imperfecto.'],['Ayer hacía los deberes y después salía.','Ayer hice los deberes y después salí.','Olay dizisi → indefinido.']]
});
