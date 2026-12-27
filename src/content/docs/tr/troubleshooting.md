---
title: "Sorun gider"
description: "Gördüğün sorunu bul ve adımları sırayla dene."
section: help
icon: "wrench"
order: 2
---

Önce şu ikisini dene. Çoğu sorunu çözerler:

1. Fluxa'yı tamamen kapatıp yeniden aç.
2. [Güncelleme var mı bak](/docs/updates-releases#hemen-kontrol-et).

## Ana Sayfa boş

Kataloğu olan en az bir kaynağa ihtiyacın var.

1. **Ayarlar → İçerik → Eklentiler** bölümünde bir eklentinin kurulu ve açık olduğunu kontrol et.
2. Kaç kataloğu olduğuna bak. Kataloğu olmayan eklenti Ana Sayfa'yı dolduramaz.
3. Eklentideki yenileme düğmesine bas.

Henüz bir şey kurmadın mı? [Kaynaklarını ekle](/docs/addons-catalogs) sayfasına bak.

## Eklenti kurulmuyor

- Bağlantı `/manifest.json` ile bitmeli.
- Bağlantıyı tarayıcıda aç. Metin dolu bir sayfa görmüyorsan eklenti çevrimdışıdır veya bağlantı yanlıştır.
- Eklentinin bir kurulum sayfası varsa önce onu tamamla ve yeni bağlantıyı kopyala.

## Oynat'a basınca kaynak çıkmıyor

- **"Kaynak sağlayan eklenti kurulu değil"** yazıyorsa eklentilerinin hiçbiri oynatılacak bir şey sağlamıyordur. Yalnızca katalog yetmez.
- **Liste boşsa** eklentilerinde bu içerik yoktur. Karşılaştırmak için başka bir içerik dene.
- Bir eklenti yüklenemediyse **Tekrar dene**'ye bas.

## Video başlamıyor

1. Başka bir kaynak seç.
2. 4K yerine 1080p bir kaynak dene.
3. Başka bir içerik dene. Yalnızca biri açılmıyorsa sorun kaynaktadır.
4. [Harici oynatıcı](/docs/playback#başka-bir-oynatıcı-kullan) dene.

Fluxa P2P yayınının kapalı olduğunu söylüyorsa o kaynak buna ihtiyaç duyar. Başka bir kaynak seç veya [ne paylaştığını](/docs/privacy-security#kapatmak-istersen) okuduktan sonra **Ayarlar → Oynatma → Kaynaklar → P2P Yayını** seçeneğini aç.

## Video sürekli yüklenmeyi bekliyor

1. Daha küçük bir dosya veya daha düşük çözünürlük seç.
2. Modeme yaklaş veya kablo kullan.
3. Videonun önden yüklenmesi için bir dakika duraklat.
4. **Ayarlar → Oynatma → Video ve ses** bölümünde **İleri buffer** ve **Arabellek önbelleği** değerlerini yükselt. Bu daha çok bellek kullanır.

## Ses yok

1. Oynatıcıda ses menüsünü aç ve başka bir ses seç.
2. Hem Fluxa'nın hem cihazın sesini kontrol et.
3. TV'de veya ses sisteminde **Ayarlar → Oynatma → Video ve ses → Ses İşleme** ayarını değiştir.

## Altyazı yok veya zamanı yanlış

- **Yoksa:** altyazı menüsünü aç ve birini seç. Liste boşsa videoda altyazı yoktur; bir altyazı eklentisi gerekir.
- **Zamanı yanlışsa:** [Altyazı erken veya geç geliyorsa](/docs/playback#altyazı-erken-veya-geç-geliyorsa) bölümüne bak.

## İlerlemem diğer cihazda görünmüyor

1. İki cihazın da **aynı Nuvio hesabını** ve aynı profili kullandığını kontrol et.
2. **Ayarlar → Hesap → Hizmetler** bölümünde **İzlemeye Devam Et Kaynağı** iki cihazda da aynı olmalı.
3. İkinci cihazda Fluxa'yı kapatıp yeniden aç.

## Takip hizmeti güncellenmiyor

**Ayarlar → Hesap → Hizmetler** bölümünde hizmetin bağlantısını kes ve yeniden bağla. Bir içerik ancak **İzlendi olarak işaretleme noktası**'nı (normalde %80) geçince izlendi olarak gönderilir.

## Profil PIN'ini unuttum

Nuvio hesabı kullanıyorsan profilin kilidinin açılması için cihazın bir kez çevrimiçi olması gerekir. Birkaç yanlış denemeden sonra sürenin dolmasını bekle.

## Temayı değiştirdikten sonra uygulama bozuk

**Ayarlar → Görünüm → Tema** bölümünde görünümü kapat. Özel CSS kullandıysan **CSS'i sıfırla**'ya bas.

## Hâlâ çözülmedi mi?

1. **Ayarlar → Hakkında → Sorun bildir**'i aç, ne olduğunu yaz ve gönder. Uygulama kaydı da birlikte gider.
2. Veya [Discord](https://discord.gg/wan9FeDEfe) ya da [GitHub](https://github.com/FluxaMedia/fluxa/issues) üzerinden sor.

Hangi cihazı kullandığını, Fluxa sürümünü ve sorundan hemen önce ne yaptığını yaz. Ekran görüntülerinden özel bağlantıları ve şifreleri çıkar.
