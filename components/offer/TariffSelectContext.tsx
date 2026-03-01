"use client";

import { createContext, useContext, useState, useCallback } from "react";

interface TariffSelectContextValue {
  selectedTariffId: string | null;
  setSelectedTariffId: (id: string) => void;
  scrollToForm: () => void;
  selectAndScrollToForm: (id: string) => void;
}

const TariffSelectContext = createContext<TariffSelectContextValue | null>(null);

export function TariffSelectProvider({
  children,
  onScrollToForm,
}: {
  children: React.ReactNode;
  onScrollToForm: () => void;
}) {
  const [selectedTariffId, setSelectedTariffIdState] = useState<string | null>(null);

  const setSelectedTariffId = useCallback((id: string) => {
    setSelectedTariffIdState(id);
  }, []);

  const scrollToForm = useCallback(() => {
    onScrollToForm();
  }, [onScrollToForm]);

  const selectAndScrollToForm = useCallback(
    (id: string) => {
      setSelectedTariffIdState(id);
      requestAnimationFrame(() => onScrollToForm());
    },
    [onScrollToForm]
  );

  const value: TariffSelectContextValue = {
    selectedTariffId,
    setSelectedTariffId,
    scrollToForm,
    selectAndScrollToForm,
  };

  return (
    <TariffSelectContext.Provider value={value}>
      {children}
    </TariffSelectContext.Provider>
  );
}

export function useTariffSelect() {
  const ctx = useContext(TariffSelectContext);
  if (!ctx) throw new Error("useTariffSelect must be used within TariffSelectProvider");
  return ctx;
}
