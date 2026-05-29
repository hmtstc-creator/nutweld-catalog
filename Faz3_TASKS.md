# NutWeld Catalog — Faz 3 Görev Listesi (Plan & Uygulama)

## Amaç (Faz 3)
Katalog yönetimi için temel CRUD & ekran altyapısını kurmak.

## Önkoşullar
- Faz 2 DB bootstrapping (migrate + seed) akışı hazır.
- Repository katmanı iskeleti var.

---

## Görev 1 — Repository’leri genişlet (CRUD için)
1. `BaseRepository` / `genericRepository` benzeri yardımcı fonksiyonlar
2. Aşağıdaki repository’ler için en az:
   - listActive()
   - create()
   - update()
   - setActive(is_active)
   - getById()

Kapsam (MVP Faz 3):
- standards
- materials
- coatings
- thicknesses
- nuts
- machines
- electrodes
- fixtures
- nut_projection_measurements
- evidence_documents

> Not: Şimdilik Faz 3’de UI ekranlarını bağlamak için gerekli repository metodları asgari tutulacak.

---

## Görev 2 — Database schema’ı genişlet (Faz 3 kapsam tablolar)
- `app/database/schema.ts` içine Faz 3’de kullanılacak tabloları ekle
- Foreign key’leri ve index’leri güncelle
- `migrations.ts` zaten generate ettiği için migrateRunner ile otomatik gelir

---

## Görev 3 — CatalogManagement UI iskeleti
1. `CatalogManagementScreen` (ana sayfa)
2. Her katalog için ayrı ekran iskeleti (CRUD sayfalarının placeholder’ları)

Minimum ekranlar:
- MaterialManagementScreen
- StandardManagementScreen
- CoatingManagementScreen
- ThicknessManagementScreen
- NutManagementScreen
- MachineManagementScreen
- ElectrodeManagementScreen
- FixtureManagementScreen
- NutProjectionMeasurementScreen
- EvidenceDocumentScreen

---

## Görev 4 — CRUD UI (list/create/edit)
- Liste (flat table veya kart listesi)
- Create form
- Edit form
- Delete/Archive (is_active pasife alma)

---

## Görev 5 — Bağlama (Navigation)
- Faz 3 ekranlarını navigator’a ekle

---

## Görev 6 — Lokal test checklist
- DB bootstrap sonrası list ekranları veri gösteriyor mu (seed ile)
- create/update/pasife alma DB’de kalıyor mu

---

## Geliştirme sırası (önerilen)
1) schema.ts genişlet
2) repository’ler
3) CatalogManagementScreen + routing
4) ilk CRUD: thicknesss (çalışan örnek) üzerinden pattern kur
5) ardından materials/standards/coatings/nuts…

