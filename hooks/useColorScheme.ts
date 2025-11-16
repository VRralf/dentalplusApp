import { useColorScheme as useRNColorScheme } from 'react-native';

/**
 * Hook para obtener el esquema de color actual (light/dark)
 * Retorna 'light' por defecto si no se puede determinar
 */
export function useColorScheme() {
  const colorScheme = useRNColorScheme();
  return colorScheme ?? 'light';
}
