VG.unit({
  n:35,
  intro:'Belgisiz sözcükler belirsiz kişi, şey ve miktarları anlatır: <b class="hl">algo / nada</b> (bir şey / hiçbir şey), <b class="hl">alguien / nadie</b> (biri / hiç kimse), <b class="hl">alguno / ninguno</b> (bazı, herhangi / hiçbiri). İspanyolcada çift olumsuzluk doğrudur: <b class="hl">No quiero nada.</b>',
  observe:{
    alt:'Belgisiz sözcükler',
    panels:[
      { bg:'sand', items:[
        {p:'table', x:160, y:268, w:110},
        {ch:'camarero', id:'c', x:250, flip:true},{ch:'elena', id:'e', x:75, mood:'neutral'},
        {say:'¿Quiere tomar **algo**?', by:'c', x:230, y:40, tr:'Bir şey alır mısınız?'},
        {say:'No, gracias, no\nquiero **nada**.', by:'e', x:90, y:110, tr:'Hayır, teşekkürler, bir şey istemiyorum.'} ] },
      { bg:'sky', items:[
        {p:'laptop', x:160, y:262, s:.8},
        {ch:'ana', id:'a', x:70, mood:'talk'},{ch:'luis', id:'l', x:255, flip:true, mood:'neutral'},
        {say:'¿Ha llamado\n**alguien**?', by:'a', x:85, y:44, tr:'Arayan oldu mu?'},
        {say:'No, no ha llamado\n**nadie**.', by:'l', x:230, y:110, tr:'Hayır, kimse aramadı.'} ] },
      { bg:'mint', items:[
        {p:'fridge', x:255, y:210},
        {ch:'pablo', id:'p', x:70, mood:'talk', pose:'point'},{ch:'sofia', id:'s', x:165, mood:'sad'},
        {say:'¿Queda **algún** yogur?', by:'p', x:90, y:50, tr:'Hiç yoğurt kaldı mı?'},
        {say:'No, no queda **ninguno**.', by:'s', x:180, y:120, tr:'Hayır, hiç kalmadı.'} ] }
    ],
    q:'Soru: <b class="hl">algo, alguien, algún</b> · olumsuz cevap: <b class="hl">nada, nadie, ninguno</b>, fiilden önce <b>no</b> ile.'
  },
  forma:[
    {table:{cap:'Değişmeyenler', head:['','Olumlu','Olumsuz'], rows:[['kişi','**alguien** (biri)','**nadie** (hiç kimse)'],['şey','**algo** (bir şey)','**nada** (hiçbir şey)']]}},
    {table:{cap:'Değişenler (kişi ve şey)', head:['','Eril','Dişil'], rows:[['Olumlu tekil','**alguno** · **algún** + isim','**alguna**'],['Olumlu çoğul','**algunos**','**algunas**'],['Olumsuz','**ninguno** · **ningún** + isim','**ninguna**']], note:'Eril tekil ismin önünde <b>-o</b> düşer ve aksan gelir: <b>algún</b> libro, <b>ningún</b> problema. <b>ninguno</b> neredeyse hiç çoğul kullanılmaz.'}},
    {table:{cap:'Diğer sık belgisizler', head:['Sözcük','Anlam','Örnek'], rows:[['todo/-a/-os/-as + artikel','bütün, her','todo el día, todas las semanas'],['otro/-a/-os/-as','başka, diğer','otro café (un otro değil!)'],['cada (değişmez)','her (bir)','cada día, cada persona'],['mucho, poco, bastante, demasiado','çok, az, yeterince, fazla','Hay demasiada gente.']]}}
  ],
  uso:[
    {h:'alguien / nadie: kişiler (değişmez)', ex:[['¿Ha venido alguien a cobrar? — No, todavía no ha venido nadie.','Tahsilata gelen oldu mu? — Hayır, henüz kimse gelmedi.'],['¿Conoces a alguien en Bogotá?','Bogota’da birini tanıyor musun?']]},
    {h:'algo / nada: şeyler (değişmez)', ex:[['¿Quiere tomar algo? — No, gracias, ahora no quiero nada.','Bir şey alır mısınız? — Hayır, teşekkürler, şu an bir şey istemiyorum.'],['Regálale algo original.','Ona orijinal bir şey hediye et.'],['Esta revista no cuenta nada interesante.','Bu dergide ilginç hiçbir şey yok.']]},
    {h:'alguno / ninguno: kişi ve şey, isme uyar', ex:[['¿Has comprado alguna revista? — No, no he comprado ninguna.','Hiç dergi aldın mı? — Hayır, hiç almadım.'],['Algunos niños son muy traviesos.','Bazı çocuklar çok yaramaz.'],['¿Hay algún problema? — No, ningún problema.','Bir sorun mu var? — Hayır, hiçbir sorun yok.'],['¿Hay cervezas? — Sí, quedan algunas.','Bira var mı? — Evet, birkaç tane kaldı.']]},
    {h:'Çift olumsuzluk', p:'nada, nadie, ninguno, nunca, tampoco fiilden <b>sonra</b> gelirse fiilin önüne <b>no</b> konur. Fiilden <b>önce</b> gelirlerse <b>no</b> kullanılmaz.',
     ex:[['No viene nadie. = Nadie viene.','Kimse gelmiyor.'],['No he visto nada.','Hiçbir şey görmedim.'],['No tengo ningún hermano.','Hiç kardeşim yok.']],
     blocks:[{tr:'Türkçe de çift olumsuzluk kullanır (“Kimse gel<b>me</b>di”, “Hiçbir şey iste<b>mi</b>yorum”), bu yüzden bu kural Türk öğrencilere çok doğal gelir. İngilizcedeki “I don’t want nothing” yasağını İspanyolcaya taşımayın.'}]},
    {h:'todo ve otro', ex:[['He trabajado todo el día.','Bütün gün çalıştım.'],['Todos los domingos vamos al campo.','Her pazar kırlara gideriz.'],['¿Quieres otro café?','Bir kahve daha ister misin?'],['Cada alumno tiene su libro.','Her öğrencinin kendi kitabı var.']],
     blocks:[{mistakes:[['un otro libro','otro libro','otro’dan önce un yok.'],['todo día','todo el día / todos los días','todo + artikel.']]}]}
  ],
  ej:[
    {t:'choice', title:'Doğru sözcüğü seç.', es:'Elija la palabra correcta.', items:[
      '¿Hay {alguien*|algo} en casa?','No quiero {algo|nada*}, gracias.','¿Tienes {algún*|alguno} libro de cocina?','No ha venido {nadie*|nada}.',
      '¿Quieres comer {algo*|alguien}?','No tengo {ningún*|ninguno} problema.','{Algunos*|Algunas} chicos de mi clase son de Perú.','¿Te queda alguna moneda? — No, no me queda {ninguno|ninguna*}.',
      'Aquí no hay {nadie*|ninguno} que hable chino.','¿Hay {alguna*|algún} farmacia abierta?','Esta película no tiene {nada*|algo} interesante.','{Nadie*|Alguien} me entiende, ¡qué difícil!']},
    {t:'fill', title:'ALGÚN, ALGUNO/A/OS/AS, NINGÚN ya da NINGUNO/A yaz.', es:'Complete.', items:[
      '¿Tienes [algún] amigo en Argentina?','No he leído [ningún] libro de este autor.','¿Has visto [alguna] película española?','Tengo bocadillos. ¿Quiere [alguno]?',
      '[Algunas] personas no saben nadar.','¿Hay alguna silla libre? — No, no hay [ninguna].','No hay [ningún] restaurante abierto.','[Algunos] días me levanto muy temprano.']},
    {t:'write', title:'Olumsuz cevap ver.', es:'Responda negativamente.', example:'¿Has visto a alguien? → <b>No, no he visto a nadie.</b>', items:[
      ['¿Quieres algo?','No, no quiero nada.'],['¿Ha llamado alguien?','No, no ha llamado nadie.|No, nadie ha llamado.'],['¿Tienes algún hermano?','No, no tengo ningún hermano.|No, no tengo ninguno.'],
      ['¿Hay alguna tienda por aquí?','No, no hay ninguna tienda por aquí.|No, no hay ninguna.'],['¿Has comprado algo?','No, no he comprado nada.'],['¿Conoces a alguien aquí?','No, no conozco a nadie aquí.|No, no conozco a nadie.']]},
    {t:'choice', title:'TODO, OTRO, CADA: doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      '¿Me pones {otro*|un otro} café?','Trabajo {todo el*|todo} día.','Vamos al gimnasio {cada*|cadas} semana.','{Todas las*|Todas} mañanas leo el periódico.','Prefiero {la otra*|otra la} camisa.','He visto {toda*|todo} la película.']}
  ],
  resumen:['alguien / nadie (kişi), algo / nada (şey): değişmez.','alguno, -a, -os, -as / ninguno, -a: isme uyar; <b>algún, ningún</b> + eril tekil.','Fiilden sonra gelirse çift olumsuzluk: <b>No viene nadie</b>.','todo + artikel · otro (un yok) · cada (değişmez).'],
  mistakes:[['No quiero algo.','No quiero nada.','Olumsuz cümlede nada.'],['alguno libro','algún libro','Eril tekilde -o düşer.'],['Nadie no viene.','Nadie viene. / No viene nadie.','nadie öndeyse no yok.'],['un otro café','otro café','un kullanılmaz.']]
});
