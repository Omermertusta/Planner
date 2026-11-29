# Gecikme sebebi 
Bu hafta diş ameliyatı oldum. Kullandığım ağrı kesiciler uyku yaptığı için uyuyakaldım, teslimi bu yüzden geç yaptım.

# Planlayıcım

Günlük görevleri planlamak, takvim üzerinden takip etmek için yapılan bir planner web sitesi.

## Kullanılan şeyler

- HTML
- CSS
- JavaScript (3. haftadan itibaren)
- localStorage (görevleri tarayıcıda saklamak için)

## Şu anki durum

5. hafta sonu itibarıyla 5 sayfa var:
- Ana Sayfa (`index.html`)
- Görevlerim (`gorevler.html`)
- Görev Ekle (`gorev-ekle.html`)
- Takvim (`takvim.html`)
- Hakkında (`hakkinda.html`)

Yapılanlar:
- 2. hafta: Takvim ve Hakkında sayfaları, menü, CSS düzeltmeleri
- 3. hafta: görev ekleme formunun kontrolü, görevin localStorage'a kaydedilmesi
- 4. hafta: görevlerin tabloda gösterilmesi, silme ve tamamlandı olarak işaretleme
- 5. hafta: görevi düzenleme, son tarihe göre renk (geçmiş kırmızı, bugün sarı, biten yeşil)

Haftalık video sunumları: https://drive.google.com/drive/folders/1G1dnMlc2YIsUrm8JwPbU3kNlDWhh1euO?usp=sharing

## Nasıl çalıştırılır

1. Depoyu bilgisayarına indir:

```
git clone https://github.com/Omermertusta/Planner.git
```

2. Klasörün içine gir.
3. `index.html` dosyasını tarayıcıda aç.

Şimdilik başka bir şey kurmaya gerek yok.

## Klasör yapısı

```
planner/
├── css/
│   └── stil.css
├── js/
│   ├── gorev-ekle.js
│   └── gorevler.js
├── img/
├── index.html
├── gorevler.html
├── gorev-ekle.html
├── takvim.html
├── hakkinda.html
└── README.md
```
