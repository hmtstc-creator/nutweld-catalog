# Migrations

Bu klasör DB schema evrimleri için kullanılacak.

- 001_init.sql: İlk kurulum tabloları (taslak)

Not: Şu an `migrations.ts` dosyası schema.ts’den CREATE TABLE SQL üretip `migrateRunner` ile çalıştırıyor.
Expo ortamı/bağımlılıklar hazır olunca:
- migrateRunner bu klasördeki *.sql dosyalarını sırayla çalıştıracak şekilde güncellenecek.

