---
title: "Görünüm yap"
description: "Tek bir rengi değiştirmekten arayüzün bir parçasını yeniden kurmaya."
section: advanced
icon: "brush"
order: 3
---

İşini gören ilk seçeneği kullan.

| Değiştirmek istediğin | Kullanacağın | Yazacağın |
| --- | --- | --- |
| Renkler, köşeler, boyutlar | [Tema yapıcı](https://fluxamedia.pages.dev/tools/theme) veya uygulamadaki tema düzenleyici | Hiçbir şey |
| Bir tür öğenin görünüşü | Adlandırılmış parçalar | Birkaç satır CSS |
| Bir öğenin yapısı | Parça düzenleri | CSS ve biraz işaretleme |

## İlk görünümün

1. **Ayarlar → Görünüm → Tema** bölümünü aç ve **Özel CSS**'i bul.
2. Şunu yapıştır:

```css
:root {
  --accent: #4FD1C5;
  --card-radius: 20px;
}

shelf-title { font-weight: 700; }
```

3. Uygulamaya bak. Sen yazdıkça güncellenir.
4. Beğenmedin mi? **CSS'i sıfırla**'ya bas.

`:root`, tüm uygulamanın kullandığı değerleri tutar. `shelf-title` bir **adlandırılmış parça**dır: her satırın üstündeki başlık.

## Bir parçanın adını bul

Aynı sayfadaki **İnceleyici** altında **İncelemeyi başlat**'a bas ve uygulamada bir yeri göster. Parçanın adını, değiştirebileceğin değerleri ve her stilin kuralını görürsün. TV'de bunun yerine odağı taşı. Bitirmek için `Escape` veya Geri'ye bas.

## Görünüm dosyasına dönüştür

En üste bir satır ekle ve `.css` dosyası olarak kaydet:

```css
@skin { id: soft; name: "Soft"; }

:root { --accent: #4FD1C5; }
```

**Görünümler** bölümünde dosyanın yolunu vererek yükle. Paylaşmak için bir GitHub deposuna koy ve bağlantıyı gönder.

## Görünüm klasörüyle çalış

Bilgisayarda Fluxa'yı klasörünle başlat; her kaydettiğinde yeniden yüklenir:

```bash
FLUXA_SKIN=/path/to/my-skin fluxa
```

## Tam başvuru

[Görünüm rehberi](https://github.com/FluxaMedia/fluxa/blob/master/shared/skins/README.md) (İngilizce) her değişkeni, parçayı, düzeni, ekranı ve betiği anlatır. [Örnekler](https://github.com/FluxaMedia/fluxa/tree/master/shared/skins/examples) kopyalanmaya hazırdır.
