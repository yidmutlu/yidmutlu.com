// Her mesleğin farklı günleri. Aynı mesleğe her girişte sıradaki gün gelir. Yeni senaryo = ilgili listeye bir kayıt.
// Dil kuralı: 7 yaşındaki çocuk tek okuyuşta anlasın. Kısa cümle, günlük kelime. bas = ne oldu, hik = ne yapacaksın, nas = nereye dokunacaksın.
const GUN={
hakim:[
 {bas:'Bu bisiklet kimin?',hik:'Ayşe “benim” diyor, Kerem de “benim” diyor. Önce ikisini dinle. Sonra bisikleti kime vereceğini söyle.',giris:'Soru işaretlerine dokun. Bakalım kim ne diyor?',nesne:'bisiklet',
  D:[['Ayşe’yi dinle','Ayşe: “Bu bisikleti bana dedem aldı. Sonra kayboldu.”'],['Kerem’i dinle','Kerem: “Ben onu pazarda bir adamdan aldım. Bütün paramı verdim.”'],['Kâğıda bak','Bu, bisikletin alındığı gün verilen kâğıt. Üstünde Ayşe’nin dedesinin adı var.'],['Bisiklete bak','Bisikletin numarası kâğıttaki numarayla aynı.'],['Komşuyu dinle','Komşu: “Kerem doğru söylüyor. Parayı verdiğini gördüm.”']],
  K:[['Ayşe’ye ver','Ayşe bisikletini aldı. Kerem üzüldü, çünkü parası gitti.',1,-1],['Kerem’e ver','Bisiklet Kerem’de kaldı. Ayşe üzüldü, çünkü bisikleti ona dedesi almıştı.',-1,1],['Ayşe’ye ver, Kerem de parasını geri alsın','Ayşe bisikletini aldı. Kerem’e satan adam bulunacak, parayı geri verecek. İkisi de sevindi.',1,1]]},
 {bas:'Pamuk kimde kalsın?',hik:'Pamuk bir köpek. Ece de onu istiyor, Emre de. Önce ikisini dinle. Sonra Pamuk’un kimde kalacağını söyle.',giris:'Soru işaretlerine dokun. Bakalım kim ne diyor?',nesne:'kopek',
  D:[['Ece’yi dinle','Ece: “Pamuk benim köpeğim. İki ay önce kaçtı. Onu her gün aradım.”'],['Emre’yi dinle','Emre: “Onu sokakta buldum. Hastaydı. Ona ben baktım.”'],['Kâğıda bak','Kâğıtta “Pamuk’un sahibi Ece” yazıyor.'],['Pamuk’a bak','Pamuk Ece’yi görünce kuyruğunu sallıyor. Emre’yi de seviyor.'],['Veterineri dinle','Hayvan doktoru: “Emre onu her hafta bana getirdi. İlaçlarını da o aldı.”']],
  K:[['Ece’ye ver','Pamuk evine döndü. Emre üzüldü, çünkü onu çok özleyecek.',1,-1],['Emre’ye ver','Pamuk Emre’de kaldı. Ece üzüldü, çünkü Pamuk onun köpeğiydi.',-1,1],['Ece’ye ver, Emre de onu görmeye gelsin','Pamuk evine döndü. Emre her hafta gelip onu gezdirecek. İkisi de sevindi.',1,1]]},
 {bas:'Camı kim kırdı?',hik:'Dükkânın camı kırıldı. Hasan Bey “Defne kırdı” diyor. Doğru mu? Herkesi dinle, sonra kararını söyle.',giris:'Soru işaretlerine dokun. Bakalım ne olmuş?',nesne:'cam',
  D:[['Hasan Bey’i dinle','Hasan Bey: “Camım kırıldı. Defne orada top oynuyordu. O kırdı!”'],['Defne’yi dinle','Defne: “Top oynuyordum ama topum cama değmedi.”'],['Fotoğrafa bak','Fotoğrafta cam kırık. Ama top hâlâ Defne’nin elinde.'],['Cama bak','Kırık camların içinde kocaman bir ağaç dalı var.'],['Fırıncıyı dinle','Fırıncı: “Çok rüzgâr vardı. Bir dalın kırıldığını duydum.”']],
  K:[['Defne kırdı, parasını ödesin','Defne üzüldü, çünkü camı o kırmamıştı. Dalı rüzgâr düşürmüştü.',1,-1],['Defne kırmadı','Doğru, camı rüzgârın düşürdüğü dal kırmış. Hasan Bey yeni camın parasını kendisi ödeyecek.',-1,1],['Defne kırmadı, yeni camı birlikte takalım','Doğru, camı rüzgârın düşürdüğü dal kırmış. Hasan Bey Defne’den özür diledi. Komşular camı birlikte taktı.',1,1]]},
 {bas:'Ağaç kesilsin mi?',hik:'Nuri amca “kesilsin” diyor. Sevim teyze “kesilmesin” diyor. Önce ikisini dinle. Sonra ağaca ne olacağını söyle.',giris:'Soru işaretlerine dokun. Bakalım kim ne diyor?',nesne:'agac',
  D:[['Nuri amcayı dinle','Nuri amca: “Ağaç bahçeme gölge yapıyor. Domateslerim güneş görmüyor.”'],['Sevim teyzeyi dinle','Sevim teyze: “Bu ağacı ben diktim. Kesilirse çok üzülürüm.”'],['Kâğıda bak','Kâğıtta “Bu ağaç Sevim teyzenin” yazıyor.'],['Ağaca bak','Gölgeyi bütün ağaç yapmıyor. Yalnız iki dal yapıyor.'],['Bahçıvanı dinle','Bahçıvan: “İki dalı kesersek ağaca bir şey olmaz.”']],
  K:[['Ağacı kesin','Ağaç kesildi. Domatesler güneş gördü. Ama Sevim teyze çok üzüldü.',1,-1],['Ağaca dokunmayın','Ağaç yerinde kaldı. Ama domatesler yine gölgede. Nuri amca üzüldü.',-1,1],['Yalnız iki dalı kesin','Ağaç yerinde kaldı, domatesler de güneş gördü. İkisi de sevindi.',1,1]]},
 {bas:'Bu resmi kim çizdi?',hik:'Bir resim ödül kazandı. Zeynep “ben çizdim” diyor, Arda da “ben çizdim” diyor. İkisini dinle, sonra ödülü kime vereceğini söyle.',giris:'Soru işaretlerine dokun. Bakalım kim ne diyor?',nesne:'resim',
  D:[['Zeynep’i dinle','Zeynep: “Resmi ben çizdim. Masada unuttum. Arda altına kendi adını yazmış.”'],['Arda’yı dinle','Arda “ben çizdim” diyor. Nasıl çizdiğini sorunca susuyor.'],['Deftere bak','Zeynep’in defterinde aynı resimden üç tane daha var.'],['Resme bak','Arda’nın adının altında silinmiş bir yazı var: “Zey...”'],['Öğretmeni dinle','Öğretmen: “Zeynep’i bu resmi çizerken gördüm.”']],
  K:[['Ödülü Zeynep’e ver','Zeynep ödülünü aldı. Arda üzgün üzgün eve gitti.',1,-1],['Ödülü Arda’ya ver','Ödül Arda’da kaldı. Zeynep üzüldü, çünkü resmi o çizmişti.',-1,1],['Ödülü Zeynep’e ver, Arda özür dilesin','Zeynep ödülünü aldı. Arda özür diledi. Bir dahaki resmi birlikte çizecekler.',1,1]]}],

buyukelci:[
 {bas:'İki ülke kavga ediyor.',hik:'Kuzey ve Güney iki komşu ülke. Aralarında bir nehir var. İkisi de suyu kendine istiyor. Onları barıştır.',A:['Kuzey','#2f6f8f'],B:['Güney','#7a8f35'],iyi:'Barıştılar! Artık nehri paylaşıyorlar. İkisine de su yetiyor.',
  T:[['İki ülke birbirine kızgın. Önce kimle konuşalım?',[['Yalnız Kuzey’le','Kuzey sevindi. Güney “Beni neden çağırmadın?” dedi.'],['Yalnız Güney’le','Güney sevindi. Kuzey “Beni neden çağırmadın?” dedi.'],['İkisiyle birlikte','İkisi de geldi. Şimdi konuşabilirler.']]],
   ['Kuzey: “Biz suyu biriktirmek istiyoruz.” Ne diyelim?',[['Suyun hepsi senin olsun','Güney kızdı: “Bizim tarlalarımız kurur!”'],['Hiç su biriktirme','Kuzey kızdı: “Bize de su lazım!”'],['Kışın biriktir, yazın Güney’e de ver','İkisi de bunu sevdi.']]],
   ['Güney: “Ya yazın bize su vermezlerse?” Ne diyelim?',[['Söz verdiler, yeter','Güney’in içi rahat etmedi.'],['Sözünü tutmayan para ödesin','Güney’in içi rahatladı. Kuzey biraz bozuldu.'],['Suya birlikte bakın','İkisi de bunu sevdi.']]],
   'Nehre birlikte köprü yapsınlar']},
 {bas:'İki ülke aynı heykeli istiyor.',hik:'Heykel Dağ ülkesinde bulundu. Ama yüz yıldır Kıyı ülkesinde duruyor. İkisi de “bizim” diyor. Onları barıştır.',A:['Dağ','#7d5a8c'],B:['Kıyı','#2f7f7a'],iyi:'Barıştılar! Heykel altı ay Dağ’da, altı ay Kıyı’da duracak. Herkes onu görebilecek.',
  T:[['İki ülke birbirine kızgın. Önce kimle konuşalım?',[['Yalnız Dağ’la','Dağ sevindi. Kıyı “Beni de dinle” dedi.'],['Yalnız Kıyı’yla','Kıyı sevindi. Dağ “Beni de dinle” dedi.'],['İkisiyle birlikte','İkisi de geldi. Şimdi konuşabilirler.']]],
   ['Dağ: “Heykeli bizim dedelerimiz yaptı. Geri verin.” Ne diyelim?',[['Heykel Dağ’ın olsun','Kıyı kızdı: “Ona yüz yıl biz baktık!”'],['Heykel Kıyı’da kalsın','Dağ kızdı: “Onu biz yaptık!”'],['Sırayla ikinizde dursun','İkisi de bunu sevdi.']]],
   ['Kıyı: “Ya yolda kırılırsa?” Ne diyelim?',[['Bir şey olmaz','Kıyı’nın içi rahat etmedi.'],['Kırılırsa Dağ para ödesin','Kıyı’nın içi rahatladı. Dağ biraz bozuldu.'],['Birlikte, dikkatle taşıyın','İkisi de bunu sevdi.']]],
   'Heykelin aynısından bir tane daha yapsınlar']},
 {bas:'Denizde balık azaldı.',hik:'Ada ve Liman aynı denizde balık tutuyor. Balıklar azalınca kavga ettiler. Onları barıştır.',A:['Ada','#2f7f7a'],B:['Liman','#b06a2c'],iyi:'Barıştılar! Balıklar yavru yaparken kimse balık tutmayacak. Bir yıl sonra deniz yine balıkla doldu.',
  T:[['Balıkçılar bağırıyor. Önce kimle konuşalım?',[['Yalnız Ada’yla','Ada sevindi. Liman “Beni de dinle” dedi.'],['Yalnız Liman’la','Liman sevindi. Ada “Beni de dinle” dedi.'],['İkisiyle birlikte','İkisi de geldi. Şimdi konuşabilirler.']]],
   ['Ada: “Bizim başka yiyeceğimiz yok, balık tutmalıyız.” Ne diyelim?',[['Denizde yalnız sen balık tut','Liman kızdı: “Biz ne yiyeceğiz?”'],['Sen hiç balık tutma','Ada kızdı: “Biz ne yiyeceğiz?”'],['Balıklar yavru yaparken ikiniz de durun','İkisi de bunu sevdi.']]],
   ['Liman: “Ya gece gizlice balık tutarlarsa?” Ne diyelim?',[['Tutmazlar, merak etme','Liman’ın içi rahat etmedi.'],['Tutan para ödesin','Liman’ın içi rahatladı. Ada biraz bozuldu.'],['Denize birlikte bakın','İkisi de bunu sevdi.']]],
   'Birlikte bir balık bayramı yapsınlar']},
 {bas:'Tren nereden geçsin?',hik:'Doğu ve Batı arasına tren yolu yapılacak. İkisi de treni kendine istiyor. Onları barıştır.',A:['Doğu','#a8483c'],B:['Batı','#3d5fa8'],iyi:'Barıştılar! Tren iki ülkede de duruyor. İnsanlar artık birbirine kolayca gidiyor.',
  T:[['İkisi de “tren bizden geçsin” diyor. Önce ne yapalım?',[['Doğu’nun resmine bakalım','Doğu sevindi. Batı “Benimkine de bak” dedi.'],['Batı’nın resmine bakalım','Batı sevindi. Doğu “Benimkine de bak” dedi.'],['İki resme birlikte bakalım','İki yol birbirine çok benziyormuş!']]],
   ['Doğu: “Tren bizim şehirlerimizde dursun.” Ne diyelim?',[['Yalnız Doğu’da dursun','Batı kızdı: “Biz nasıl bineceğiz?”'],['Doğu’da hiç durmasın','Doğu kızdı: “Biz nasıl bineceğiz?”'],['İkinizde de dursun','İkisi de bunu sevdi.']]],
   ['Batı: “Bilet parasını kim alacak?” Ne diyelim?',[['Sonra konuşuruz','Batı’nın içi rahat etmedi.'],['Hepsini Batı alsın','Batı sevindi. Doğu biraz bozuldu.'],['Yarısını sen al, yarısını Doğu','İkisi de bunu sevdi.']]],
   'İlk trene çocuklar binsin']},
 {bas:'Hava çok kirli.',hik:'Çelik ülkesinde fabrikalar var. Dumanı Orman ülkesine gidiyor. Orman’daki çocuklar öksürüyor. İki ülkeyi barıştır.',A:['Çelik','#5d6478'],B:['Orman','#467049'],iyi:'Barıştılar! Duman azaldı, hava temizlendi. Çocuklar yine dışarıda oynuyor.',
  T:[['İki ülke birbirine kızgın. Önce kimle konuşalım?',[['Yalnız Çelik’le','Çelik sevindi. Orman “Hasta olan biziz!” dedi.'],['Yalnız Orman’la','Orman sevindi. Çelik “Beni de dinle” dedi.'],['İkisiyle birlikte','İkisi de geldi. Öksüren çocukları birlikte gördüler.']]],
   ['Çelik: “Fabrika kapanırsa insanlar işsiz kalır.” Ne diyelim?',[['Fabrika böyle çalışsın','Orman kızdı: “Çocuklarımız öksürüyor!”'],['Fabrikayı kapat','Çelik kızdı: “İnsanlar nerede çalışacak?”'],['Fabrika çalışsın ama dumanı temizlesin','İkisi de bunu sevdi.']]],
   ['Orman: “Havanın temiz olduğunu nereden bileceğiz?” Ne diyelim?',[['Çelik size söyler','Orman’ın içi rahat etmedi.'],['Duman çıkarsa Çelik para ödesin','Orman’ın içi rahatladı. Çelik biraz bozuldu.'],['Havaya birlikte bakın','İkisi de bunu sevdi.']]],
   'Birlikte ağaç diksinler']}],

kaymakam:[
 {tip:'kar',ilk:'Kar aracı önce hangi köye gitsin?',olay:['Telefon çaldı: “Son köyün yolunu kürekle biz açalım mı?”','Olur, ama dikkatli olun','Köylüler kürekle yolu açmaya başladı.','Hayır, yol kaygan','“Yol kaygan, düşersiniz. Bekleyin” dedin.'],son:['Üç köyün de yolu açıldı.','Köylüler de sana yardım etti.','Kimse kayıp düşmedi.'],
  K:[['Yukarı köy','Hastanın ilacı bitti','ilac',['İlaç hemen geldi.','İlaç öğlen geldi.','İlaç akşam geldi. Hasta çok bekledi ama şimdi iyi.']],['Dere köy','Çocuklar okula gidemiyor','okul',['Çocuklar ilk derse yetişti.','Çocuklar öğleden sonra okula gitti.','Çocuklar bugün okula gidemedi, yarın gidecek.']],['Çam köy','Hayvanlar aç','yem',['Hayvanlar sabah karnını doyurdu.','Hayvanlar öğlen karnını doyurdu.','Hayvanlar akşama kadar aç kaldı, sonra karnını doyurdu.']]]},
 {tip:'sel',bas:'Çok yağmur yağdı.',hik:'Üç köyün yolu çamur oldu. Çamuru temizleyen bir tane araç var. Araç önce hangi köye gitsin, sen söyle.',ilk:'Araç önce hangi köye gitsin?',olay:['Telefon çaldı: “Son köye biz de yardım edelim mi?”','Olur, ama suya yaklaşmayın','Gençler yardım etmeye başladı.','Hayır, su yükselebilir','“Su yükselebilir. Uzak durun” dedin.'],son:['Üç köyün de yolu temizlendi.','Gençler de sana yardım etti.','Kimse suya yaklaşmadı.'],
  K:[['Değirmen','Köprü sallanıyor','kopru',['Köprü hemen onarıldı.','Köprü öğlen onarıldı.','Köprü akşam onarıldı. O zamana kadar kimse geçemedi.']],['Ova köy','Evlere su girdi','ev',['Evlerdeki su hemen boşaltıldı.','Evlerdeki su öğlen boşaltıldı.','Evlerdeki su akşam boşaltıldı. Aileler okulda bekledi.']],['Taş köy','İçecek su yok','su',['Temiz su sabah geldi.','Temiz su öğlen geldi.','Temiz su akşam geldi. Komşu köy biraz su verdi.']]]},
 {tip:'yaz',bas:'Hava çok sıcak.',hik:'Üç köyün suyu bitti. Su taşıyan bir tane araç var. Araç önce hangi köye gitsin, sen söyle.',ilk:'Su aracı önce hangi köye gitsin?',olay:['Telefon çaldı: “Son köye traktörle su götürelim mi?”','Olur, ama yavaş gidin','Traktöre su bidonları kondu.','Hayır, yol bozuk','“Yol bozuk. Aracı bekleyin” dedin.'],son:['Üç köye de su geldi.','Traktör de sana yardım etti.','Kimse bozuk yolda kaza yapmadı.'],
  K:[['Kavak köy','Hastaların suyu yok','ilac',['Hastalar sabah suya kavuştu.','Hastalar öğlen suya kavuştu.','Hastalar akşama kadar bekledi. Şimdi iyiler.']],['Bağ köy','Fidanlar kuruyor','fidan',['Bütün fidanlar kurtuldu.','Fidanların çoğu kurtuldu.','Bazı fidanlar kurudu. Yenileri dikilecek.']],['Yayla','Koyunlar susadı','koyun',['Koyunlar sabah su içti.','Koyunlar öğlen su içti.','Koyunlar akşama kadar gölgede bekledi, sonra su içti.']]]},
 {tip:'firtina',bas:'Fırtına çıktı, ışıklar söndü.',hik:'Üç köyün elektriği kesildi. Elektriği onaran bir tane ekip var. Ekip önce hangi köye gitsin, sen söyle.',ilk:'Ekip önce hangi köye gitsin?',olay:['Öğretmen aradı: “Okulda elektrik yapan bir makine var. Son köye verelim mi?”','Olur, götürün','Makine son köye doğru yola çıktı.','Hayır, okulda kalsın','“Okulda kalsın. Karanlıktan korkan oraya gelir” dedin.'],son:['Üç köyün de ışıkları yandı.','Öğretmenin makinesi de işe yaradı.','Okulun ışığı bütün gece yandı.'],
  K:[['Göl köy','Hastanın cihazı durabilir','ilac',['Hastanın cihazı hiç durmadı.','Cihaz öğlene kadar pille çalıştı.','Hasta hastaneye götürüldü. Şimdi iyi.']],['Kaya köy','Okul karanlık','okul',['Okulun ışıkları hemen yandı.','Okulun ışıkları öğlen yandı.','Çocuklar bugün eve erken gitti.']],['Sütlüce','Sütler bozulacak','sut',['Hiç süt bozulmadı.','Sütlerin çoğu bozulmadı.','Köylüler süt bozulmasın diye peynir yaptı.']]]},
 {tip:'senlik',bas:'Bugün tiyatro var!',hik:'Üç köyün çocukları tiyatroya gelmek istiyor. Ama bir tane otobüs var. Otobüs önce hangi köye gitsin, sen söyle.',ilk:'Otobüs önce hangi köye gitsin?',olay:['Oyuncular sordu: “Son gelen çocuklar için bir daha oynayalım mı?”','Olur, çok güzel olur','Oyuncular bir daha oynayacak.','Hayır, yoruldunuz','Oyuncular dinlenmeye gitti.'],son:['Üç köyün çocukları da geldi.','Oyuncular bir daha oynadı.','Oyuncular dinlendi, sonra çocuklarla fotoğraf çekildi.'],
  K:[['Uzun köy','En uzak köy','okul',['Erken geldiler, en öne oturdular.','Öğlen geldiler, oyunu izlediler.','Geç geldiler, oyunun sonunu izlediler.']],['Pınar','Hiç tiyatro görmediler','maske',['İlk kez tiyatro izlediler, çok sevdiler.','Öğlen geldiler, çok güldüler.','Geç geldiler ama çok alkışladılar.']],['Ceviz köy','60 çocuk bekliyor','okul',['60 çocuk şarkı söyleyerek geldi.','60 çocuk öğlen geldi.','60 çocuk akşam geldi, bahçede oynadı.']]]}],

doktor:[
 {h:['deniz','ayse','murat']},
 {h:['can','ela','kaan']},
 {h:['fatma','yusuf','elvan']},
 {h:['ela','deniz','ipek']},
 {h:['yusuf','can','bora']}],

mimar:[
 {tip:'kat',ad:['Kütüphane','Okul','Müze'],kat:5},
 {tip:'ruzgar',ad:['Hastane','Tiyatro','Spor salonu'],kat:5,bas:'Bugün rüzgâr var.',hik:'Yine beş katlı bir bina yapacaksın. Ama rüzgâr katları yana itiyor.',nas:'Bayrağa bak. Rüzgâr katı bayrağın uçtuğu yana iter. Sen katı biraz öbür yanda bırak.'},
 {tip:'ev',bas:'Bir aileye ev yap.',hik:'Anne, baba ve iki çocuk senden ev istiyor. Duvarını, çatısını, kapısını, bahçesini sen seç.',nas:'Aşağıda düğmeler var. Beğendiğine dokun.'},
 {tip:'kule',ad:['Gözlemevi','Saat kulesi','Deniz feneri'],kat:6,bas:'Çok yüksek bir kule yap.',hik:'Kulenin altı katı var. Katları üst üste koy. Yukarı çıktıkça katlar küçülür.'},
 {tip:'kopru',ad:['Taş köprü','Kırmızı köprü','Mavi köprü'],kat:5,bas:'Nehrin üstüne köprü yap.',hik:'Çocuklar okula gidemiyor, çünkü arada nehir var. Köprünün beş parçasını yerine koy.',nas:'Parça boşluğun üstüne gelince ekrana dokun. Klavyede boşluk tuşu.'}],

arkeolog:[
 {b:'testi',son:'Testiyi buldun! Testi, su koymaya yarar. Çok eskiden biri onunla su taşımış.'},
 {b:'maske',tema:'magara',bas:'Mağarada eski bir maske var.',hik:'Maske beş parçaya ayrılmış. Toprağın altında duruyor. Toprağı temizle, beş parçayı da bul.',son:'Maskeyi buldun! Çok eskiden biri onu tiyatroda yüzüne takmış.'},
 {b:'sikke',tema:'deniz',bas:'Denizin dibinde eski bir para var.',hik:'Eskiden burada bir gemi batmış. İçindeki para beş parça olmuş. Kumu temizle, beş parçayı da bul.',son:'Parayı buldun! Üstünde bir gemi resmi var.'},
 {b:'mozaik',tema:'bahce',bas:'Tarlanın altında bir resim var.',hik:'Resim küçük renkli taşlardan yapılmış. Toprağı temizle, beş parçayı da bul. Bakalım ne resmi?',son:'Resmi buldun! Bu bir balık. Çok eski bir evin yerini süslüyormuş.'},
 {b:'yazit',tema:'kar',bas:'Karın altında yazılı bir taş var.',hik:'Taş kırılmış, beş parça olmuş. Karı temizle, beş parçayı da bul.',son:'Taşı buldun! Üstünde çok eski bir yazı var. Şimdi bilenler onu okuyacak.'}],

pilot:[
 {tip:'firtina'},
 {tip:'yangin',bas:'Ormanda yangın var!',hik:'Uçağının içi su dolu. Suyu ateşin üstüne dök, yangını söndür.',nas:'Yerde beyaz bir halka var. Halka ateşin üstüne gelince ekrana dokun. Klavyede boşluk tuşu.'},
 {tip:'halka',bas:'Gece uçuyorsun.',hik:'Hava karanlık. Bir adaya ilaç götürüyorsun. Işıklı halkaların içinden geç, yolu onlar gösteriyor.'},
 {tip:'kus',bas:'Gökyüzünde leylekler var.',hik:'Leylekler büyük kuşlardır. Onlara çarpmadan uç, sonra uçağı yere indir.'},
 {tip:'yardim',bas:'Köyler yardım bekliyor.',hik:'Köylerin yolu kapalı, araba gidemiyor. Yardım kutularını uçaktan sen bırakacaksın.',nas:'Yerde beyaz bir halka var. Halka köyün üstüne gelince ekrana dokun. Klavyede boşluk tuşu.'}],

astronot:[
 {tip:'kablo'},
 {tip:'inis',bas:'Ay’a iniyorsun.',hik:'Ay’da üç bayrak var. Üçünün de yanına in. Ama yavaş in, yoksa araç zıplar.',nas:'Ekrana basılı tut, araç yavaşlar. Parmağını sağa götür, araç sağa gider. Klavyede oklar.'},
 {tip:'mars',bas:'Mars’tasın.',hik:'Mars bir gezegen. Yerde altı renkli taş var. Aracınla git, hepsini topla. Çukurlara girme.',nas:'Nereye gitmek istiyorsan oraya dokun. Klavyede oklar.'},
 {tip:'kalkan',bas:'Taşlar geliyor!',hik:'Uzayda bir ev var. Ona taşlar çarpacak. Mavi kalkanı taşın geldiği yere çevir, evi koru.',nas:'Taş nereden geliyorsa oraya dokun. Klavyede sağ ve sol ok.'},
 {tip:'foto',bas:'Dünya’nın fotoğrafını çek.',hik:'Uzaydan Dünya’ya bakıyorsun. Senden dört yerin fotoğrafını istiyorlar. Yerleri bul, fotoğrafını çek.',nas:'Parmağını sürükle, Dünya kayar. Turuncu ok sana yolu gösterir. Yeri bulunca “Fotoğraf çek”e dokun. Klavyede oklar ve boşluk tuşu.'}]
};
// Başlama kartındaki tek cümle: çocuk ne yapacak. Sıra yukarıdaki günlerle aynı.
const YAP={"hakim": ["Soru işaretlerine dokun, dinle.", "Soru işaretlerine dokun, dinle.", "Soru işaretlerine dokun, dinle.", "Soru işaretlerine dokun, dinle.", "Soru işaretlerine dokun, dinle."],
 "buyukelci": ["Bir cevap seç. İki ülkeyi barıştır.", "Bir cevap seç. İki ülkeyi barıştır.", "Bir cevap seç. İki ülkeyi barıştır.", "Bir cevap seç. İki ülkeyi barıştır.", "Bir cevap seç. İki ülkeyi barıştır."],
 "kaymakam": ["Araç önce hangi köye gitsin? Köye dokun.", "Araç önce hangi köye gitsin? Köye dokun.", "Su önce hangi köye gitsin? Köye dokun.", "Ekip önce hangi köye gitsin? Köye dokun.", "Otobüs önce hangi köye gitsin? Köye dokun."],
 "doktor": ["Hastanın üstündeki yuvarlaklara dokun.", "Hastanın üstündeki yuvarlaklara dokun.", "Hastanın üstündeki yuvarlaklara dokun.", "Hastanın üstündeki yuvarlaklara dokun.", "Hastanın üstündeki yuvarlaklara dokun."],
 "mimar": ["Kat ortaya gelince ekrana dokun.", "Rüzgâr katı iter. Bayrağın tersinde bırak.", "Beğendiğin düğmeye dokun.", "Kat ortaya gelince ekrana dokun.", "Parça boşluğa gelince ekrana dokun."],
 "arkeolog": ["Parmağını sürt, toprağı temizle.", "Parmağını sürt, toprağı temizle.", "Parmağını sürt, kumu temizle.", "Parmağını sürt, toprağı temizle.", "Parmağını sürt, karı temizle."],
 "pilot": ["Parmağını yukarı aşağı götür. Bulutlara çarpma.", "Halka ateşin üstüne gelince dokun.", "Parmağını yukarı aşağı götür. Halkaların içinden geç.", "Parmağını yukarı aşağı götür. Leyleklere çarpma.", "Halka köyün üstüne gelince dokun."],
 "astronot": ["Kablolara dokun, ışığı yak.", "Basılı tut, yavaşça in. Parmağını bayrağa doğru götür.", "Taşlara dokun, hepsini topla.", "Taş nereden geliyorsa oraya dokun.", "Parmağını sürükle, yeri bul. Sonra fotoğraf çek."]};
