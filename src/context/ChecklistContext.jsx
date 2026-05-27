// src/context/ChecklistContext.jsx

import { createContext, useContext, useState } from "react";
import { SECTIONS, ITEM_GROUPS } from "../config/checklistConfig";

// Gera o estado inicial de respostas vazio a partir da config
function buildInitialState() {
  const state = {};

  for (const section of SECTIONS) {
    state[section] = {};

    for (const [group, items] of Object.entries(ITEM_GROUPS)) {
      state[section][group] = {};

      for (const item of items) {
        state[section][group][item] = false;
      }
    }
  }

  return state;
}

// Cria o contexto
const ChecklistContext = createContext();

// Provider — envolve a aplicação e disponibiliza o estado
export function ChecklistProvider({ children }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [identification, setIdentification] = useState({
    name: "",
    condo: "",
    date: "",
  });
  const [answers, setAnswers] = useState(buildInitialState());

  // Atualiza um item específico no estado de respostas
  function handleCheck(section, group, item, value) {
    setAnswers((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [group]: {
          ...prev[section][group],
          [item]: value,
        },
      },
    }));
  }

  return (
    <ChecklistContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        identification,
        setIdentification,
        answers,
        handleCheck,
      }}
    >
      {children}
    </ChecklistContext.Provider>
  );
}

// Hook customizado para consumir o contexto
export function useChecklist() {
  return useContext(ChecklistContext);
}