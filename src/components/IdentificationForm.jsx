// src/components/IdentificationForm.jsx

import { useState } from "react";
import { useChecklist } from "../context/ChecklistContext";

function IdentificationForm() {
  const { setIdentification, setCurrentStep } = useChecklist();

  const [name, setName] = useState("");
  const [condo, setCondo] = useState("");

  function handleAdvance() {
    const date = new Date().toLocaleDateString("pt-BR");

    setIdentification({ name, condo, date });
    setCurrentStep(2);
  }

  const isFormValid = name.trim() !== "" && condo.trim() !== "";

  return (
    <div>
      <h1>Checklist Técnico</h1>
      <h2>Informações Iniciais</h2>

      <div>
        <label>Nome do técnico</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
        />
      </div>

      <div>
        <label>Condomínio</label>
        <input
          type="text"
          value={condo}
          onChange={(e) => setCondo(e.target.value)}
          placeholder="Digite o nome do condomínio"
        />
      </div>

      <button onClick={handleAdvance} disabled={!isFormValid}>
        Avançar
      </button>
    </div>
  );
}

export default IdentificationForm;