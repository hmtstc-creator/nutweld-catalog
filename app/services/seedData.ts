type SeedRecord = Record<string, any>;

export type SeedTable = {
  table: string;
  rows: SeedRecord[];
};

// Faz 2 seed sistemi taslağı: düzenlenebilir (aktif/pasif) olabilmesi için
// seed atılacak kayıtlar normal tablo şeması ile yazılacaktır.
// Seed’in hangi kayıtları eklediği bir job/hook ile kontrol edilecek.

export const initialSeeds: SeedTable[] = [
  {
    table: 'thicknesses',
    rows: [
      { value_mm: 1.0, description: '1.0 mm', is_active: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { value_mm: 1.2, description: '1.2 mm', is_active: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { value_mm: 1.5, description: '1.5 mm', is_active: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    ],
  },
];

