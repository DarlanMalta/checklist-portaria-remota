// src/components/ChecklistForm.jsx

import { useState } from "react";
import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS } from "../config/checklistConfig";
import SectionPanel from "./SectionPanel";
import styles from "../styles/ChecklistForm.module.css";

function ChecklistForm() {
  const { setCurrentStep } = useChecklist();

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const currentSection = SECTIONS[currentSectionIndex];
  const isFirst = currentSectionIndex === 0;
  const isLast = currentSectionIndex === SECTIONS.length - 1;

  const progress = ((currentSectionIndex + 1) / SECTIONS.length) * 100;

  function handlePrev() {
    setCurrentSectionIndex((prev) => prev - 1);
  }

  function handleNext() {
    if (isLast) {
      setCurrentStep(3);
    } else {
      setCurrentSectionIndex((prev) => prev + 1);
    }
  }

  return (
    <div className={styles.container}>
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

      <div className={styles.content}>
        <SectionPanel section={currentSection} />
      </div>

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