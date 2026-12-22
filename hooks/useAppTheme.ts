'use client';

import { usePlatinum } from '@/context/PlatinumContext';
import { THEME_LIST, getThemeDefinition } from '@/lib/themes';

export function useAppTheme() {
  const { progress, setTheme } = usePlatinum();
  const theme = getThemeDefinition(progress.theme);

  return {
    themeId: theme.id,
    theme,
    tokens: theme.tokens,
    setTheme,
    availableThemes: THEME_LIST,
  };
}
