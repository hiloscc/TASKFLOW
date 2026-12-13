
# TASKFLOW – Görev ve Proje Yönetim Sistemi API

## Proje Hakkında
TASKFLOW, yazılım ekiplerinin görevlerini yönetebilmesi için geliştirilmiş bir REST API projesidir. Proje kapsamında görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemleri gerçekleştirilmektedir.

## Kullanılan Teknolojiler
- Node.js
- Express.js
- JavaScript
- Postman

## Proje Özellikleri
- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID üzerinden görev detayını görüntüleme
- Görev güncelleme
- Görev silme
- Gelen istekleri konsola kaydeden Logger Middleware

## Kurulum

Projeyi bilgisayarınıza indirdikten sonra proje klasöründe terminali açın.

Bağımlılıkları yüklemek için:

```bash
npm install
```

Sunucuyu başlatmak için:

```bash
npm start
```

Sunucu aşağıdaki adreste çalışacaktır:

http://localhost:3000

## API Endpointleri

| HTTP Metodu | Endpoint | Açıklama |
|---|---|---|
| GET | /api/tasks | Tüm görevleri listeler |
| POST | /api/tasks | Yeni görev oluşturur |
| GET | /api/tasks/:id | Görev detayını getirir |
| PUT | /api/tasks/:id | Görevi günceller |
| DELETE | /api/tasks/:id | Görevi siler |

## Ana Sayfa

GET http://localhost:3000

API'nin çalıştığını kontrol etmek için kullanılır.

## Test

API endpointleri Postman kullanılarak test edilmiştir. CRUD işlemlerinin başarılı sonuçları proje ekran görüntülerinde bulunmaktadır.

## Veri Saklama

Görevler uygulama çalışırken bellekte tutulmaktadır. Sunucu yeniden başlatıldığında görev listesi sıfırlanır.
