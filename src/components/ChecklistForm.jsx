// src/components/ChecklistForm.jsx
//IMPORTS NECESSÁRIOS
import { useState, useEffect } from "react";
import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS } from "../config/checklistConfig";
import styles from "../styles/ChecklistForm.module.css";
import SectionPanel from "./SectionPanel";

function ChecklistForm() {
  //MANIPULAÇÃO DA TELA QUE SERÁ EXIBIDA NO MOMENTO
  const { setCurrentStep } = useChecklist();
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  // VARIÁVEIS RESPONSÁVEIS PELA MANIPULAÇÃO
  const currentSection = SECTIONS[currentSectionIndex];
  const isFirst = currentSectionIndex === 0;
  const isLast = currentSectionIndex === SECTIONS.length - 1;

// LEVA O SCROLL AO TOPO AO AVANÇAR A SESSÃO 
useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, [currentSectionIndex]);

  const progress = ((currentSectionIndex + 1) / SECTIONS.length) * 100;
//FUNCTION QUE VOLTA UMA TELA
  function handlePrev() {
    setCurrentSectionIndex((prev) => prev - 1);
  }
//FUNCTION QUE AVANÇA UMA TELA
  function handleNext() {
    if (isLast) {
      setCurrentStep(3);
    } else {
      setCurrentSectionIndex((prev) => prev + 1);
    }
  }

  return (
    <div className={styles.container}>
      {/* DIV DO HEADER, SESSÃO E BARRA DE PROGRESSO */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <h2 className={styles.title}>Checklist</h2>
          <span className={styles.counter}>
            {currentSectionIndex + 1} de {SECTIONS.length}
          </span>
        </div>

        <h3 className={styles.sectionName}>{currentSection}</h3>

        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {/* // TELA RESPONSAVEL POR REDENRIZAR O CONTEÚDO PRINCIPAL DAS SECTIONS E ITEM_GROUPS */}
      <div className={styles.content}>
        <SectionPanel section={currentSection} />
      </div>
      {/* BOTÕES DE PREV E PROX */}
      <div className={styles.footer}>
        <button
          className={styles.buttonSecondary}
          onClick={handlePrev}
          disabled={isFirst}
        >
          Anterior
        </button>
        <button
          className={styles.buttonPrimary}
          onClick={handleNext}
        >
          {isLast ? "Finalizar" : "Próximo"}
        </button>
      </div>
    </div>
  );
}

export default ChecklistForm;