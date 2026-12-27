---
title: "Derle ve katkıda bulun"
description: "Fluxa'yı kaynaktan çalıştır; koda, çevirilere veya bu wiki'ye yardım et."
section: advanced
icon: "code-xml"
order: 4
---

Fluxa'yı kullanmak için bu sayfaya ihtiyacın yok.

## Masaüstü uygulamasını derle

Git, Bash ve güncel bir [Rust](https://rustup.rs) kurulumu gerekir.

```bash
git clone https://github.com/FluxaMedia/fluxa.git
```

```bash
cd fluxa
```

```bash
./native/fluxa-mpv/fetch-libmpv.sh
```

```bash
cargo run --release --manifest-path native/Cargo.toml -p fluxa-desktop
```

İlk derleme biraz sürer. Diğer platformlar kendi SDK'larını ister; [CONTRIBUTING.md](https://github.com/FluxaMedia/fluxa/blob/master/CONTRIBUTING.md) dosyasına bak.

## Kod nasıl düzenlenmiş?

| Klasör | İçinde ne var |
| --- | --- |
| `core/` | Ortak mantık ve kurallar, Rust |
| `native/` | Arayüz, oynatıcı; masaüstü, web ve TV uygulamaları, Rust |
| `apps/android` | Android ve Android TV |
| `apps/apple` | iOS ve tvOS |
| `shared/skins/default` | Varsayılan görünüm ve tüm çeviriler |

## Uygulamanın çevirisine yardım et

Çeviriler `shared/skins/default/languages` içindeki JSON dosyalarıdır. Dilinin dosyasını düzenle ve pull request aç.

## Bu wiki'yi geliştir

Her sayfanın altında **Bu sayfayı düzenle** bağlantısı vardır. Biçim, [wiki'nin katkı rehberinde](https://github.com/FluxaMedia/fluxa-web/blob/master/CONTRIBUTING.md) anlatılır.

## Hata bildir

Cihazını, Fluxa sürümünü ve hataya yol açan adımları yazarak [GitHub'da kayıt aç](https://github.com/FluxaMedia/fluxa/issues).
