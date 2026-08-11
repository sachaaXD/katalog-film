/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Hook bantu pilih warna sesuai tema terang/gelap.
export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const theme = useColorScheme() ?? 'light';
  const colorFromProps = props[theme];

  if (colorFromProps) {
    // Jika warna khusus dikirim, pakai warna tersebut.
    return colorFromProps;
  } else {
    // Kalau tidak, ambil warna default dari tema.
    return Colors[theme][colorName];
  }
}
