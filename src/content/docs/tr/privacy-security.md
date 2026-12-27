---
title: "Gizlilik ve verilerin"
description: "Cihazında ne kalır, nereye ne gönderilir ve nasıl kapatılır."
section: help
icon: "shield-check"
order: 4
---

## Cihazında kalanlar

Profillerin, ayarların, eklenti bağlantıların, kütüphanen, ilerlemen ve indirdiklerin kullandığın cihazda saklanır. Nuvio hesabın yoksa orada kalır.

## Kime ne gönderilir?

| Kim | Ne alır | Ne zaman |
| --- | --- | --- |
| Eklentilerin | Yanıt verebilmek için açtığın içeriği | Gezinirken veya oynatırken |
| Nuvio | Profiller, eklentiler, kütüphane ve ilerleme | Yalnızca giriş yaparsan |
| Trakt, Simkl, AniList, MDBList | İzlediklerin | Yalnızca bağlarsan |
| Discord | Discord profilinde gösterilen, izlediğin içerik | Bilgisayarda, Discord açıksa |
| Fluxa geliştiricileri | Çökme ve hata raporları | Bir şey ters gittiğinde |
| GitHub | En yeni sürüm için bir istek | Fluxa güncelleme denetlerken |

## Kapatmak istersen

- **Çökme raporları:** **Ayarlar → Hakkında → Çökme raporları**
- **Discord durumu:** **Ayarlar → Genel → Discord Rich Presence'ı Etkinleştir**
- **Güncelleme denetimi:** **Ayarlar → Hakkında → Güncelleme denetimi**
- **Takip hizmetleri:** **Ayarlar → Hesap → Hizmetler** bölümünden bağlantıyı kes

:::note
**Kişiden kişiye (P2P) kaynaklar hakkında:** bazı eklentiler, bir sunucu yerine başka insanlardan gelen kaynaklar sunar. Böyle bir kaynağı oynatır veya indirirken o kişiler IP adresini görebilir. Bunu istemiyorsan **Ayarlar → Oynatma → Kaynaklar → P2P Yayını** seçeneğini kapat. Fluxa o zaman bu kaynakları oynatmaz ve indirmez.
:::

## Güvende kal

- Eklenti, plugin ve görünümleri yalnızca güvendiğin kişilerden yükle.
- Bazı eklenti bağlantıları kişisel bir anahtar içerir. **Onlara şifre gibi davran**; herkese açık yerlerde veya ekran görüntülerinde paylaşma.
- Bir anahtar sızarsa o hizmetin sitesinden yenisini oluştur.
- Gizli kalmasını istediğin profillere PIN koy.

## Verilerin nerede saklanır?

| Sistem | Klasör |
| --- | --- |
| Windows | `%APPDATA%\com.fluxa.desktop\fluxa` |
| macOS | `~/Library/Application Support/com.fluxa.desktop/fluxa` |
| Linux | `~/.local/share/com.fluxa.desktop/fluxa` |

Yedek almak için Fluxa'yı kapat ve klasörü kopyala. Klasörü silmek uygulamayı sıfırlar. Telefon ve TV'lerde uygulamanın verilerini temizle veya uygulamayı kaldır.
