// Her mesleğin farklı günleri. Aynı mesleğe her girişte sıradaki gün gelir. Yeni senaryo = ilgili listeye bir kayıt.
// Kural: tek iş, kısa cümle, yanlışta ceza yok. bas = ne oldu, hik = ne yapacaksın.
const GUN={
hakim:[ // D: soldaki, sağdaki, ipucu. K: doğru karar, yanlış karar
 {bas:'Bu bisiklet kimin?',nesne:'bisiklet',D:['Ayşe: “Bisiklet benim!”','Kerem: “Hayır, benim!”','Bisikletin altında “Ayşe” yazıyor.'],K:['Ayşe’nin','Kerem’in'],son:'Bisiklet Ayşe’ye döndü. Kerem de ondan özür diledi.'},
 {bas:'Bu köpek kimin?',nesne:'kopek',D:['Ece: “Pamuk benim köpeğim!”','Emre: “Hayır, benim!”','Köpeğin tasmasında “Ece” yazıyor.'],K:['Ece’nin','Emre’nin'],son:'Pamuk evine döndü. Emre onu görmeye gelecek.'},
 {bas:'Camı kim kırdı?',nesne:'cam',D:['Hasan Bey: “Camımı Defne kırdı!”','Defne: “Ben kırmadım, rüzgâr çok sertti.”','Cam kırıklarının içinde kocaman bir ağaç dalı var.'],K:['Rüzgâr','Defne'],son:'Defne’nin suçu yokmuş. Hasan Bey ondan özür diledi.'},
 {bas:'Ağaç kesilsin mi?',nesne:'agac',D:['Nuri amca: “Kesilsin, bahçeme gölge yapıyor.”','Sevim teyze: “Kesilmesin, onu ben diktim.”','Gölgeyi yalnız iki dal yapıyor.'],K:['Yalnız iki dalı kesin','Bütün ağacı kesin'],son:'Ağaç yerinde kaldı, bahçe de güneş gördü.'},
 {bas:'Bu resmi kim çizdi?',nesne:'resim',D:['Zeynep: “Ben çizdim!”','Arda: “Hayır, ben çizdim!”','Resmin köşesinde küçücük “Zeynep” yazıyor.'],K:['Zeynep','Arda'],son:'Ödül Zeynep’e verildi. Arda da özür diledi.'}],

buyukelci:[ // T: soru, iyi cevap, sonucu, kötü cevap, sonucu, kim üzülür (0 soldaki, 1 sağdaki, 2 ikisi)
 {bas:'İki ülke bir nehir için kavga ediyor.',A:['Kuzey','#2f6f8f'],B:['Güney','#7a8f35'],son:'Barıştılar. Artık nehri birlikte kullanıyorlar.',
  T:[['Nehir kimin olsun?','İkisi paylaşsın','İkisinin de yüzü güldü.','Yalnız Kuzey’in olsun','Güney üzüldü.',1],['Suyu nasıl paylaşsınlar?','Sırayla','İkisi de “tamam” dedi.','Kim önce gelirse','İkisi de koşup itişmeye başladı.',2]]},
 {bas:'İki ülke aynı heykeli istiyor.',A:['Dağ','#7d5a8c'],B:['Kıyı','#2f7f7a'],son:'Barıştılar. Heykeli iki ülkenin çocukları da görecek.',
  T:[['Heykel nerede dursun?','Sırayla ikisinde','İkisinin de yüzü güldü.','Yalnız Dağ’da','Kıyı üzüldü.',1],['Heykeli kim taşısın?','Birlikte taşısınlar','El ele verdiler.','Kıyı tek başına','Heykel çok ağır, Kıyı yoruldu.',1]]},
 {bas:'Denizde balık azaldı.',A:['Ada','#2f7f7a'],B:['Liman','#b06a2c'],son:'Barıştılar. Bir yıl sonra deniz yeniden balıkla doldu.',
  T:[['Kim daha az balık tutsun?','İkisi de','İkisi de “tamam” dedi.','Yalnız Ada','Ada üzüldü.',0],['Yavru balıkları ne yapsınlar?','Denize bıraksınlar','Yavrular yüzüp gitti.','Onları da tutsunlar','O zaman denizde hiç balık kalmaz.',2]]},
 {bas:'İki ülke arasına tren yolu yapılacak.',A:['Doğu','#a8483c'],B:['Batı','#3d5fa8'],son:'Barıştılar. İlk tren düdüğünü çaldı!',
  T:[['Tren nerede dursun?','İki ülkede de','İkisinin de yüzü güldü.','Yalnız Doğu’da','Batı üzüldü.',1],['Yolu kim yapsın?','Birlikte yapsınlar','El ele verdiler.','Batı tek başına','Yol çok uzun, Batı yoruldu.',1]]},
 {bas:'Fabrikanın dumanı komşu ülkeye gidiyor.',A:['Çelik','#5d6478'],B:['Orman','#467049'],son:'Barıştılar. Çocuklar yine dışarıda oynuyor.',
  T:[['Dumana ne yapalım?','Bacaya filtre takalım','Duman azaldı.','Böyle kalsın','Orman öksürüyor.',1],['Hava nasıl güzelleşsin?','Birlikte ağaç diksinler','İkisi de kürek aldı.','Ağaçları kessinler','Hava daha da kirlendi.',2]]}],

kaymakam:[ // K: köyün derdi, simgesi, gidince ne oldu
 {tip:'kar',bas:'Kar üç köyün yolunu kapattı.',K:[['Hasta var','ilac','İlaç hastaya yetişti.'],['Okul kapalı','okul','Çocuklar okula gitti.'],['Hayvanlar aç','yem','Hayvanlar karnını doyurdu.']]},
 {tip:'sel',bas:'Yağmur üç köyün yolunu kapattı.',K:[['Köprü bozuk','kopru','Köprü onarıldı.'],['Evler ıslak','ev','Evlerdeki su boşaldı.'],['İçecek su yok','su','Köye temiz su geldi.']]},
 {tip:'yaz',bas:'Hava çok sıcak, üç köyün suyu bitti.',K:[['Hastalar susuz','ilac','Hastalar su içti.'],['Fidanlar kuruyor','fidan','Fidanlar canlandı.'],['Koyunlar susuz','koyun','Koyunlar su içti.']]},
 {tip:'firtina',bas:'Fırtına üç köyün elektriğini kesti.',K:[['Hasta var','ilac','Hastanın cihazı çalıştı.'],['Okul karanlık','okul','Okulun ışıkları yandı.'],['Sütler bozulacak','sut','Dolaplar çalıştı, sütler kurtuldu.']]},
 {tip:'senlik',bas:'İlçeye tiyatro geldi, çocukları otobüsle getir.',K:[['En uzak köy','okul','Uzak köyün çocukları geldi.'],['Hiç tiyatro görmediler','maske','İlk kez tiyatro izlediler.'],['En kalabalık köy','okul','Salon çocukla doldu.']]}],

doktor:[
 {h:'murat',bas:'Murat Bey’in karnı ağrıyor.'},
 {h:'kaan',bas:'Kaan maçta düştü, kolu ağrıyor.'},
 {h:'elvan',bas:'Elvan’ın karnı ağrıyor.'},
 {h:'ipek',bas:'İpek bahçede düştü, kolu kesildi.'},
 {h:'bora',bas:'Bora kayarken düştü, kolu ağrıyor.'}],

mimar:[
 {tip:'kat',ad:['Kütüphane','Okul','Müze'],kat:4,bas:'Boş arsaya bir bina yap.'},
 {tip:'ev',bas:'Bir aileye ev yap.',hik:'Duvarını, çatısını, bahçesini sen seç.'},
 {tip:'kat',ad:['Hastane','Tiyatro','Spor salonu'],kat:4,bas:'Şehre yeni bir bina yap.'},
 {tip:'kule',ad:['Gözlemevi','Saat kulesi','Deniz feneri'],kat:5,bas:'Şehrin en yüksek kulesini yap.'},
 {tip:'kopru',ad:['Taş köprü','Kırmızı köprü','Mavi köprü'],kat:4,bas:'Nehrin üstüne köprü yap.',hik:'Parça boşluğun üstüne gelince dokun.'}],

arkeolog:[
 {b:'testi',bas:'Toprağın altında eski bir testi var.',son:'Testiyi buldun. Çok eskiden biri onunla su taşımış.'},
 {b:'maske',tema:'magara',bas:'Mağarada eski bir maske var.',son:'Maskeyi buldun. Çok eskiden biri onu tiyatroda takmış.'},
 {b:'sikke',tema:'deniz',bas:'Denizin dibinde eski bir para var.',son:'Parayı buldun. Batan bir gemiden düşmüş.'},
 {b:'mozaik',tema:'bahce',bas:'Tarlanın altında taştan bir resim var.',son:'Resmi buldun: bir balık! Çok eski bir evin yerini süslüyormuş.'},
 {b:'yazit',tema:'kar',bas:'Karın altında yazılı bir taş var.',son:'Taşı buldun. Şimdi uzmanlar ne yazdığını okuyacak.'}],

pilot:[
 {tip:'firtina',bas:'Yolda fırtına var.',hik:'Uçağı yukarı aşağı götür, kara bulutlara çarpma.'},
 {tip:'yangin',bas:'Ormanda yangın var!',hik:'Halka ateşin üstüne gelince dokun, su dök.'},
 {tip:'halka',bas:'Gece uçuyorsun.',hik:'Uçağı yukarı aşağı götür, ışıklı halkalardan geç.'},
 {tip:'kus',bas:'Gökyüzü leyleklerle dolu.',hik:'Uçağı yukarı aşağı götür, leyleklere çarpma.'},
 {tip:'yardim',bas:'Köyler yardım bekliyor.',hik:'Halka köyün üstüne gelince dokun, kutuyu bırak.'}],

astronot:[
 {tip:'kablo',bas:'Uzay istasyonunun ışıkları söndü.',hik:'Aynı renkteki kabloları birleştir.'},
 {tip:'inis',bas:'Ay’a iniyorsun.',hik:'Aracı sağa sola götür, bayrağın yanına in.'},
 {tip:'mars',bas:'Mars’tasın.',hik:'Aracını sür, beş renkli taşı topla.'},
 {tip:'kalkan',bas:'İstasyona göktaşları geliyor.',hik:'Kalkanı taşların geldiği yöne çevir.'},
 {tip:'foto',bas:'Dünya’nın fotoğrafını çek.',hik:'Dünya’yı parmağınla kaydır, okun gösterdiği yeri bul.'}]
};
