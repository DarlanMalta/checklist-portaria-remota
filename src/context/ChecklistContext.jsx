// src/context/ChecklistContext.jsx

import { createContext, useContext, useState } from "react";
import { SECTIONS, ITEM_GROUPS } from "../config/checklistConfig";

// GERA O ESTADO INICIAL DE RESPOSTAS VAZIO A PARTIR DA CONFIG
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

    state[section].observacoes = "";
  }

  return state;
}

// CRIA O CONTEXT
const ChecklistContext = createContext();

// PROVIDER 
export function ChecklistProvider({ children }) {
  //STATES QUE CONTROLAM AS TELAS E AS RESPOSTAS
  const [currentStep, setCurrentStep] = useState(1);
  const [identification, setIdentification] = useState({
    name: "",
    condo: "",
    date: "",
  });
  const [answers, setAnswers] = useState(buildInitialState());

  // FUNÇÕES QUE ATUALIZAM UM ITEM DO ESTADO DE RESPOSTAS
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
function handleObservation(section, value) {
  setAnswers((prev) => ({
    ...prev,
    [section]: {
      ...prev[section],
      observacoes: value,
    },
  }));
} 
// Adicionar após o handleObservation
function resetChecklist() {
  setIdentification({ name: "", condo: "", date: "" });
  setAnswers(buildInitialState());
  setCurrentStep(1);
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
        handleObservation,
        resetChecklist
      }}
    >
      {children}
    </ChecklistContext.Provider>
  );
}

// HOOK PARA CONSUMIR O CONTEXTO
export function useChecklist() {
  return useContext(ChecklistContext);
}