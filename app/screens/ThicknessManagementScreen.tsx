type ThicknessRow = {
  id: number;
  value_mm: number;
  description?: string;
  is_active?: number;
};

// This screen is currently a stub because React/expo runtime is not available here.
// It is intentionally kept free from React imports.
export function ThicknessManagementScreen() {
  // When React Native runtime is available, this screen will:
  // 1) call ThicknessRepository.listActive()
  // 2) render list
  // 3) provide create/edit forms
  // 4) call create/update/setActive and refresh
  return null;
}

