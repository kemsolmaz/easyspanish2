VG.unit({
  n:11,
  intro:'“Pizzayı severim” cümlesinde Türkçede özne “ben”dir. İspanyolcada ise <b class="hl">Me gusta la pizza</b> derken mantık şudur: “Pizza <b>bana</b> hoş gelir.” Yani özne sevilen şeydir ve fiil ona uyar. Aynı yapı <b>parecer, doler, quedar, pasar, encantar</b> için de geçerlidir.',
  observe:{
    alt:'Gustar tipi fiiller',
    pw:250,
    panels:[
      { bg:'rose', items:[{p:'pizza', x:190, y:200, s:1.1},{ch:'pablo', id:'p', x:80, mood:'grin'},{say:'**Me gusta**\nla pizza.', by:'p', x:110, y:56, tr:'Pizzayı severim.'}] },
      { bg:'sky', items:[{p:'dog', x:190, y:230, s:.9},{p:'cat', x:205, y:180, s:.8},{ch:'sofia', id:'s', x:75, mood:'smile', pose:'point'},{say:'**Me gustan**\nlos animales.', by:'s', x:120, y:56, tr:'Hayvanları severim.'}] },
      { bg:'lav', items:[{ch:'abuelo', id:'o', x:125, pose:'head', mood:'sick'},{p:'pain', x:160, y:100, front:true},{say:'**Me duele**\nla cabeza.', by:'o', x:125, y:50, tr:'Başım ağrıyor.'}] },
      { bg:'sand', items:[{ch:'marta', id:'m', x:70, mood:'smile'},{ch:'ana', id:'a', x:185, flip:true, mood:'talk'},{say:'Esa camisa\n**te queda** muy bien.', by:'a', x:150, y:50, tr:'O gömlek sana çok yakışıyor.'}] }
    ],
    q:'<b class="hl">gusta</b> la pizza (tekil) ama <b class="hl">gustan</b> los animales (çoğul): fiil sevilen şeye uyuyor, kişiye değil.'
  },
  forma:[
    {table:{cap:'GUSTAR yapısı', head:['(vurgu)','Zamir','Fiil','Sevilen şey (özne)'], rows:[
      ['(a mí)','**me**','gust**a**','el chocolate / nadar'],['(a ti)','**te**','gust**a**','la música'],['(a él / ella / usted)','**le**','gust**a**','viajar'],
      ['(a nosotros/-as)','**nos**','gust**an**','los deportes'],['(a vosotros/-as)','**os**','gust**an**','las películas de miedo'],['(a ellos / ellas / ustedes)','**les**','gust**an**','los gatos']],
      note:'Tekil isim ya da mastar → <b>gusta</b>. Çoğul isim → <b>gustan</b>. Zamir kişiyi gösterir; fiil ise şeye uyar.'}},
    {formula:['A Juan','+','le','+','gusta','+','el fútbol']}
  ],
  uso:[
    {h:'Özne sevilen şeydir', ex:[['Me gusta mucho tu casa.','Evini çok beğendim.'],['¿Te gustan las películas de terror?','Korku filmlerini sever misin?'],['Nos gusta salir por la noche.','Geceleri dışarı çıkmayı severiz.'],['Me gusta bailar y cantar.','Dans etmeyi ve şarkı söylemeyi severim. (mastarlar → gusta)']]},
    {h:'“a + kişi” ile vurgu veya açıklama', p:'Zamir (me, te, le…) <b>her zaman</b> kullanılır; <b>a mí, a ti, a Juan…</b> ise vurgu ya da açıklık için eklenir. Özellikle <b>le / les</b> kimi kastettiğini netleştirmek için.',
     ex:[['A mis padres no les gustan mis amigos.','Annemle babam arkadaşlarımı sevmiyor.'],['A ella no le gustan los niños, pero a mí sí.','O çocukları sevmez, ama ben severim.'],['¿A usted le gusta el flamenco?','Flamenko sever misiniz?']]},
    {h:'PARECER: fikir bildirmek', ex:[['¿Qué te parece mi nuevo corte de pelo?','Yeni saç kesimim hakkında ne düşünüyorsun?'],['Me parece muy bonito.','Bence çok güzel.'],['Estos zapatos me parecen carísimos.','Bu ayakkabılar bana çok pahalı geliyor.']]},
    {h:'DOLER: ağrımak', p:'Vücut parçası öznedir ve <b>artikelle</b> kullanılır (mi değil). doler = o→ue: duele / duelen.',
     ex:[['Me duele la cabeza.','Başım ağrıyor.'],['A Luis le duelen los pies.','Luis’in ayakları ağrıyor.'],['¿Te duele algo?','Bir yerin ağrıyor mu?']]},
    {h:'QUEDAR (bien / mal): giysinin yakışması', ex:[['Los pantalones negros te quedan muy bien.','Siyah pantolon sana çok yakışıyor.'],['Esta chaqueta me queda grande.','Bu ceket bana büyük geliyor.']]},
    {h:'PASAR: “neyin var?”', ex:[['¿Qué te pasa? — Nada, estoy cansada.','Neyin var? — Bir şey yok, yorgunum.'],['Luis está triste; le pasa algo.','Luis üzgün; bir derdi var.']]},
    {h:'Aynı yapıda başka fiiller', blocks:[{table:{head:['Fiil','Anlam','Örnek'], rows:[['encantar','bayılmak','Me encanta el mar.'],['interesar','ilgisini çekmek','¿Te interesa la política?'],['molestar','rahatsız etmek','Me molesta el ruido.'],['importar','önemsemek','No me importa.'],['apetecer','canı istemek','¿Te apetece un café?']]}},
      {tr:'Türkçedeki “<b>bana</b> öyle geliyor”, “<b>bana</b> yakıştı”, “canım istiyor” yapıları bu fiillere çok benzer; ama “sevmek” ve “ağrımak” için Türkçede özne kişidir, bu yüzden en çok burada hata yapılır.'}]}
  ],
  ej:[
    {t:'choice', title:'GUSTA mı GUSTAN mı?', es:'¿GUSTA o GUSTAN?', items:[
      'Me {gusta*|gustan} el fútbol.','¿Te {gusta|gustan*} los gatos?','A mi madre le {gusta*|gustan} cocinar.','No nos {gusta|gustan*} las películas de terror.',
      'A los niños les {gusta*|gustan} el chocolate.','¿Os {gusta*|gustan} jugar al ajedrez?','A mí me {gusta|gustan*} mucho los deportes de invierno.','¿A usted le {gusta*|gustan} España?',
      'Me {gusta*|gustan} leer y escuchar música.','A Luis no le {gusta|gustan*} nada las verduras.']},
    {t:'fill', title:'Zamir + GUSTA/GUSTAN yaz.', es:'Complete con el pronombre y GUSTA / GUSTAN.', example:'A mí no <b>me gustan</b> nada las motos.', items:[
      'A mi marido [le gusta] mucho el fútbol.','A Maribel no [le gusta] bañarse en el mar.','¿A usted [le gusta] ir a trabajar en metro?','A ellos no [les gustan] nada los libros.',
      'A mis hijos [les gusta] muchísimo el chocolate.','A nosotros [nos gusta] la comida china.','¿A ti [te gusta] cocinar?','¿A vosotros [os gustan] los animales?']},
    {t:'fill', title:'DOLER fiilini zamiriyle yaz.', es:'Complete con el pronombre y DOLER.', example:'Luis se ha caído y <b>le duele</b> una rodilla.', items:[
      'Ayer anduve mucho y hoy [me duelen] los pies.','¿A ti [te duele] algo?','Los niños han comido muchos caramelos y [les duele] el estómago.','A Juan [le duele] el cuello por el accidente.',
      'A nosotros [nos duelen] las piernas.','¿A usted no [le duelen] los ojos de mirar la pantalla?']},
    {t:'fill', title:'PARECER, QUEDAR ya da PASAR ile tamamla.', es:'Complete con PARECER, QUEDAR o PASAR.', items:[
      'Lola, ¿qué [te parece] el traje nuevo? (a ti)','Oye, ¿qué [te pasa]? Estás muy serio. (a ti)','Esta falda me [queda] fatal, es muy pequeña.','Estos cuadros modernos me [parecen] horribles.',
      'Esos pantalones te [quedan] muy bien.','A mis padres les [parece] bien la idea.']},
    {t:'order', title:'Kelimeleri sıraya koy.', es:'Ordene las frases.', items:[
      'A los niños no les gusta el pescado.','¿Te gustan los gatos?','No me gustan las películas de terror.','A mi hermano le duele la cabeza.','¿Qué te parece esta canción?']},
    {t:'free', title:'Neleri seversin, neleri sevmezsin, neye bayılırsın?', es:'Hable de sus gustos.', items:['Me gusta…','No me gusta…','Me encanta…','Me molesta…'],
      model:['Me gusta mucho viajar y conocer gente.','No me gustan las ciudades con mucho tráfico.','Me encanta el café turco.','Me molesta la gente que habla alto en el cine.']}
  ],
  resumen:['Yapı: (a + kişi) + <b>me/te/le/nos/os/les</b> + <b>gusta/gustan</b> + şey.','Tekil isim/mastar → gusta · çoğul isim → gustan.','doler, parecer, quedar, pasar, encantar, interesar, molestar aynı yapıda.','Vücut parçası artikelle: <b>me duele la cabeza</b>.'],
  mistakes:[['Yo gusto la pizza.','Me gusta la pizza.','Özne pizza; kişi zamirle gösterilir.'],['Me gusta los perros.','Me gustan los perros.','Çoğul şey → gustan.'],['A Juan gusta el cine.','A Juan le gusta el cine.','le zamiri zorunlu.'],['Me duele mi cabeza.','Me duele la cabeza.','Vücut parçasında artikel.']]
});
