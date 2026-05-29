export type SqlColumn = {
  name: string;
  type: string;
  notNull?: boolean;
  primaryKey?: boolean;
  unique?: boolean;
  references?: {
    table: string;
    column: string;
    onDelete?: string;
  };
};

export type SqlTable = {
  name: string;
  columns: SqlColumn[];
  indexes?: { name: string; columns: string[]; unique?: boolean }[];
};

// TODO: Faz 2 kapsamında full ERD tabloları eklenecek.
// Bu dosya, migrations üretimi ve repository sorgu üretimi için tek kaynak olacak şekilde tasarlandı.

export const schema: { tables: SqlTable[] } = {
  tables: [
    {
      name: 'standards',
      columns: [
        { name: 'id', type: 'INTEGER', primaryKey: true },
        { name: 'standard_code', type: 'TEXT', notNull: true },
        { name: 'standard_name', type: 'TEXT', notNull: true },
        { name: 'publisher', type: 'TEXT' },
        { name: 'version_year', type: 'INTEGER' },
        { name: 'description', type: 'TEXT' },
        { name: 'related_material_groups', type: 'TEXT' },
        { name: 'document_uri', type: 'TEXT' },
        { name: 'document_type', type: 'TEXT' },
        { name: 'confidence_level', type: 'INTEGER' },
        { name: 'is_official', type: 'INTEGER', notNull: true },
        { name: 'notes', type: 'TEXT' },
        { name: 'is_active', type: 'INTEGER', notNull: true },
        { name: 'created_at', type: 'TEXT', notNull: true },
        { name: 'updated_at', type: 'TEXT', notNull: true },
      ],
    },
    {
      name: 'materials',
      columns: [
        { name: 'id', type: 'INTEGER', primaryKey: true },
        { name: 'name', type: 'TEXT', notNull: true },
        { name: 'standard_id', type: 'INTEGER', notNull: true, references: { table: 'standards', column: 'id' } },
        { name: 'grade_group', type: 'TEXT' },
        { name: 'chemical_summary', type: 'TEXT' },
        { name: 'mechanical_summary', type: 'TEXT' },
        { name: 'weldability_note', type: 'TEXT' },
        { name: 'coating_compatibility', type: 'TEXT' },
        { name: 'projection_weld_behavior', type: 'TEXT' },
        { name: 'nut_weld_sensitivity', type: 'TEXT' },
        { name: 'parameter_effect', type: 'TEXT' },
        { name: 'risk_note', type: 'TEXT' },
        { name: 'evidence_document_id', type: 'INTEGER' },
        { name: 'is_active', type: 'INTEGER', notNull: true },
        { name: 'created_at', type: 'TEXT', notNull: true },
        { name: 'updated_at', type: 'TEXT', notNull: true },
      ],
      indexes: [{ name: 'idx_materials_standard_id', columns: ['standard_id'] }],
    },
    {
      name: 'coatings',
      columns: [
        { name: 'id', type: 'INTEGER', primaryKey: true },
        { name: 'name', type: 'TEXT', notNull: true },
        { name: 'coating_code', type: 'TEXT' },
        { name: 'description', type: 'TEXT' },
        { name: 'surface_behavior', type: 'TEXT' },
        { name: 'spatter_risk', type: 'REAL' },
        { name: 'blackening_risk', type: 'REAL' },
        { name: 'electrode_wear_effect', type: 'REAL' },
        { name: 'current_factor', type: 'REAL' },
        { name: 'time_factor', type: 'REAL' },
        { name: 'squeeze_factor', type: 'REAL' },
        { name: 'pressure_factor', type: 'REAL' },
        { name: 'risk_note', type: 'TEXT' },
        { name: 'evidence_document_id', type: 'INTEGER' },
        { name: 'is_active', type: 'INTEGER', notNull: true },
        { name: 'created_at', type: 'TEXT', notNull: true },
        { name: 'updated_at', type: 'TEXT', notNull: true },
      ],
    },
    {
      name: 'thicknesses',
      columns: [
        { name: 'id', type: 'INTEGER', primaryKey: true },
        { name: 'value_mm', type: 'REAL', notNull: true },
        { name: 'description', type: 'TEXT' },
        { name: 'is_active', type: 'INTEGER', notNull: true },
        { name: 'created_at', type: 'TEXT', notNull: true },
        { name: 'updated_at', type: 'TEXT', notNull: true },
      ],
      indexes: [{ name: 'idx_thicknesses_value_mm', columns: ['value_mm'] }],
    },
    {
      name: 'nut_projection_measurements',
      columns: [
        { name: 'id', type: 'INTEGER', primaryKey: true },
        { name: 'nut_id', type: 'INTEGER', notNull: true },
        { name: 'lot_no', type: 'TEXT' },
        { name: 'measured_projection_height', type: 'REAL' },
        { name: 'measured_projection_width', type: 'REAL' },
        { name: 'measured_projection_count', type: 'INTEGER' },
        { name: 'measurement_date', type: 'TEXT' },
        { name: 'measured_by', type: 'TEXT' },
        { name: 'status', type: 'TEXT' },
        { name: 'note', type: 'TEXT' },
        { name: 'photo_uri', type: 'TEXT' },
      ],
    },
  ],
};

