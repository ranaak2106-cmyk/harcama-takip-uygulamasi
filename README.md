# Harcama Takipçisi - AI Destekli Web Projesi

Bu proje, web geliştirme yönergesine uygun olarak hazırlanmış basit ama tamamlanmış bir harcama takip uygulamasıdır. Kullanıcı gelir ve gider ekleyebilir, filtreleyebilir, arayabilir ve veriler LocalStorage içinde kalıcı olarak tutulur.

## Kullanılan teknolojiler
- HTML5
- CSS3
- JavaScript (ES Modules)
- LocalStorage

## Özellikler
- Gelir / gider ekleme
- Kategori bazlı özet
- Toplam gelir, gider ve bakiye kartları
- Arama ve filtreleme
- Silme işlemi
- LocalStorage ile veri saklama
- Mobil uyumlu arayüz

## Proje fikri
Bu proje, öğrencilerin günlük harcamalarını kontrol etmesine yardımcı olan bir mini finans uygulaması olarak tasarlanmıştır. Hem veri girişi hem de basit analiz içerdiği için ders yönergesindeki web uygulaması mantığına uygundur.

## Yapay zekanın kullanıldığı aşamalar
- Fikir üretme ve ekran akışı planlama
- Kod iskeletinin oluşturulması
- Metinlerin düzenlenmesi
- Hata kontrolü ve iyileştirme önerileri

## Dosya yapısı
```
web_gelistirme_harcama_takip/
├── index.html
├── README.md
├── src/
│   ├── main.js
│   └── style.css
└── screenshots/
    └── ana-ekran.png
```

## Çalıştırma
Projeyi bir yerel sunucu ile aç:

```bash
python -m http.server 5500
```

Sonra tarayıcıda:

```bash
http://localhost:5500
```

## Yayına alma
Bu proje Netlify, Vercel veya GitHub Pages üzerinde kolayca yayınlanabilir. Statik dosyaları yüklemen yeterlidir.

## Not
Ekran görüntüsü teslim için `screenshots/ana-ekran.png` olarak eklendi.
