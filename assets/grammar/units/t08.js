VG.unit({
  n:8,
  intro:'Dönüşlü fiillerde eylemi yapan ve eylemden etkilenen <b>aynı kişidir</b>: “yıka<b>n</b>mak, giy<b>in</b>mek, tara<b>n</b>mak”. Türkçede bunu fiile eklenen “-n-” ile yaparız; İspanyolcada fiilin önüne bir <b>dönüşlü zamir</b> gelir: <b class="hl">me</b> lavo, <b class="hl">te</b> duchas, <b class="hl">se</b> levanta.',
  observe:{
    alt:'Dönüşlü fiillerle günlük rutin',
    panels:[
      { bg:'lav', items:[
        {p:'bed', x:215, y:236},{p:'clock', x:258, y:70, h:7, m:0},
        {ch:'pablo', id:'p', x:95, mood:'sleepy'},{p:'zzz', x:130, y:120, front:true},
        {say:'**Me levanto**\na las siete.', by:'p', x:120, y:50, tr:'Saat yedide kalkıyorum.'} ] },
      { bg:'sky', items:[
        {p:'mirror', x:245, y:130, s:1.3},
        {ch:'luis', id:'l', x:110, pose:'think', mood:'talk'},
        {say:'**Me afeito**\ntodos los días.', by:'l', x:130, y:46, tr:'Her gün tıraş olurum.'} ] },
      { bg:'mint', items:[
        {ch:'ana', id:'a', x:80, mood:'talk', pose:'wave'},{ch:'elena', id:'e', x:240, flip:true},
        {say:'¿Cómo **te llamas**?', by:'a', x:110, y:44, tr:'Adın ne?'},
        {say:'**Me llamo** Elena.', by:'e', x:230, y:104, tr:'Adım Elena.'} ] }
    ],
    q:'<b class="hl">me</b> levanto, <b class="hl">me</b> afeito, <b class="hl">te</b> llamas: fiilin önündeki küçük kelime eylemin öznenin kendisine döndüğünü gösteriyor.'
  },
  forma:[
    {table:{cap:'LEVANTARSE — presente', head:['Şahıs','Zamir','Fiil'], rows:[
      ['yo','**me**','levanto'],['tú','**te**','levantas'],['él / ella / usted','**se**','levanta'],['nosotros/-as','**nos**','levantamos'],['vosotros/-as','**os**','levantáis'],['ellos / ellas / ustedes','**se**','levantan']],
      note:'Sözlükte dönüşlü fiiller <b>-se</b> ile yazılır: levantar<b>se</b>, duchar<b>se</b>, llamar<b>se</b>. Kök değişimi varsa o da korunur: acostarse → me <b>ac**ue**sto</b>, vestirse → me v**i**sto, despertarse → me desp**ie**rto.'}},
    {art:{scene:{h:230, panels:[
      {bg:'sand', items:[{p:'car',x:220,y:196,s:1.2},{ch:'luis',x:85,pose:'point'},{arrow:{from:[175,92],to:[218,160],c:'#2F7D6E',sw:3}},{label:'**Lavo** el coche.',x:200,y:44,fs:17,font:'serif',box:'#fff'}]},
      {bg:'rose', items:[{ch:'luis',x:160,pose:'head',mood:'grin'},{arrow:{from:[220,150],to:[205,70],c:'#D9633B',sw:3,curve:-60}},{label:'**Me lavo.**',x:160,y:44,fs:17,font:'serif',box:'#fff'}]}
    ]}, cap:'Eylem başka bir şeye gidiyorsa zamir yok; özneye geri dönüyorsa dönüşlü zamir.'}}
  ],
  uso:[
    {h:'Kişinin kendine yaptığı eylemler: günlük rutin', blocks:[{table:{head:['Fiil','Anlam','Örnek'], rows:[
      ['despertarse (e→ie)','uyanmak','Me despierto a las seis.'],['levantarse','kalkmak','Nos levantamos tarde los domingos.'],['ducharse','duş almak','¿Te duchas por la mañana o por la noche?'],
      ['lavarse','yıkanmak','Los niños se lavan las manos.'],['afeitarse','tıraş olmak','Mi padre se afeita con navaja.'],['peinarse','taranmak','Sofía se peina sola.'],
      ['vestirse (e→i)','giyinmek','Me visto muy rápido.'],['acostarse (o→ue)','yatmak','¿A qué hora os acostáis?']]}}]},
    {h:'llamarse: “adı … olmak”', ex:[['¿Cómo se llama usted?','Adınız nedir?'],['Mis hijos se llaman Deniz y Can.','Çocuklarımın adı Deniz ve Can.']]},
    {h:'Aynı fiil, dönüşlü ve dönüşsüz', p:'Eylem başkasına yapılıyorsa zamir kullanılmaz; kişinin kendisine dönüyorsa dönüşlü zamir gelir.',
     ex:[['Despierto a mi hijo a las siete. / Me despierto a las siete.','Oğlumu yedide uyandırırım. / Yedide uyanırım.'],['Lavo el coche. / Me lavo.','Arabayı yıkarım. / Yıkanırım.'],['Acuesto a los niños y luego me acuesto yo.','Çocukları yatırırım, sonra ben yatarım.']]},
    {h:'Vücut parçası ve giyside iyelik değil artikel', p:'Dönüşlü zamir zaten kimin olduğunu söylediği için <b>mi/tu/su</b> yerine <b>el/la/los/las</b> kullanılır.',
     ex:[['Me lavo **los** dientes.','Dişlerimi fırçalarım.'],['Se pone **el** abrigo.','Paltosunu giyer.'],['Lávate **las** manos.','Ellerini yıka.']],
     blocks:[{mistakes:[['Me lavo mis dientes.','Me lavo los dientes.']]}]},
    {h:'Zamirin yeri: çekimli fiilden önce ya da mastara bitişik', p:'Mastar (-r) ya da gerundio (-ndo) varsa zamir ya en başa gelir ya da bu biçimlere bitişik yazılır. İkisi de doğrudur.',
     ex:[['Me voy a duchar. = Voy a ducharme.','Duş alacağım.'],['Te tienes que levantar. = Tienes que levantarte.','Kalkman lazım.'],['Se está vistiendo. = Está vistiéndose.','Giyiniyor.']]},
    {h:'Anlamı değişen bazı fiiller', blocks:[{table:{head:['Fiil','Dönüşlü','Örnek'], rows:[
      ['ir (gitmek)','irse (ayrılmak, gitmek)','Me voy, ¡hasta mañana!'],['dormir (uyumak)','dormirse (uyuyakalmak)','Me dormí en el sofá.'],['quedar (buluşmak)','quedarse (kalmak)','Hoy me quedo en casa.'],['llamar (aramak)','llamarse (adı olmak)','Se llama Marta.']]}}]}
  ],
  ej:[
    {t:'fill', title:'Dönüşlü zamiri yaz.', es:'Complete con el pronombre reflexivo.', example:'Yo <b>me</b> ducho por la mañana.', items:[
      'Tú [te] levantas muy temprano.','Mi hermana [se] maquilla en el baño.','Nosotros [nos] acostamos a las once.','¿Vosotros [os] laváis el pelo todos los días?',
      'Ellos [se] llaman Pedro y Juan.','¿Cómo [se] llama usted?','Yo [me] visto en cinco minutos.','Los niños [se] despiertan a las siete.','Ana y yo [nos] vemos el lunes.','¿[Te] afeitas con maquinilla?']},
    {t:'fill', title:'Parantezdeki fiili zamiriyle birlikte çek.', es:'Complete con el verbo reflexivo.', example:'Yo <b>me levanto</b> a las siete. (levantarse)', items:[
      'Ella [se ducha] por la noche. (ducharse)','Nosotros [nos acostamos] tarde. (acostarse)','¿Tú [te despiertas] con despertador? (despertarse)','Mis hijos [se visten] solos. (vestirse)',
      'Yo [me lavo] los dientes después de comer. (lavarse)','¿Vosotros [os peináis] antes de salir? (peinarse)','Usted [se sienta] aquí, por favor. (sentarse)','Yo no [me acuerdo] de su nombre. (acordarse)']},
    {t:'choice', title:'Dönüşlü mü değil mi?', es:'¿Con pronombre o sin pronombre?', items:[
      'Todas las mañanas {despierto|me despierto*} a las seis.','Primero {baño*|me baño} al bebé y luego {ducho|me ducho*} yo.','¿{Llamas*|Te llamas} a tu madre todos los días?',
      'Mi hermano {lava*|se lava} los platos.','Hoy no salgo, {quedo|me quedo*} en casa.','{Pongo|Me pongo*} el abrigo porque hace frío.','Los domingos {levanto|me levanto*} tarde.','Ella {peina*|se peina} a su hija.']},
    {t:'order', title:'Kelimeleri sıraya koy.', es:'Ordene las frases.', items:[
      'Me acuesto a las doce.','¿A qué hora te levantas? || ¿Te levantas a qué hora?','Mi padre se afeita todos los días.','Voy a ducharme ahora. || Me voy a duchar ahora.','Nos lavamos las manos.']},
    {t:'free', title:'Günlük rutinini anlat: en az beş dönüşlü fiil kullan.', es:'Describa su rutina diaria.', items:['Por la mañana…','Después…','Por la noche…'],
      model:['Me despierto a las siete, pero me levanto a las siete y cuarto.','Me ducho, me visto y desayuno.','Por la noche me lavo los dientes y me acuesto a las once.']}
  ],
  resumen:['Dönüşlü zamirler: <b>me, te, se, nos, os, se</b>.','Zamir çekimli fiilin önüne gelir; mastar/gerundio’ya bitişebilir: <b>voy a ducharme</b>.','Vücut parçasında artikel: <b>me lavo las manos</b>.','Aynı fiil dönüşlü ya da dönüşsüz olabilir: lavo el coche / me lavo.'],
  mistakes:[['Yo levanto a las siete.','Yo me levanto a las siete.','Kendi kalkıyorsan zamir şart.'],['Me lavo mis manos.','Me lavo las manos.','İyelik yerine artikel.'],['Voy a me duchar.','Voy a ducharme. / Me voy a duchar.','Zamir ya en başa ya mastarın sonuna.']]
});
