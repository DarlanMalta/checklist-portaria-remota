// src/components/IdentificationForm.jsx

import { useState } from "react";
import { useChecklist } from "../context/ChecklistContext";
import styles from "../styles/IdentificationForm.module.css";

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
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Checklist Técnico</h1>
        <p className={styles.subtitle}>Preencha as informações para iniciar</p>
        <span className={styles.accent} />
      </div>

      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Nome do técnico</label>
          <input
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite seu nome"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Condomínio</label>
          <input
            className={styles.input}
            type="text"
            value={condo}
            onChange={(e) => setCondo(e.target.value)}
            placeholder="Digite o nome do condomínio"
          />
        </div>

        <button
          className={styles.button}
          onClick={handleAdvance}
          disabled={!isFormValid}
        >
          Avançar
        </button>
      </div>
    </div>
  );
}

export default IdentificationForm;