# Çayyolu Özel Ders — ozelderscayyolu.com

2015 tarihli `ozelderscayyolu.com` sitesinin yedeklerindeki içerik, görseller ve PDF
ders notları kullanılarak hazırlanmış, Vercel'de yayınlanmaya hazır **statik** web sitesidir.
Framework yok; sadece HTML / CSS / JavaScript.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Anasayfa | `index.html` | Hero, branşlar, neden biz, kampanya bannerları, saat/takvim/hava durumu widget'ları |
| Hakkımızda | `hakkimizda.html` | Tanıtım, çalışma ilkeleri, ders modelleri |
| Ders Dosyaları | `dosyalar.html` | 9 adet PDF ders notu (Matematik / Geometri / Coğrafya), filtrelenebilir tablo |
| Foto Galeri | `galeri.html` | Derslik fotoğrafları + lightbox |
| Ziyaretçi Defteri | `ziyaretci-defteri.html` | Mesaj formu (WhatsApp'a iletir) |
| İletişim | `iletisim.html` | Telefon, WhatsApp, harita, hızlı başvuru formu |

## Yerelde çalıştırma

Herhangi bir statik sunucu yeterlidir:

```bash
npx serve .
# veya
python3 -m http.server 8080
```

## Vercel'e dağıtım

```bash
npm i -g vercel
vercel        # ilk bağlama
vercel --prod # canlıya alma
```

Vercel dashboard'dan **Projects → Import Repository** ile GitHub reposunu bağlarsanız,
her `git push` otomatik yayınlanır.

## Özelleştirme

- **Telefon / WhatsApp:** tüm sayfalarda `0553 328 50 68` ve `wa.me/905533285068`
  kullanılır; değiştirmek için dosyalarda bu iki değeri aratın.
- **Renkler:** `css/style.css` içindeki `--red` ve `--dark` değişkenleri.
- **Ders notları:** PDF'leri `assets/files/` klasörüne koyup `dosyalar.html`'deki
  tabloya yeni `<tr>` satırı ekleyin.
- **Fotoğraflar:** `assets/img/` + `galeri.html`.

## Notlar

- Yedekteki kişi fotoğrafları (eski "öğretmenlerimiz" görselleri) gizlilik nedeniyle
  yeni siteye **konulmadı**; orijinal yedek `ozelderscayyolu.com/` klasöründe duruyor.
- Ziyaretçi defteri ve iletişim formları backend gerektirmez; mesajlar WhatsApp
  hattına iletilir. Gerçek bir veritabanlı defter istenirse Vercel + Supabase/KV
  ile genişletilebilir.
