# Planlayıcım

Günlük görevleri planlamak, takvim üzerinden takip etmek için yapılan bir planner web sitesi.

## Kullanılan şeyler

- HTML
- CSS
- JavaScript (3. haftadan itibaren)
- localStorage (görevleri tarayıcıda saklamak için)
- Nager.Date API (resmi tatiller, 7. haftadan itibaren, `fetch` ile)

## Şu anki durum

9. hafta (son hafta) itibarıyla 6 sayfa var:
- Ana Sayfa (`index.html`)
- Görevlerim (`gorevler.html`)
- Görev Ekle (`gorev-ekle.html`)
- Takvim (`takvim.html`)
- İstatistik (`istatistik.html`)
- Hakkında (`hakkinda.html`)

Yapılanlar:
- 2. hafta: Takvim ve Hakkında sayfaları, menü, CSS düzeltmeleri
- 3. hafta: görev ekleme formunun kontrolü, görevin localStorage'a kaydedilmesi
- 4. hafta: görevlerin tabloda gösterilmesi, silme ve tamamlandı olarak işaretleme
- 5. hafta: görevi düzenleme, son tarihe göre renk (geçmiş kırmızı, bugün sarı, biten yeşil)
- 6. hafta: Görevlerim sayfasında görev adına göre arama ve duruma göre filtre (Bekliyor, Bugün, Gecikti, Bitti); ana sayfa ve genel görünüş düzenlendi
- 7. hafta: Takvim sayfası JavaScript ile her ay için kendiliğinden oluşuyor; görevler son tarihlerinin olduğu güne, Türkiye'nin resmi tatilleri Nager.Date API'den çekilip ilgili güne yazılıyor; Önceki/Sonraki düğmeleriyle aylar arasında geçiliyor, bugün sarı görünüyor; logo sitenin renklerine uygun yenilendi
- 8. hafta: İstatistik sayfası (toplam, biten, bekleyen ve süresi geçen görev sayısı); her sayfanın menüsüne karanlık mod düğmesi, seçilen mod localStorage'da saklanıyor
- 9. hafta:
  - Düzeltilen hatalar: dar ekranda menünün sayfadan taşması, yalnız boşluk yazınca görevin kaydedilmesi, aramada İ/ı harflerinin bulunmaması, görev adına yazılan HTML'in sayfada çalışması, takvimde internet geri gelince hata yazısının kalması
  - Eklenenler: önceliğe göre filtre, tabloda görevin açıklaması, Bitti'yi geri alma, silmeden önce onay
  - CSS sadeleştirildi (434 satırdan 267 satıra), sitenin görünüşü ve logosu yenilendi

Haftalık video sunumları: https://drive.google.com/drive/folders/1G1dnMlc2YIsUrm8JwPbU3kNlDWhh1euO?usp=sharing

## Nasıl çalıştırılır

1. Depoyu bilgisayarına indir:

```
git clone https://github.com/Omermertusta/Planner.git
```

2. Klasörün içine gir.
3. `index.html` dosyasını tarayıcıda aç.

Başka bir şey kurmaya gerek yok. Takvimdeki resmi tatiller için internet bağlantısı gerekir.

## Klasör yapısı

```
planner/
├── css/
│   └── stil.css
├── js/
│   ├── gorev-ekle.js
│   ├── gorevler.js
│   ├── istatistik.js
│   ├── takvim.js
│   └── tema.js
├── img/
├── index.html
├── gorevler.html
├── gorev-ekle.html
├── takvim.html
├── istatistik.html
├── hakkinda.html
└── README.md
```

## Not

Site yapılırken kodları anlamak, hataları bulmak ve tasarımı düzenlemek için Claude'dan (yapay zekâ asistanı) yardım alındı. 7. haftanın takvim kodu, 8. haftanın istatistik ve karanlık mod kodu, 9. haftanın düzeltmeleri ve yeni CSS'i yapay zekâ yardımı ile yapılmıştır. Logo yapay zekâ (Gemini) ile üretilmiştir.
