VG.unit({
  n:12,
  intro:'Türkçede “bu, şu, o” deriz; İspanyolcada da üç mesafe vardır: <b class="hl">este</b> (bu, yanımdaki), <b class="hl">ese</b> (şu, karşımdakinin yanındaki), <b class="hl">aquel</b> (o, uzaktaki). Fark şu: İspanyolcada bu sözcükler isme cinsiyet ve sayıca uyar.',
  observe:{
    alt:'Yakın, orta ve uzak mesafe: este, ese, aquel',
    panels:[
      { w:660, bg:'sky', items:[
        {p:'house', x:590, y:120, s:.7},{p:'tree', x:520, y:134, s:.55},
        {ch:'ana', id:'a', x:90, pose:'hold', holds:'book', mood:'talk'},
        {ch:'luis', id:'l', x:330, flip:true, pose:'hold', holds:'bag'},
        {say:'**Este** libro es mío.\n¿Y **ese** bolso?', by:'a', x:120, y:40, tr:'Bu kitap benim. Ya şu çanta?'},
        {say:'¿**Este**? Es de Marta.', by:'l', x:330, y:88, tr:'Bu mu? Marta’nın.'},
        {label:'**aquella** casa · allí', x:575, y:46, fs:14, box:'#fff'},
        {label:'aquí', x:90, y:258, fs:12, font:'mono', c:'#8C6A10', box:'#fff'},{label:'ahí', x:330, y:258, fs:12, font:'mono', c:'#8C6A10', box:'#fff'},{label:'allí', x:580, y:258, fs:12, font:'mono', c:'#8C6A10', box:'#fff'} ] },
      { bg:'rose', items:[
        {ch:'pablo', id:'p', x:90, pose:'point', mood:'surprised'},{label:'?', x:250, y:130, fs:46, font:'serif', c:'#D9633B'},
        {say:'¿Qué es **eso**?', by:'p', x:120, y:60, tr:'O ne?'} ] }
    ],
    q:'Konuşana yakın → <b class="hl">este</b> (aquí); dinleyene yakın / biraz uzak → <b class="hl">ese</b> (ahí); ikisine de uzak → <b class="hl">aquel</b> (allí). Adı bilinmeyen şey → <b class="hl">eso</b>.'
  },
  forma:[
    {table:{cap:'İşaret sıfatları ve zamirleri', head:['Mesafe','Eril tekil','Dişil tekil','Eril çoğul','Dişil çoğul','Nötr'], rows:[
      ['yakın · aquí','**este**','**esta**','**estos**','**estas**','**esto**'],['orta · ahí','**ese**','**esa**','**esos**','**esas**','**eso**'],['uzak · allí','**aquel**','**aquella**','**aquellos**','**aquellas**','**aquello**']]}},
    {tip:'Eski kitaplarda zamir olarak kullanılan biçimler aksanlı yazılırdı (<i>éste, ésa</i>). Güncel kurala (RAE 2010) göre aksan gerekmez: <b>Este es mi hermano.</b>'}
  ],
  uso:[
    {h:'Sıfat olarak: ismin önünde, ona uyar', ex:[['Esta semana tengo mucho trabajo.','Bu hafta çok işim var.'],['Aquellos árboles son muy viejos.','Şu (uzaktaki) ağaçlar çok yaşlı.'],['¿De quién es ese guante?','O eldiven kimin?']]},
    {h:'Zamir olarak: ismin yerine', ex:[['Mira, esta es Sonia y este es Ignacio.','Bak, bu Sonia, bu da Ignacio.'],['Estos no me gustan; prefiero esos.','Bunları beğenmedim; şunları tercih ederim.'],['¿Qué camiseta quieres? — Aquella.','Hangi tişörtü istiyorsun? — Şuradakini.']]},
    {h:'Nötr: esto, eso, aquello', p:'Adını bilmediğimiz bir şey, bir fikir ya da az önce söylenen bir durum için kullanılır. <b>Asla bir ismin önüne gelmez</b> ve aksan almaz.',
     ex:[['¿Qué es esto?','Bu ne?'],['Eso no está bien.','Bu doğru değil.'],['¿Te acuerdas de aquello?','Şu olayı hatırlıyor musun?']],
     blocks:[{mistakes:[['esto libro','este libro','Nötr biçim isimle kullanılmaz.']]}]},
    {h:'Zamanda mesafe', p:'Şimdiki zaman dilimi için <b>este</b>, yakın geçmiş için <b>ese</b>, uzak geçmiş için <b>aquel</b>.',
     ex:[['Este verano voy a Grecia.','Bu yaz Yunanistan’a gidiyorum.'],['Me casé en 2010; ese año fue fantástico.','2010’da evlendim; o yıl harikaydı.'],['En aquella época no había móviles.','O zamanlar cep telefonu yoktu.']]},
    {h:'İsimden sonra (konuşma dili)', p:'Artikelli bir isimden sonra gelirse küçümseme ya da vurgu katar.',
     ex:[['El chico ese no me cae bien.','O çocuktan hoşlanmıyorum.']]}
  ],
  ej:[
    {t:'fill', title:'ESTE / ESTA / ESTOS / ESTAS yaz, sonra çoğulunu ya da tekilini yaz.', es:'Complete y cambie el número.', example:'<b>esta</b> casa → <b>estas</b> casas', items:[
      '[este] periódico → [estos] periódicos','[esta] lechuga → [estas] lechugas','[estos] coches → [este] coche','[este] hotel → [estos] hoteles','[estas] postales → [esta] postal','[este] árbol → [estos] árboles']},
    {t:'fill', title:'ESE/ESA/ESOS/ESAS ya da AQUEL/AQUELLA/AQUELLOS/AQUELLAS yaz.', es:'Complete con el demostrativo.', items:[
      '(ahí) [esa] mesa','(allí) [aquellas] montañas','(ahí) [esos] zapatos','(allí) [aquel] edificio','(ahí) [ese] chico','(allí) [aquella] iglesia','(ahí) [esas] gafas','(allí) [aquellos] barcos']},
    {t:'choice', title:'Doğru biçimi seç.', es:'Elija la forma correcta.', items:[
      '¿Qué es {este|esto*}?','{Esto|Este*} libro es muy interesante.','No me gusta {eso*|ese}: es injusto.','¿Me das {esa*|eso} botella, por favor?',
      '{Aquello|Aquel*} año fue muy difícil.','Prefiero {estos*|estas} zapatos.','¿Quién es {aquella*|aquello} mujer?','¿Has oído {esto*|este}? ¡Qué raro!']},
    {t:'choice', title:'Mesafeye göre seç.', es:'Elija según la distancia.', items:[
      '(Elimdeki kitap) {Este*|Ese|Aquel} libro es mío.','(Senin elindeki kalem) ¿Me prestas {este|ese*|aquel} bolígrafo?','(Ufuktaki dağlar) {Estas|Esas|Aquellas*} montañas son los Pirineos.',
      '(Bu yıl) {Este*|Ese|Aquel} año quiero aprender a nadar.','(Çocukluğumda) En {esta|esa|aquella*} época vivíamos en un pueblo.','(Yanımdaki arkadaş) {Esta*|Esa|Aquella} es mi amiga Leyla.']},
    {t:'write', title:'Cümleyi çoğul yap.', es:'Escriba en plural.', example:'Este coche es caro. → <b>Estos coches son caros.</b>', items:[
      ['Esta silla es cómoda.','Estas sillas son cómodas.'],['Ese chico es mi primo.','Esos chicos son mis primos.'],['Aquel edificio es antiguo.','Aquellos edificios son antiguos.'],['Esa camisa es preciosa.','Esas camisas son preciosas.'],['Aquella ciudad es muy bonita.','Aquellas ciudades son muy bonitas.']]}
  ],
  resumen:['este (bu, aquí) · ese (şu, ahí) · aquel (o, allí).','Sıfat ve zamir olarak isme uyar: esta, esos, aquellas…','Nötr <b>esto, eso, aquello</b>: adı bilinmeyen şey/fikir; isimle gelmez.','Zamir olarak aksan artık gerekmez.'],
  mistakes:[['esto coche','este coche','Nötr biçim isimle kullanılmaz.'],['estes libros','estos libros','Eril çoğul: estos.'],['aquello mujer','aquella mujer','Dişil tekil: aquella.']]
});
