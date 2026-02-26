"use client";

import { createContext, useContext, useState } from "react";
import { Header } from "@/components/layout/Header";
import { QuizModal } from "@/components/quiz/QuizModal";

type QuizContextType = {
  isQuizOpen: boolean;
  openQuiz: () => void;
  closeQuiz: () => void;
};

const QuizContext = createContext<QuizContextType | null>(null);

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error("useQuiz must be used within HomeQuizProvider");
  return ctx;
}

export function HomeQuizProvider({ children }: { children: React.ReactNode }) {
  const [isQuizOpen, setQuizOpen] = useState(false);
  return (
    <QuizContext.Provider
      value={{
        isQuizOpen,
        openQuiz: () => setQuizOpen(true),
        closeQuiz: () => setQuizOpen(false),
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}
