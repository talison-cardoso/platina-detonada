'use client';

import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/**
 * Retorna false durante o SSR e na primeira etapa de hidratação,
 * passando para true imediatamente no cliente de forma compatível com React 19.
 */
export function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
