import { useCallback, useEffect, useState } from "react";
import { categorize, SEED_HISTORY } from "@/lib/catalog";
import type { AddedVia, CommandLogEntry, HistoryEntry, ShoppingItem } from "@/lib/types";

const STORAGE_KEY = "shopvoice.state.v1";

interface PersistedState {
  items: ShoppingItem[];
  history: HistoryEntry[];
  log: CommandLogEntry[];
}

function newId() {
  return Math.random().toString(36).slice(2, 10);
}

function makeItem(
  name: string,
  quantity: number,
  unit: string | null,
  addedVia: AddedVia,
): ShoppingItem {
  const now = new Date().toISOString();
  return {
    id: newId(),
    name: name.trim().replace(/^\w/, (c) => c.toUpperCase()),
    quantity: Math.max(1, Math.round(quantity)),
    unit,
    category: categorize(name),
    completed: false,
    addedVia,
    createdAt: now,
    updatedAt: now,
  };
}

function seedState(): PersistedState {
  return {
    items: [
      makeItem("milk", 2, "bottle", "manual"),
      makeItem("bread", 1, "loaf", "manual"),
      makeItem("apples", 5, null, "manual"),
    ],
    history: SEED_HISTORY,
    log: [],
  };
}

export function useShoppingList() {
  const [state, setState] = useState<PersistedState>(() => seedState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setState(JSON.parse(raw) as PersistedState);
    } catch {
      /* corrupted storage — keep the seeded demo state */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable — state stays in memory */
    }
  }, [state, hydrated]);

  const findItem = useCallback(
    (name: string) => {
      const query = name.toLowerCase().trim();
      return state.items.find(
        (item) =>
          item.name.toLowerCase() === query ||
          item.name.toLowerCase().includes(query) ||
          query.includes(item.name.toLowerCase()),
      );
    },
    [state.items],
  );

  const addItem = useCallback(
    (name: string, quantity = 1, unit: string | null = null, addedVia: AddedVia = "manual") => {
      const created = makeItem(name, quantity, unit, addedVia);
      setState((prev) => {
        const existing = prev.items.find(
          (item) => item.name.toLowerCase() === created.name.toLowerCase(),
        );
        if (existing) {
          return {
            ...prev,
            items: prev.items.map((item) =>
              item.id === existing.id
                ? {
                    ...item,
                    quantity: item.quantity + created.quantity,
                    unit: unit ?? item.unit,
                    updatedAt: created.updatedAt,
                  }
                : item,
            ),
          };
        }
        return { ...prev, items: [...prev.items, created] };
      });
      return created;
    },
    [],
  );

  const removeItem = useCallback((id: string) => {
    setState((prev) => ({ ...prev, items: prev.items.filter((item) => item.id !== id) }));
  }, []);

  const updateItem = useCallback((id: string, patch: Partial<ShoppingItem>) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item,
      ),
    }));
  }, []);

  const toggleItem = useCallback((id: string) => {
    setState((prev) => {
      const target = prev.items.find((item) => item.id === id);
      if (!target) return prev;
      const completed = !target.completed;
      const history = completed
        ? [
            ...prev.history,
            {
              item: target.name.toLowerCase(),
              quantity: target.quantity,
              category: target.category,
              purchasedAt: new Date().toISOString(),
            },
          ]
        : prev.history;
      return {
        ...prev,
        history,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, completed, updatedAt: new Date().toISOString() } : item,
        ),
      };
    });
  }, []);

  const clearList = useCallback(() => {
    setState((prev) => ({ ...prev, items: [] }));
  }, []);

  const logCommand = useCallback((entry: Omit<CommandLogEntry, "id" | "at">) => {
    setState((prev) => ({
      ...prev,
      log: [{ ...entry, id: newId(), at: new Date().toISOString() }, ...prev.log].slice(0, 12),
    }));
  }, []);

  const resetDemo = useCallback(() => setState(seedState()), []);

  return {
    items: state.items,
    history: state.history,
    log: state.log,
    hydrated,
    findItem,
    addItem,
    removeItem,
    updateItem,
    toggleItem,
    clearList,
    logCommand,
    resetDemo,
  };
}