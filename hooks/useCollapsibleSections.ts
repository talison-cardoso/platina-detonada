'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { useIsMounted } from '@/hooks/useIsMounted';

const EMPTY_MAP: Record<string, boolean> = {};
const mapCache = new Map<string, Record<string, boolean>>();
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readFromStorage(storageKey: string): Record<string, boolean> {
  if (typeof window === 'undefined') return EMPTY_MAP;
  const cached = mapCache.get(storageKey);
  if (cached) return cached;

  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      mapCache.set(storageKey, EMPTY_MAP);
      return EMPTY_MAP;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      mapCache.set(storageKey, EMPTY_MAP);
      return EMPTY_MAP;
    }
    const clean: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'boolean') {
        clean[k] = v;
      }
    }
    mapCache.set(storageKey, clean);
    return clean;
  } catch {
    return EMPTY_MAP;
  }
}

function writeToStorage(storageKey: string, nextMap: Record<string, boolean>) {
  mapCache.set(storageKey, nextMap);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }
  notifyListeners();
}

function getServerSnapshot(): Record<string, boolean> {
  return EMPTY_MAP;
}

export function useCollapsibleSections(
  defaultExpanded: boolean,
  storageKey?: string
) {
  const isMounted = useIsMounted();
  const [localMap, setLocalMap] = useState<Record<string, boolean>>(EMPTY_MAP);

  const getClientSnapshot = useCallback(
    () => (storageKey ? readFromStorage(storageKey) : EMPTY_MAP),
    [storageKey]
  );

  const storedMap = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const activeMap = storageKey
    ? isMounted
      ? storedMap
      : EMPTY_MAP
    : localMap;

  const isOpen = useCallback(
    (id: string, fallback = defaultExpanded) =>
      id in activeMap ? activeMap[id] : fallback,
    [activeMap, defaultExpanded]
  );

  const setOpen = useCallback(
    (id: string, open: boolean) => {
      if (storageKey) {
        const current = readFromStorage(storageKey);
        if (current[id] === open) return;
        writeToStorage(storageKey, { ...current, [id]: open });
        return;
      }
      setLocalMap((prev) => ({ ...prev, [id]: open }));
    },
    [storageKey]
  );

  const toggle = useCallback(
    (id: string, fallback = defaultExpanded) => {
      if (storageKey) {
        const current = readFromStorage(storageKey);
        const currentValue = id in current ? current[id] : fallback;
        writeToStorage(storageKey, { ...current, [id]: !currentValue });
        return;
      }
      setLocalMap((prev) => {
        const currentValue = id in prev ? prev[id] : fallback;
        return { ...prev, [id]: !currentValue };
      });
    },
    [defaultExpanded, storageKey]
  );

  const setAll = useCallback(
    (ids: string[], open: boolean) => {
      if (storageKey) {
        const current = readFromStorage(storageKey);
        const nextMap = { ...current };
        for (const id of ids) {
          nextMap[id] = open;
        }
        writeToStorage(storageKey, nextMap);
        return;
      }
      setLocalMap((prev) => {
        const nextMap = { ...prev };
        for (const id of ids) {
          nextMap[id] = open;
        }
        return nextMap;
      });
    },
    [storageKey]
  );

  return { isOpen, setOpen, toggle, setAll };
}
