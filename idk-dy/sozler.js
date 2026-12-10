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
,
    "kaymakam bey, köprünün korkuluğu kırık, çocuklar düşcek.", "kaymakamım, muhtarla aramız bozuk, bi arabulun.", "kaymakam bey, imece yapcaz, siz de gelin.", "kaymakamım, kanalizasyon taşıyo yine.", "kaymakam bey, okul servisi geç kalıyo.", "kaymakamım, köpekler gece havlıyo, uyuyamıyoz.", "kaymakam bey, tapuda işimiz takıldı.", "kaymakamım, oğlan askerden döndü, bi iş lazım.", "kaymakam bey, hasat zamanı işçi bulamıyoz.", "kaymakamım, zeytinin kilosu düştü, perişanız.", "kaymakam bey, dolmuş durağına bi sundurma.", "kaymakamım, camiye halı lazım.", "kaymakam bey, sağlık ocağında sıra çok.", "kaymakamım, yol asfaltı ne zaman?", "kaymakam bey, internet çekmiyo köyde.", "kaymakamım, bayramda kurban kesim yeri lazım.", "kaymakam bey, kahvede okey turnuvası var, şeref verin.", "kaymakamım, gelinimiz doğum yaptı, ismini siz koyun.", "kaymakam bey, komşu tarlamın sınırını kaydırmış.", "kaymakamım, yaşlılara evde bakım lazım.", "kaymakam bey, sahile çöp kutusu koyun.", "kaymakamım, gençler kahvede boş oturuyo, bi kurs açın.", "kaymakam bey, makam aracı pek yakışıklı.", "kaymakamım, polis bey hep arkanızda, maşallah.", "kaymakam bey, şino'ya da kadro verin.", "kaymakamım, düğün salonu kirası çok pahalı.", "kaymakam bey, sokak lambası tamir oldu, sağ olun.", "kaymakamım, mahallede yangın musluğu yok.", "kaymakam bey, koyunlar yola çıkıyo, dikkat edin.", "kaymakamım, pazar yerinde tezgah kavgası var."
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
,
    "hemen ilgileniyoruz.", "fen işlerine söyledim.", "bu hafta ekip gönderiyorum.", "dilekçeyi kaymakamlığa bırakın.", "imeceye gelirim tabii.", "muhtarla oturup konuşuruz.", "zabıta bakacak.", "okey dördüncüsü olurum ama yenilirim.", "çocuklar için spor sahası yolda.", "bütçeye koyduk.", "hayırlı olsun, maşallah.", "kapım herkese açık.", "şino kadroya alındı, merak etmeyin.", "gençlere kurs açıyoruz."
  ],
  // vatandaş, büyükelçinin (adı "muhabbet": dışişlerinde çalışan, gözlüklü kadın büyükelçi) yanından geçerken
  // vatandaş, büyükelçinin (adı "muhabbet") yanından geçerken: selam + anadolu insanının büyükelçiden isteyebileceği her şey (vize, gurbetçi, ihracat…)
  selamElci: [
    "büyükelçi hanım, hoş geldiniz!", "aa büyükelçi hanım! kasabamızı şereflendirdiniz.", "büyükelçim, kaymakam bey sizi bekliyodu.", "büyükelçi hanım, bizim oğlana almanya vizesi lazım.", "büyükelçim, vize randevusu bulamıyoz, üç aydır bekliyoz.", "büyükelçi hanım, schengen ne demek, bi anlatın.", "kızım amerika'ya gidecek, vize çıkar mı sizce?", "büyükelçim, vizemiz reddedildi, niye belli değil.", "büyükelçi hanım, gurbetçi oğlumun oturumu bitiyo.", "büyükelçim, damat hollanda'da, gız buraya gelemiyo.", "büyükelçi hanım, green card piyangosunu kazanmışım galiba!", "efendim, pasaportum doldu, yenisi ne zaman çıkar?", "büyükelçim, yeşil pasaportu bize de verseler ya.", "büyükelçi hanım, almanya'dan emekli maaşı nasıl alınır?", "büyükelçim, oğlan londra'da iş buldu, vize lazım.", "büyükelçi hanım, gümrükte bavulu açtılar, sucuğu aldılar!", "büyükelçim, almanya'dan araba getiriyok, vergi ne olur?", "büyükelçi hanım, kayınço kanada'ya başvurdu.", "büyükelçim, zeytinyağımızı japonya'ya satamaz mıyız?", "büyükelçi hanım, incir ihracatına bi el atın.", "büyükelçim, domatesi rusya almıyomuş, n'olcak?", "büyükelçi hanım, umre vizesi zor mu bu sene?", "büyükelçim, maç için italya'ya gitçez, vize yetişir mi?", "büyükelçi hanım, yunan adalarına kapıda vize var mı?", "büyükelçim, torunum fransa'da okuyo, ona bi bakıverin.", "büyükelçi hanım, kuzen avustralya'da kayboldu, telefonu açmıyo.", "büyükelçim, bulgaristan pasaportu alınır mı?", "büyükelçi hanım, almanya'daki amca vefat etti, cenazeyi nasıl getirçez?", "büyükelçim, yurtdışında evlendik, burda kaydı nasıl yapılır?", "büyükelçi hanım, dolar ne olur, bi bilginiz var mı?", "büyükelçim, avrupa'ya tır götürüyom, şoföre vize vermiyolar.", "büyükelçi hanım, gız erasmus kazandı, burs yeter mi?", "büyükelçim, rus turist gelmiyo bu sene, pansiyon boş.", "büyükelçi hanım, oğlan askerliği dövizle yapcak, nasıl olur?", "büyükelçim, azerbaycan'a gidecez, kimlikle olur mu?", "büyükelçi hanım, almanca kursu da açtırsanız köye.", "büyükelçim, kanada'dan davetiye geldi, sahte mi acaba?", "büyükelçi hanım, gelin ingiltere'den, annesi gelemiyo düğüne.", "büyükelçim, gurbetçiler gelince trafik kilitleniyo, bi şey yapın.", "büyükelçi hanım, yabancı damat müslüman olacakmış, kim karar verir?", "büyükelçim, japonya'ya kiraz gönderilir mi?", "büyükelçi hanım, bavul kaç kilo olmalı?", "büyükelçim, oğlanın vizesi çıksın, kurban keserim.", "büyükelçi hanım, şu konsolosluk telefonu niye hiç açılmıyo?", "büyükelçim, amerika'da hamburgerci açmak istiyom.", "büyükelçi hanım, bi dilekçe yazdım, cebinize koyuverin.", "büyükelçim, şino da diplomat mı?", "büyükelçi hanım, zeytinyağı götürün giderken."
  ],
  elciCevap: [
    "teşekkür ederim.", "çok naziksiniz.", "not aldım, ilgileneceğim.", "ankara'ya ileteceğim.", "konsolosluğa yazı yazarız.", "randevu sistemine bakalım.", "evrakları eksiksiz hazırlayın.", "vize benim elimde değil ama yardımcı olurum.", "dilekçenizi alayım.", "hello! nasılsınız?", "ihracat için ticaret ataşesiyle görüşelim.", "kasabanız çok güzel.", "bir çayınızı içerim.", "sağ olun, eksik olmayın.", "pasaport için nüfus müdürlüğü, ama yönlendiririm.", "gurbetçilerimiz başımızın tacı."
  ],
  selamDelal: [
    "delal hoca, oğlana ingilizce ders verir misin?", "hocam, \"nasılsın\" ingilizce nasıl denir?", "delal hoca, torun ingilizceden zayıf getirdi!", "hocam, yabancı turist yol sordu, gel bi çevir.", "delal hoca, bizim kız erasmus'a gidecek, mektup yazar mısın?", "hocam, şu ilacın prospektüsü ingilizce, bi okusana.", "delal hoca, yarın veli toplantısı var mı?", "hocam, \"hoş geldiniz\" tabelası yazdıralım, yardım et.", "delal hoca, akşam kursu açsana, biz de öğrenelim.", "hocam, oğlanın ödevini yapamadık, sen bi bak.", "delal hoca, telefonum ingilizceye döndü, düzelt hele.", "hocam, \"thank you\" mu \"tenk yu\" mu?", "delal hoca, köy okuluna kitap lazım.", "hocam, dizi izliyom, altyazı hızlı geçiyo.", "delal hoca, pansiyona yabancı gelecek, ne diycez?", "hocam, kızım öğretmen olmak istiyo, sen örnek oldun.", "delal hoca, yds'ye nasıl çalışılır?", "hocam, gözlükler pek yakışmış.", "delal hoca, çay koydum, bi uğra.", "hocam, bizim oğlan sınıfta yaramazlık yapıyo mu?", "delal hoca, \"good morning\" de bakalım, öğrenelim.", "hocam, almanca da biliyon mu?", "delal hoca, bize de ingilizce isim koy.", "hocam, şino ingilizce anlıyo mu?"
,
    "delal hoca, kızın ingilizce sunumu var, bi bakar mısın?", "hocam, \"bi kilo domates\" ingilizce nasıl?", "delal hoca, yarın okulda gösteri var mı?", "hocam, oğlan ingilizce şarkı söylüyo, sayende!", "delal hoca, köye yabancı gelin geldi, tercümanlık eder misin?", "hocam, çocuklar seni çok seviyo, bizim de selamımız var."
  ],
  delalCevap: [
    "tabii, akşam uğrayın.", "\"how are you\" denir.", "ödevini birlikte yaparız.", "kursu cumartesi açıyoruz!", "very good!", "thank you, çok naziksiniz.", "okula kitap kampanyası başlatalım.", "telefonu verin, düzelteyim.", "önce kelime, sonra dizi.", "çocuk çok zeki, merak etmeyin.", "\"welcome\" yazalım.", "yarın veli toplantısı var, bekliyorum."
  ],
  delalNpc: [
    "good morning! günaydın!", "ödevini yaptın mı {ad}?", "how are you? iyi misin?", "yarın quiz var, haberin olsun.", "kelimeleri her gün tekrar et.", "\"cat\" kedi demek. şino bir cat.", "deniz ne güzel bugün, beautiful.", "çocuklar bugün harikaydı.", "see you later!", "kitap okumayı ihmal etme."
,
    "bugünün kelimesi: friend, arkadaş.", "çocuklar, teneffüs bitti!", "\"sea\" deniz demek. bak, şurada!", "english is fun, korkma!", "ödevler cuma günü toplanacak.", "yarın şarkı söyleyeceğiz, hazırlan.", "okuma kitabını unutma.", "sınıf temizliğini birlikte yapalım."
  ],
  anne: [
    "yiğit'imi gördünüz mü? yemeğe gelmedi.", "şino'ya mama aldım, yiğit unutur.", "üşüme evladım, hırkanı al.", "dolma yaptım, akşama gel.", "pazardan domates aldım, pek güzel.", "çayı demledim, buyur otur.", "yiğit'im çok çalışıyo, bi dinlensin.", "evladım, kendine iyi bak.", "komşu kızı da pek akıllı, söyleyeyim.", "telefonu açmıyo bu çocuk!", "yiğit'in fotoğrafını gösteriyim mi?", "aç mısın? börek var.", "şino yine kucağıma yattı."
  ],
  demirDeniz: [
    "oha {ad} gelmiş lan!", "kanka naber, nerdesin amk?", "bi soğuk aç bana da.", "beşiktaş'ım sen çok yaşa!", "kartal gol gol gol!", "harbiden bu sene alırız şampiyonluğu.", "hakem yine bizi soydu amk.", "golf'e dokunan ölür, söylüyom.", "abi denize girek mi, yoksa salak mıyız?", "şu an kimse beni rahatsız etmesin, manzara.", "bu ne sıcak lan, eridim.", "yemin ederim bi daha o kahveye gitmem.", "{ad}, maça geliyon mu yoksa yine mi bahane?", "abi dün gece ne içtik, hiçbi şey hatırlamıyom.", "sınav ne zaman lan, haberim yok.", "kaymakam olmuş bizim yiğit, şaka gibi amk.", "yiğit'e söyleyin makam aracını bi kere de bize versin.", "telefonum yüzde üç, şarjı olan var mı?", "çarşı her yerde!", "kanka gerçekten sıkıldım, bi şeyler yapalım.", "aga bu ayran harbi efsane.", "akşam mangal var, et kimde?", "abi şu martı bana bakıyo, valla bakıyo.", "siktir et ya, boşver.", "oğlum maaş yatmadı yine, ben bittim.", "ciğer yiyesim var, diyarbakır özlettirdi.", "bi tavla atalım mı?", "bu playlist'i kim açtı lan, kapat.", "ben yatıyom kumlara, kimse kaldırmasın.",
    "emre şu sarı kırmızı atkıyı çıkar, sahil bizim.", "emre yine cimbom diye bağırıyo, sustur şunu.", "aga galatasaraylıyla aynı arabaya biniyoz, ayıp bize.", "emre, bu sene de ağlıycan, haberin olsun."
  ],
  ddSohbet: [
    ["bu sene şampiyon beşiktaş.","rüyanda görürsün, cimbom alır.","emre sus, sen azınlıktasın.","azınlık ama şampiyon azınlık amk."], ["emre atkını golf'e bağlama!","bağlıcam, sarı kırmızı yakışır.","siyah beyaz araba bu lan!","beyaz zaten, yarısı benim."], ["derbiye kim gidiyo?","ben giderim ama karşı tribünde.","emre bizimle oturursan dayak yersin.","sizi mi dövcem tek başıma, gelin."],
    ["maç kaçta lan?","dokuzda.","yiğit'i de alalım.","kaymakam şimdi o, gelir mi amk?","gelir gelir, makamla gelir."], ["golf'ün lastiği indi mi?","yok be bi şey olmaz.","geçen sefer de öyle dedin, yolda kaldık.","o başkaydı aga."], ["kartal gol gol gol!","beşiktaş!","bu sene bizim sene.","her sene aynı lafı diyoz amk.","olsun, inanıcaz."], ["emre yine meryem han diyo.","oğlum her gün aynı yer mi?","çayı güzel ama.","tamam tamam gidek."], ["dün gece ne oldu lan?","sorma ya, rezil olduk.","video var mı?","var, sildireceğim.","silme amk, efsane."], ["şu kız sana mı baktı?","bana bakmadı oğlum, martıya baktı.","martı daha yakışıklı zaten.","siktir git."], ["kanka sınav ne zaman?","yarın.","ne?! hassiktir.","şaka şaka, haftaya.","kalbime indirdin lan."], ["denize kim giriyo?","su buz gibi aga.","korkak.","sen gir o zaman.","tamam kimse girmiyo."], ["akşam ne yapıyoz?","mangal.","et kimde?","bende değil.","hep aynı amk, yine tavuk kanadı."], ["kaymakam olunca beni unutursa?","unutmaz, unutursa golf'le kapısına dayanırız.","polis de var ama yanında.","polise de ayran ısmarlarız."], ["benim maaş yatmadı.","benimki de.","kim ısmarlıyo bu akşam?","yiğit ısmarlasın, kaymakam o.","harbi."], ["bu müziği kim açtı?","ben, ne var?","kapat amk, cenaze gibi.","zevksizsin."], ["ciğer yiyesim var.","burda nerden bulcan ciğer?","diyarbakır'a gidek o zaman.","bayramı bekle aga."]
  ],
  eylem: [
    "kira çok, maaş yok!", "zeytin bizim, toprak bizim!", "kıyılar halkındır!", "susmayacağız!", "emekli aç, emekli yorgun!", "doktor istiyoruz!", "sokak hayvanlarına dokunma!", "gençler işsiz, gelecek nerede?", "su hakkımızı istiyoruz!", "çiftçi zararda, sesimizi duyun!", "öğretmen istiyoruz!", "deprem konutu nerede?", "hakkımızı istiyoruz!"
  ],
  eylemKaymakam: [
    "kaymakam bey! sesimizi duyun!", "kaymakamım, valiye iletin!", "kaymakam bey, kira yüzünden evsiz kalcaz!", "kaymakamım, zeytinliği kurtarın!", "kaymakam bey, gelin bi dinleyin bizi!", "kaymakamım, emekliyi unutmayın!"
  ],
  pazarci: [
    "domates domates, taze domates!", "gel gel, kırk liraya iki kilo!", "bal gibi karpuz, kesmece!", "ucuz ucuz, sabah fiyatına!", "abla bak, kiraz şeker gibi!", "tatmadan almayın!", "son kasa, son fiyat!", "zeytin var zeytin, kendi bahçemizden!", "beyaz peynir, ezine peyniri!", "limon limon, suyu bol!"
  ],
  pazarCevap: [
    "buyur abla, {u} şeker gibi.", "sana özel indirim yaptım.", "tart bakalım, bir kilo {u}.", "yanına da bi tane hediye koydum.", "afiyet olsun, yine bekleriz.", "paran olmasa da al, sonra verirsin.", "{u} bugün çok taze geldi."
  ],
  ogretmen: [
    "teneffüs bitiyo çocuklar!", "hoş geldiniz, okulumuza buyurun.", "çocuklar bugün çok yaramaz.", "veli toplantısı cuma günü.", "kantine dikkat, şekerli şeyler çok.", "okula kütüphane lazım."
  ],
  ogretmenDelal: [
    "delal hoca, ingilizce dersine geç kalma!", "hocam, nöbet sende bugün.", "delal hoca, çocuklar seni çok seviyo.", "hocam, çay demlendi, öğretmenler odasına gel.", "delal hoca, ingilizce şarkıyı çocuklara öğret."
  ],
  emre: [
    "meryem hana gidek mi?", "abi meryem hana gidek mi ya?", "hadi meryem hana gidelim, çay içeriz.", "meryem han kapanmadan gidek.", "kimse meryem hana gelmiyo mu?", "ben gidiyom meryem hana, gelen var mı?", "napıyonuz lan, sıkıldım.", "bu akşam ne yapıyoz?", "golf'le bi tur atalım mı?", "kaymakam bey de gelsin meryem hana.", "yeni piercing yaptırdım, nasıl?", "hava güzel ha bugün.", "demir, deniz, hadi kalkın artık.",
    "abi beni bekleyin, sigara alıp geliyom.", "kanka bu piercing iltihap kaptı galiba, bak bi.", "meryem hana gidek dedim, kimse dinlemiyo amk.", "oha şu golf'e bak, pırıl pırıl.", "ben bu akşam erken yatıcam yemin ederim. (yatmayacak)", "beşiktaş maçını meryem handa izleyek.", "kanka şu kıyafetim nasıl, sokak stili?", "abi bi dakika susun, şarkı çalıyo.",
    "cimbom! cimbom! cimbom!", "avrupa fatihi kim lan? galatasaray!", "siz beşiktaşlılar bize bakıp öğrenin amk.", "atkımı kimse ellemesin, uğurlu bu.", "rams park'a gidek bi maça, görün atmosferi.", "sarı kırmızı en güzel renk, tartışmam.", "kanka şampiyonluk sayısını say bakalım, bizimkine yetişin önce.", "ultraslan geliyo!"
  ],
  ddSor: [
    "maç kaçta?", "golf'ü bi verin, bi tur atayım.", "bu sene şampiyon kim?", "ne yapıyonuz burda?", "denize girdiniz mi?", "akşama ne yapıyoz?", "kartal nasıl gidiyo?", "atkıyı nerden aldınız?"
  ],
  ddCevap: [
    "dokuzda, kahvede izliyoz.", "al anahtarı, çizdirme ama.", "beşiktaş tabii, soru mu bu.", "takılıyoz işte, gel sen de.", "su buz gibi, girmedik.", "sahilde mangal yakalım.", "gol gol gol!", "çarşı'dan aldık, uğurlu.", "{ad}, sen de gel maça.",
    "siktir git kanka, golf bize lazım.", "al anahtarı ama bi çizik görürsem ölürsün.", "kahvede izliyoz, gel.", "oha sen de mi buradaydın?", "hadi otur bi şeyler iç.", "kaymakam bey bizi unutmasın."
  ],
  demirDeniz2: [
    
  ],
  ingKelime: [
    "apple = elma", "sea = deniz", "cat = kedi", "friend = arkadaş", "school = okul", "beautiful = güzel", "tea = çay", "village = köy", "olive = zeytin", "sunset = gün batımı", "market = pazar", "teacher = öğretmen", "happy = mutlu", "bread = ekmek", "rain = yağmur", "star = yıldız", "bird = kuş", "road = yol", "dream = hayal", "home = ev"
  ],
  delalDersVer: [
    "çocuklar, bugün renkleri öğreniyoruz: red, blue, green!", "repeat after me: good morning!", "\"apple\" ne demek? elma! very good!", "herkes defterini açsın, quiz var!", "şarkı söylüyoruz: head, shoulders, knees and toes!", "\"cat\" ne demek? şino! yani kedi.", "bugün ödev yok, enjoy!", "\"how are you?\" diye sorunca ne denir?"
  ],
  cocukIng: [
    "hello teacher!", "ay em fayn tenk yu!", "hocam ödevi unuttum...", "red! blue! green!", "elma! apple!", "yes teacher!", "hocam teneffüs ne zaman?", "şino kedi, cat!"
  ],
  arkadasBirbirine: [
    "{o}! kartal gol gol gol!", "{o}, golf'ün anahtarı sende mi?", "{o} maç kaçta lan?", "beşiktaş'ım sen çok yaşa, değil mi {o}?", "{o}, sahile gidiyoz, gel!", "{o}, bi ayran ısmarla da görelim.", "{o}, atkını unutma bu akşam.", "{o}, yiğit kaymakam olmuş, duydun mu?",
    "{o} lan nerdesin amk, saatlerdir bekliyoz!", "{o}, golf'ü çizdirirsen ölürsün.", "{o}! meryem hana gidek mi?", "{o} kanka bi ayran aç bana.", "{o}, dün gece neydi o hal?"
  ],
  arkadasCevap: [
    "çarşı geliyo!", "kartal!", "anahtar bende kanka.", "dokuzda başlıyo!", "geliyom geliyom.", "bu sene bizim sene!", "beşiktaş!",
    "geldim geldim, bağırma amk.", "yolda kaldım lan.", "çizdirmedim, yemin ederim.", "meryem han kapalı aga.", "ayran bitti, kola var.", "sus, hatırlatma."
  ],
  ekipKarsilar: [
    "{ad} geldi! yer açın!", "ooo {ad}! ayran soğuk, al bi tane.", "{ad}, maç başlamadan geldin, aferin.", "kanka nerdesin, golf'ü yıkadık.", "{ad}! kartal gol gol gol!",
    "oha {ad} gelmiş! yer açın amk.", "{ad} lan nerdesin, bitti mangal.", "{ad}, otur bi soğuk iç.", "kanka {ad} geldi, şimdi muhabbet başlar."
  ],
  selamArkadas: [
    "beşiktaşlı mısın {evlat}? maşallah.", "atkın nerde, maç var bu akşam!", "golf'ünüz pek temiz, kim yıkadı?", "sizin ekip yine sahilde mi takılıyo?", "çarşı geliyo diye bağırmayın gece.", "kaymakam bey'in arkadaşları siz misiniz?", "beyaz golf sizin mi? park yasak oraya ha!"
  ],
  doruk: [
    "naber kanka, emre burda mı? onsuz muhabbet yavan amk.", "{ad}, bi soğuk ver bana.", "emre yine konuşuyo mu? susmaz bu adam ama seviyoz.", "demir yine saçını mı yaptırmadın oğlum?", "deniz, o ceketi kim seçti lan sana?", "ben gidiyom yarım saate, sonra yine gelirim.", "abi bu sahil bizim, kimse karışmasın.", "şu golf'ü bi gün ben kullanıcam, söz.", "kanka bu ayran ılık, kim açtı?", "emre'yle fotoğraf çekilcez, o yine gözünü kapatcak.", "{ad}, sen de beşiktaşçıların arasında mı kaldın? cimbom gel buraya.", "ultraslan, gel bi tur atalım.", "emre olmasa bu ekip çekilmez valla.", "oğlum bu manzarada sigara bile içilmez, o kadar güzel."
  ],
  emreDorukLaf: [
    "{o}, gel lan buraya kanka, demirle deniz'e sataşalım.", "{o} yine mi geç kaldın amk, alıştık.", "{o}, cimbom akşam oynuyo, yanımda izle.", "{o}, o bere ne lan, yine mi annen aldı?", "{o}, sensiz meryem han olmaz, kalk gidiyoz.", "{o} kanka, beşiktaşlıları bi sinir edelim.", "{o}, şu ayranı bitirme, bana da kalsın."
  ],
  ekipSohbet: [
    ["emre: doruk, sen olmasan bu ekipte çekilmez kimse.","doruk: biliyom kanka, sen de fena değilsin.","emre: şu demirle deniz'e laf sokalım mı?","doruk: işte buna varım.","demir: ne fısıldaşıyonuz lan?"], ["doruk: deniz, o ceket ne lan, babandan mı kaldı?","emre: hahaha doruk bugün yine formunda.","deniz: ikiniz bi olunca çekilmiyosunuz amk.","doruk: ekip ruhu kanka.","emre: cimbom ruhu."], ["emre: demir, saçın kıvırcık mı yoksa elektrik mi çarptı?","doruk: ahahah valla elektrik.","demir: ikiniz de siktirin gidin.","emre: doruk, çak.","doruk: çak kanka."], ["doruk: emre, aynı takımı tutmak güzel be.","emre: cimbom bizi birleştiriyo kanka.","doruk: beşiktaşlıları ezelim mi?","demir: iki galatasaraylı bi olmuş amk.","deniz: bunlar hep böyle."], ["emre: demir, golf'ü bize ver, deniz'i yolda bırakalım.","doruk: hahaha aynen, deniz yürüsün.","deniz: kardeşim ben ne yaptım size?","emre: hiç, eğlence olsun diye."], ["deniz: beşiktaş bu sene şampiyon.","emre: hahaha rüyanda.","doruk: emre haklı, uyan deniz.","emre: doruk kanka, bi gün de sen bana hak ver, hep veriyon zaten.","demir: ikiniz aynı ayarsınız amk."], ["doruk: kim ısmarlıyo bu akşam?","emre: demir.","doruk: kesinlikle demir.","demir: ne alaka lan?","deniz: haklılar kanka, sen ısmarla."], ["emre: doruk, sen niye hep siyah giyiyon?","doruk: tarzım kanka, senin o gri kapüşonlu gibi.","emre: benimki sokak stili.","doruk: benimki de sahil stili, ahahah.","demir: moda programı mı burası lan?"], ["doruk: meryem hana kim gidiyo?","emre: ben gidiyom, sen de geliyon.","doruk: tamam ama çaylar senden.","emre: geçen sefer de bendendi amk.","doruk: bu sefer de senden kanka."], ["emre: doruk, dün gece niye aramadın?","doruk: telefon kapandı kanka.","emre: yalan söyleme, uyudun.","doruk: tamam uyudum, ne var.","deniz: bunlar evli gibi lan."], ["doruk: deniz, atkın siyah-beyaz, cenaze gibi lan.","emre: hahaha doruk yine konuştu.","deniz: sarı-kırmızı da ketçap-mayonez amk.","doruk: emre, buna laf yetiştir.","emre: sen yetiştir kanka, ben gülüyom."]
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

// ===================== DİYARBAKIR (idk-dy): şiveli türkçe + ara ara kürtçe (parantezde türkçesi) =====================
// yaşlılar ağır şiveli, gençler hafif. karikatür yok: sıcak, misafirperver, esprili.
Object.assign(window.SOZLER, {
  selamHerkes: [
    'bi xêr hatî! (hoş geldin) gel otur heyran.', 'abe {ad}, nereye böyle?', 'lo yeğen, bı çay içmeden gitme ha!', 'hoş geldin bıra, kimlerdensen?',
    'çawa yî? (nasılsın) iyisen inşallah.', 'kurban olim, aç mısan? ciğerci şurda.', 'heyran, bu sıcaxta neyniyirsen sokaxta?', 'ezbenim, bi otur soluklan.',
    'selamünaleyküm, gözün aydın.', 'xêr e? (hayırdır) telaşlı gidirsen.', 'gel gel, çay taze demlendi.', 'abe bu şehir senin, rahat ol.',
    '{ad} {evlat}, annen nasıl?', 'hele bax, misafir gelmiş!', 'ha bıra, yolun açık olsun.', 'kekê, meydana mı gidirsen?'],
  selamKaymakam: [
    'kaymakam bey, bi xêr hatî! (hoş geldin)', 'kurban olim kaymakamım, bı çay iç bizimle.', 'kaymakam bey, ezbenim, sokağın lambası yanmır.',
    'aa kaymakamım! gözümüz aydın.', 'kaymakam bey, suriçi sana emanet.', 'kaymakamım, bizim mahalleye de bi uğra.', 'abe kaymakam bey, dilekçem var, bi bax.',
    'destê te sax be (eline sağlık) kaymakamım, yol güzel oldu.', 'kaymakam bey, ciğer benden, hayır deme!', 'kaymakamım, ser çava! (başım üstüne)'],
  oyuncuCevap: ['spas! (sağ ol)', 'sağ ol heyran.', 'ez baş im (iyiyim), sen nasılsan?', 'eyvallah bıra.', 'sağ olasın.', 'başım üstüne.'],
  kaymakamCevap: ['sağ olun, eksik olmayın.', 'spas! (sağ ol) bi uğrarım.', 'not aldım, halledecıx.', 'sizin için buradayıx.', 'eyvallah, hayırlı günler.'],
  sinoyaLaf: ['wey, bu pısıka bax! (kediye bak)', 'kimin bu pısık, heyran? çok güzel.', 'abe kedin de misafir, ona da bı ciğer verek.', 'pısıkın gözleri ne güzel lo!', 'bu kedi diyarbakırlı değil, belli!'],
  pazarci: ['karpuz bal gibi bıra! kesmezsem para vermesen!', 'domates tarladan yeni geldi heyran.', 'gel abla gel, isot taze!', 'kurban olim, bi tadına bax.', 'peynir köyden, otlu peynir!', 'ucuz ucuz, gel bıra!'],
  pazarCevap: ['al heyran, {u} senin olsun.', 'en iyisinden seçtim, ezbenim.', '{u} taze, yarın yine gel!', 'bereketli olsun, spas! (sağ ol)'],
  cocuk: ['ebe sensen!', 'abe yakalayamadın!', 'top bizde, top bizde!', 'dur dur, oyun bozma lo!', 'heval, gel sen de oyna! (arkadaş)'],
  sohbetler: [
    ['hava ne sıcax heyran.', 'ağustos daha gelmedi bıra, dur hele.'], ['karpuzlar bu sene büyük.', 'bı tanesini iki kişi taşıyırıx!'],
    ['oğlan okulu bitirdi mi?', 'bitirdi, şimdi iş arıyır, dua et.'], ['akşam düğün var, gelirsen?', 'gelirem, halaya da durarım!'],
    ['ciğerciye gittin mi bugün?', 'sabah altıda oradaydım lo!'], ['amed spor nasıl?', 'bu sene çıxarıx inşallah!'],
    ['çay tazelenmiş mi?', 'tazelenmiş, iç kurban olim.'], ['güvercinler uçtu mu?', 'uçtu, ikisi dönmedi daha.'],
    ['dengbêj akşam okuyacax mı?', 'okur, kılamı da uzun!'], ['hevsel\'e indin mi?', 'indim, dicle ne güzel aqıyır.'],
    ['tavla oynayax mı?', 'oynayax ama yenilirsen kızmayacaxsan!'], ['ezbenim, şeker ver.', 'al, çayın acı olmasın.']],
  sino: ['miyav.', 'burası çok sıcak.', 'ciğer kokusu mu bu?', 'bazalt taşlar sıcak, patim yanıyor.', 'mrr.', 'surların üstüne çıkalım mı?'],
  cayci: ['buyur heyran, çay taze.', 'ince belli, şekerin yanında.', 'tavşan kanı mı istirsen, açık mı?', 'bı çay daha getirim mi kurban olim?', 'çay benden, para isteme!'],
  cigerIste: ['bi şiş ciğer usta!', 'üç şiş, bol soğanlı.', 'usta, lavaşa sar.', 'pul biber de olsun abe.'],
  cigerci: ['buyur heyran, sıcax sıcax!', 'bi şiş daha ye, zayıfsan!', 'soğan maydanoz yanında, afiyet olsun.', 'sabahın köründe ciğer, diyarbakır usulü!', 'kurban olim, ye ye, para sonra.']
});
