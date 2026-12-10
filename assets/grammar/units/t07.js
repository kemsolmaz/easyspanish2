VG.unit({
  n:7,
  intro:'Türkçede “yorgunum”, “öğretmenim”, “yirmi yaşındayım”, “acıktım” derken hep aynı mantığı kullanırız. İspanyolcada ise bu dört cümle üç farklı fiille kurulur: <b class="hl">estoy</b> cansado, <b class="hl">soy</b> profesor, <b class="hl">tengo</b> veinte años, <b class="hl">tengo</b> hambre. Bu ünite üç fiili yan yana koyuyor.',
  observe:{
    alt:'Ser, estar ve tener farkını gösteren üç sahne',
    panels:[
      { bg:'sky', items:[
        {ch:'medico', id:'m', x:110, mood:'talk', pose:'wave'},
        {say:'**Soy** médico.\n**Soy** de Bilbao.', by:'m', x:180, y:52, tr:'Doktorum. Bilbao’luyum.'} ] },
      { bg:'rose', items:[
        {p:'bed', x:200, y:238, s:1.1},{p:'thermo', x:262, y:150, r:20, front:true},
        {ch:'sofia', id:'s', x:150, mood:'sick'},
        {say:'**Estoy** enferma.\n**Tengo** fiebre.', by:'s', x:150, y:56, tr:'Hastayım. Ateşim var.'} ] },
      { bg:'sand', items:[
        {p:'cake', x:240, y:204, s:1.2},
        {ch:'abuelo', id:'o', x:95, mood:'grin', pose:'both'},
        {say:'¡Hoy **tengo**\nochenta años!', by:'o', x:150, y:46, tr:'Bugün seksen yaşındayım!'} ] }
    ],
    q:'Kimlik → <b class="hl">ser</b>. Geçici durum → <b class="hl">estar</b>. Yaş, ateş, açlık gibi “sahip olunan” durumlar → <b class="hl">tener</b>.'
  },
  forma:[
    {table:{cap:'Üç temel fiil — presente', head:['Şahıs','SER','ESTAR','TENER'], rows:[
      ['yo','soy','estoy','**tengo**'],['tú','eres','estás','**tienes**'],['él / ella / usted','es','está','**tiene**'],['nosotros/-as','somos','estamos','tenemos'],['vosotros/-as','sois','estáis','tenéis'],['ellos / ellas / ustedes','son','están','**tienen**']]}},
    {cards:[
      {title:'SER', sub:'ne / kim?', c:'teal', items:['kimlik, meslek, köken','karakter, fiziksel özellik','saat, tarih, malzeme, sahiplik']},
      {title:'ESTAR', sub:'nerede / nasıl?', c:'coral', items:['yer, konum','geçici durum, ruh hâli','estar + gerundio (şu an)']},
      {title:'TENER', sub:'neyi var?', c:'ink', items:['sahiplik, aile','yaş: tengo 20 años','tener + hambre, sed, frío, calor, sueño, miedo, prisa, razón']}
    ]}
  ],
  uso:[
    {h:'SER: “nedir, kimdir?”', ex:[['Soy profesora de yoga.','Yoga öğretmeniyim.'],['Mi hermana es muy alta y es simpática.','Kız kardeşim çok uzun ve sempatik.'],['La boda es el sábado.','Düğün cumartesi.']]},
    {h:'ESTAR: “nerede, şu an nasıl?”', ex:[['Estoy muy cansada.','Çok yorgunum.'],['El museo está en el centro.','Müze merkezde.'],['¿Estás casado? — No, estoy soltero.','Evli misin? — Hayır, bekârım.']],
     blocks:[{tip:'Medeni hâl iki fiille de söylenir: <i>Es soltero</i> (kimlik gibi) / <i>Está casado</i> (günlük konuşmada en yaygın).'}]},
    {h:'TENER: sahiplik, aile, yaş, fiziksel özellik', ex:[['Tenemos un perro y dos gatos.','Bir köpeğimiz ve iki kedimiz var.'],['¿Cuántos años tienes? — Tengo treinta y dos.','Kaç yaşındasın? — Otuz iki.'],['Luis tiene los ojos verdes.','Luis’in gözleri yeşil.']]},
    {h:'TENER + isim: bedensel ve duygusal durumlar', p:'Türkçede “-im” ekiyle ya da fiille söylediğimiz pek çok durum İspanyolcada <b>tener + isim</b> kalıbıyla kurulur. İsim olduğu için “çok” anlamında <b>mucho/mucha</b> kullanılır.',
     blocks:[{table:{head:['İspanyolca','Türkçe'], rows:[['tener hambre','acıkmak, aç olmak'],['tener sed','susamak'],['tener frío / calor','üşümek / sıcaklamak'],['tener sueño','uykusu gelmek'],['tener miedo (de)','korkmak'],['tener prisa','acelesi olmak'],['tener razón','haklı olmak'],['tener fiebre / tos','ateşi / öksürüğü olmak'],['tener dolor de cabeza','başı ağrımak']]}},
       {ex:[['Tengo mucha hambre.','Çok acıktım.'],['¿Tienes frío? Cierro la ventana.','Üşüyor musun? Pencereyi kapatayım.'],['Los niños tienen miedo de la oscuridad.','Çocuklar karanlıktan korkuyor.']]}]},
    {h:'Hava, kişi, eşya: “soğuk” için üç kalıp', blocks:[{cards:[
      {title:'Hace frío.', sub:'hava', c:'teal', items:['Hava soğuk. (hacer + frío/calor)']},
      {title:'Tengo frío.', sub:'kişi', c:'coral', items:['Üşüyorum. (tener)']},
      {title:'Está frío.', sub:'eşya', c:'ink', items:['(Çorba) soğuk. (estar)']}
    ]}]},
    {h:'SER ve ESTAR ile anlamı değişen sıfatlar', blocks:[{table:{head:['Sıfat','SER ile','ESTAR ile'], rows:[
      ['aburrido','sıkıcı (biri / bir şey)','sıkılmış'],['listo','zeki','hazır'],['malo','kötü (karakter)','hasta / bozuk'],['rico','zengin','lezzetli'],['abierto','açık fikirli','açık (kapı, dükkân)'],['orgulloso','kibirli','gururlu (bir şeyle)']]}}]}
  ],
  ej:[
    {t:'choice', title:'SER, ESTAR ya da TENER?', es:'Elija SER, ESTAR o TENER.', items:[
      'Mi madre {es*|está|tiene} enfermera.','Hoy {soy|estoy*|tengo} muy cansado.','Mi abuela {es|está|tiene*} noventa años.','¿Dónde {es|está*|tiene} el hotel?',
      'Nosotros {somos*|estamos|tenemos} de Turquía.','¿{Eres|Estás|Tienes*} hambre?','La sopa {es|está*|tiene} fría.','Mis primos {son*|están|tienen} muy simpáticos.',
      'Ana {es|está|tiene*} los ojos azules.','{Son*|Están|Tienen} las cinco y media.','¿Vosotros {sois|estáis|tenéis*} hijos?','Pedro {es|está*|tiene} en la cocina.',
      'Hace calor y yo {soy|estoy|tengo*} mucha sed.','La mesa {es*|está|tiene} de cristal.']},
    {t:'fill', title:'TENER kalıbıyla tamamla (kutudaki isimlerle).', es:'Complete con TENER + nombre.', box:['hambre','sed','frío','sueño','miedo','prisa','razón','calor'], items:[
      'Son las doce de la noche y [tengo] [sueño].','Abre la ventana, por favor; [tengo] [calor].','No he desayunado: [tengo] mucha [hambre].','Lo siento, no puedo hablar ahora: [tengo] [prisa].',
      'Ponte el abrigo si [tienes] [frío].','Mi hermano pequeño [tiene] [miedo] de los perros.','Sí, [tienes] [razón], es mejor ir en tren.','Después de correr siempre [tengo] mucha [sed].']},
    {t:'choice', title:'Anlama göre SER mi ESTAR mı?', es:'¿SER o ESTAR?', items:[
      'Esta película {es*|está} aburrida. (sıkıcı bir film)','Los niños {son|están*} aburridos. (sıkılmışlar)','Vamos, ¿{eres|estás*} listo? (hazır mısın?)',
      'Tu hija {es*|está} muy lista. (zeki)','¡Este pastel {es|está*} riquísimo! (lezzetli)','Ese hombre {es*|está} muy rico. (zengin)']},
    {t:'write', title:'Türkçeden İspanyolcaya çevir.', es:'Traduzca.', example:'Yirmi yaşındayım. → <b>Tengo veinte años.</b>', items:[
      ['Üşüyorum.','Tengo frío.'],['Çok acıktık.','Tenemos mucha hambre.'],['Babam doktor.','Mi padre es médico.'],['Babam evde.','Mi padre está en casa.'],['Haklısın.','Tienes razón.'],['Hava çok sıcak.','Hace mucho calor.']]},
    {t:'free', title:'Bir aile üyeni anlat: kim, nasıl biri, kaç yaşında, bugün nasıl?', es:'Describa a un familiar.', items:['¿Quién es y qué es?','¿Cómo es?','¿Cuántos años tiene?','¿Cómo está hoy?'],
      model:['Es mi hermano Emre; es ingeniero.','Es alto, moreno y muy divertido.','Tiene veintiocho años.','Hoy está un poco nervioso porque tiene una entrevista.']}
  ],
  resumen:['SER = kim/ne? · ESTAR = nerede/nasıl? · TENER = neyi var?','Yaş <b>tener</b> ile: Tengo 25 años.','Açlık, susuzluk, korku, acele… <b>tener + isim</b> (mucho/mucha ile).','Hava: hace frío · kişi: tengo frío · eşya: está frío.'],
  mistakes:[['Soy veinte años.','Tengo veinte años.','Yaş tener ile söylenir.'],['Estoy hambre.','Tengo hambre.','hambre bir isimdir → tener.'],['Tengo muy frío.','Tengo mucho frío.','frío burada isim → mucho.'],['Es en Madrid.','Está en Madrid.','Konum → estar.']]
});
