// Kasabanın sözleri (kaymakam oyunu). Küçük harf, gündelik anadolu ağzı. Balonlar küçük olduğu için sözler KISA tutulur.
// {ad} = oyuncunun adı, {evlat} = gızım / oğlum. Yeni söz eklemek için ilgili listeye bir satır ekle.
window.SOZLER = {
  // vatandaş, kaymakamın (adı "yid") yanından geçerken
  selamKaymakam: [
    'kaymakam bey, hoş geldin!', 'selamünaleyküm kaymakamım.', 'buyur kaymakam bey, bi çay?', 'kaymakamım, eksik olma.',
    'aa kaymakam bey! hayırlı akşamlar.', 'kaymakamım, yol çok güzel oldu, sağ ol.', 'kaymakam bey, sokak lambası yanmıyo yine.',
    'kaymakamım, muhtar sizi arıyodu.', 'kaymakam bey, okulun çatısı akıtıyo.', 'kaymakamım, iskeleye bi bank lazım.',
    'kaymakam bey, minibüs saatleri değişmiş, kimse bilmiyo.', 'kaymakamım, bizim gız üniversiteyi kazandı!',
    'kaymakam bey, domates yollayayım akşama.', 'kaymakamım, cumaya gelcen mi?', 'kaymakam bey, su kesintisi ne zaman biter?',
    'kaymakamım, pazar yerine gölgelik yapılcaktı hani?', 'kaymakam bey, çocuklara bi top sahası lazım.',
    'kaymakamım, allah razı olsun.', 'kaymakam bey, düğüne bekleriz, cumartesi.', 'kaymakamım, balıkçılar sizi soruyo.',
    'kaymakam bey, kedi de sizin mi? maşallah.', 'kaymakamım, kuş kedinin üstünde, hayret!', 'kaymakam bey, gençsiniz maşallah.',
    'kaymakamım, kapımız her zaman açık.', 'kaymakam bey, sabahtan beri sizi bekliyom.', 'kaymakamım, zeytinliğe bi bakın, yangın olmasın.',
    'kaymakam bey, sağlık ocağına doktor gelcek mi?', 'kaymakamım, kahveye buyurun, okey dördüncüsü lazım.',
    'kaymakam bey, yeni otobüs durağı güzel olmuş.', 'kaymakamım, bayramda bize gelin ha.'
  ],
  // vatandaş, diğer oyuncuların yanından geçerken
  selamHerkes: [
    'hoş geldin {ad}!', 'selam {ad}.', 'ooo {ad}, nerelerdesin?', 'hayırlı akşamlar.', 'kolay gelsin.', 'selamünaleyküm.',
    'nerden geliyon böyle?', '{ad} {evlat}, çay demledim.', 'kimlerdensin evladım?', 'iyi akşamlar gardaş.',
    'annene selam söyle {ad}.', 'denize girdin mi bugün?', 'hoş geldin, sefa getirdin.', 'bu kedi senin mi?',
    'eyvallah, iyi akşamlar.', 'simit ister misin {ad}?', 'kaymakamı gördün mü?', 'yorulmayasın.'
  ],
  // kaymakamın kendiliğinden cevapları (bunlar oyuncunun yazdığı DEĞİL; küçük sarı balon)
  kaymakamCevap: [
    'aleyküm selam.', 'sağ olun.', 'hallederiz, merak etmeyin.', 'akşama uğrarım.', 'not aldım.', 'çayını içerim tabii.',
    'eksik olmayın.', 'yarın ilk iş bakıyoruz.', 'muhtara da söylerim.', 'allah razı olsun.', 'tebrikler, maşallah!',
    'hayırlı olsun.', 'gelirim inşallah.', 'iyi akşamlar.'
  ],
  // vatandaş, büyükelçinin (adı "muhabbet": dışişlerinde çalışan, gözlüklü kadın büyükelçi) yanından geçerken
  // vatandaş, büyükelçinin (adı "muhabbet") yanından geçerken: selam + anadolu insanının büyükelçiden isteyebileceği her şey (vize, gurbetçi, ihracat…)
  selamElci: [
    "büyükelçi hanım, hoş geldiniz!", "aa büyükelçi hanım! kasabamızı şereflendirdiniz.", "büyükelçim, kaymakam bey sizi bekliyodu.", "büyükelçi hanım, bizim oğlana almanya vizesi lazım.", "büyükelçim, vize randevusu bulamıyoz, üç aydır bekliyoz.", "büyükelçi hanım, schengen ne demek, bi anlatın.", "kızım amerika'ya gidecek, vize çıkar mı sizce?", "büyükelçim, vizemiz reddedildi, niye belli değil.", "büyükelçi hanım, gurbetçi oğlumun oturumu bitiyo.", "büyükelçim, damat hollanda'da, gız buraya gelemiyo.", "büyükelçi hanım, green card piyangosunu kazanmışım galiba!", "efendim, pasaportum doldu, yenisi ne zaman çıkar?", "büyükelçim, yeşil pasaportu bize de verseler ya.", "büyükelçi hanım, almanya'dan emekli maaşı nasıl alınır?", "büyükelçim, oğlan londra'da iş buldu, vize lazım.", "büyükelçi hanım, gümrükte bavulu açtılar, sucuğu aldılar!", "büyükelçim, almanya'dan araba getiriyok, vergi ne olur?", "büyükelçi hanım, kayınço kanada'ya başvurdu.", "büyükelçim, zeytinyağımızı japonya'ya satamaz mıyız?", "büyükelçi hanım, incir ihracatına bi el atın.", "büyükelçim, domatesi rusya almıyomuş, n'olcak?", "büyükelçi hanım, umre vizesi zor mu bu sene?", "büyükelçim, maç için italya'ya gitçez, vize yetişir mi?", "büyükelçi hanım, yunan adalarına kapıda vize var mı?", "büyükelçim, torunum fransa'da okuyo, ona bi bakıverin.", "büyükelçi hanım, kuzen avustralya'da kayboldu, telefonu açmıyo.", "büyükelçim, bulgaristan pasaportu alınır mı?", "büyükelçi hanım, almanya'daki amca vefat etti, cenazeyi nasıl getirçez?", "büyükelçim, yurtdışında evlendik, burda kaydı nasıl yapılır?", "büyükelçi hanım, dolar ne olur, bi bilginiz var mı?", "büyükelçim, avrupa'ya tır götürüyom, şoföre vize vermiyolar.", "büyükelçi hanım, gız erasmus kazandı, burs yeter mi?", "büyükelçim, rus turist gelmiyo bu sene, pansiyon boş.", "büyükelçi hanım, oğlan askerliği dövizle yapcak, nasıl olur?", "büyükelçim, azerbaycan'a gidecez, kimlikle olur mu?", "büyükelçi hanım, almanca kursu da açtırsanız köye.", "büyükelçim, kanada'dan davetiye geldi, sahte mi acaba?", "büyükelçi hanım, gelin ingiltere'den, annesi gelemiyo düğüne.", "büyükelçim, gurbetçiler gelince trafik kilitleniyo, bi şey yapın.", "büyükelçi hanım, yabancı damat müslüman olacakmış, kim karar verir?", "büyükelçim, japonya'ya kiraz gönderilir mi?", "büyükelçi hanım, bavul kaç kilo olmalı?", "büyükelçim, oğlanın vizesi çıksın, kurban keserim.", "büyükelçi hanım, şu konsolosluk telefonu niye hiç açılmıyo?", "büyükelçim, amerika'da hamburgerci açmak istiyom.", "büyükelçi hanım, bi dilekçe yazdım, cebinize koyuverin.", "büyükelçim, şino da diplomat mı?", "büyükelçi hanım, zeytinyağı götürün giderken."
  ],
  elciCevap: [
    "teşekkür ederim.", "çok naziksiniz.", "not aldım, ilgileneceğim.", "ankara'ya ileteceğim.", "konsolosluğa yazı yazarız.", "randevu sistemine bakalım.", "evrakları eksiksiz hazırlayın.", "vize benim elimde değil ama yardımcı olurum.", "dilekçenizi alayım.", "hello! nasılsınız?", "ihracat için ticaret ataşesiyle görüşelim.", "kasabanız çok güzel.", "bir çayınızı içerim.", "sağ olun, eksik olmayın.", "pasaport için nüfus müdürlüğü, ama yönlendiririm.", "gurbetçilerimiz başımızın tacı."
  ],
  oyuncuCevap: ['merhaba!', 'selam!', 'iyiyim sağ ol.', 'teşekkürler!', 'iyi akşamlar!', 'aleyküm selam.'],
  // vatandaşların kendi aralarındaki sohbetler (iki kişi, sırayla)
  sohbetler: [
    ['napıyon?', 'ne yapalım, idare.', 'çay koyim mi?', 'koy koy.'],
    ['yağmur yağcak mı?', 'radyo yağar dedi.', 'radyo hep der.', 'ona da güven olmaz.'],
    ['domates kaç para?', 'kırk lira olmuş.', 'kırk mı?!', 'valla.'],
    ['oğlan nerde?', 'izmir\'de okuyo.', 'maşallah.', 'bayramda gelcek.'],
    ['fatura geldi mi?', 'geldi, bakmadım daha.', 'bakma bence.', 'haklısın.'],
    ['çipura mı aldın?', 'yok, istavrit.', 'ucuzdu mu?', 'ondan aldım ya.'],
    ['düğün ne zaman?', 'cumartesi.', 'kına da var mı?', 'cuma akşamı.'],
    ['maç kaç kaç?', 'bir bir.', 'bizimkiler yine kaçırdı.', 'her sene aynı.'],
    ['minibüs geçti mi?', 'beş dakka önce.', 'eyvah.', 'yarım saat sonra yine var.'],
    ['torun geldi mi?', 'geldi, telefondan kalkmıyo.', 'bizimki de öyle.'],
    ['zeytin bu sene nasıl?', 'bereketli maşallah.', 'yağa ne zaman götürcen?', 'kasımda.'],
    ['ekmek sıcak mı?', 'yeni çıktı.', 'ver iki tane.'],
    ['kahveye gelcen mi?', 'okey var mı?', 'dördüncü lazım.', 'geliyom.'],
    ['şu kediye bak.', 'kaymakamın kedisiymiş.', 'üstünde kuş duruyo!', 'kardeş gibiler.'],
    ['muhtar ne diyo?', 'yol yapılcak diyo.', 'hangi yol?', 'o da bilmiyo.'],
    ['gız ne zaman evlencen?', 'teyze yaa.', 'tamam sustum.'],
    ['ilacını aldın mı?', 'aldım aldım.', 'tuzu azalt.', 'tamam hanım.'],
    ['pazar kuruldu mu?', 'kuruluyo.', 'ıspanak var mı?', 'bol bol.'],
    ['deniz ne güzel bugün.', 'çarşaf gibi.', 'akşam girek mi?', 'girek.'],
    ['şu martı simidi kaptı!', 'martı değil korsan o.'],
    ['traktör yine bozuldu.', 'usta çağır.', 'usta da tatilde.', 'hay allah.'],
    ['kızın sınav nasıl geçti?', 'iyi dedi.', 'inşallah.', 'dua et.'],
    ['ineğin buzağıladı mı?', 'dün gece.', 'hayırlı olsun!', 'sağ ol.'],
    ['elektrik gene gitti dün.', 'bizde de gitti.', 'kaymakama söyleyek.'],
    ['nereye böyle acele?', 'bankaya, kapanmadan.', 'koş koş.'],
    ['yeni kaymakam nasıl?', 'iyi adam.', 'herkesi dinliyo.', 'en önemlisi o.'],
    ['akşama ne pişirdin?', 'kuru fasulye.', 'pilav da var mı?', 'olmaz mı.'],
    ['bu sıcak ne böyle.', 'akşam serinler.', 'inşallah.'],
    ['şu yıldızlara bak.', 'şehirde görünmez bunlar.', 'iyi ki burdayız.'],
    ['askerlik ne zaman bitiyo?', 'iki ay kaldı.', 'çabuk geçer.']
  ],
  // vatandaşların şinoyu ya da kuşu görünce dedikleri
  sinoyaLaf: ['aa pisi pisi!', 'şu kediye bak!', 'kuş kedinin üstünde!', 'gel pisicik gel.', 'ne tatlı kedi bu.', 'şino gel buraya!'],
  // saat kulesinde oynayan çocuklar
  cocuk: ['ebe sensin!', 'yakalayamazsın!', 'kaymakam amca!', 'top bizde!', 'bi daha bi daha!', 'annem çağırıyo!'],
  // muhabbet: bilkent’te okuyan kız arkadaş (kendi npc'si, mor balon)
  muhabbetKaymakam: ['kaymakam bey! bilkent’ten geldim, finaller bitti!', 'selam yid! kasaban çok güzel olmuş.', 'kaymakamım, ring yine kaçtı, otostopla geldim.', 'yid, şino kuşla mı geziyo? çok tatlılar.', 'kaymakam bey, kütüphanede sabahladım, bi çay ısmarla.', 'selaam! ankara’dan iyi burası valla.'],
  muhabbetHerkes: ['selam {ad}! ben muhabbet, bilkent’te okuyorum.', 'merhaba {ad}! kaymakamı gördün mü?', 'selaam! deniz çok güzel di mi?', '{ad}, sen de mi tatildesin?'],
  muhabbetKendi: ['finaller bitti, özgürüm!', 'yemekhanede bugün mantı vardı, kaçırdım.', 'ring kaçtı yine…', 'bu kasabada kütüphane var mı acaba?', 'şu kediyi sevebilir miyim?', 'annem aradı, burdayım dedim.', 'bi simit alayım ya.', 'akşam kordonda yürüyüş şart.', 'hocam ödevi uzatsa keşke.', 'deniz kokusu… ankara’da yok bu.'],
  sino: ['miyav', 'miyaav', 'mrrr', 'miyav?', 'mır mır'],
  kus: ['cik cik!', 'cik?', 'cikcikcik']
};
