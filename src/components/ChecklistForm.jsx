// src/components/ChecklistForm.jsx

import { useState } from "react";
import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS } from "../config/checklistConfig";
import SectionPanel from "./SectionPanel";

function ChecklistForm() {
  const { setCurrentStep } = useChecklist();

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const currentSection = SECTIONS[currentSectionIndex];
  const isFirst = currentSectionIndex === 0;
  const isLast = currentSectionIndex === SECTIONS.length - 1;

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
    <div>
      <h2>Checklist</h2>

      <p>
        Seção {currentSectionIndex + 1} de {SECTIONS.length}
      </p>

      <h3>{currentSection}</h3>

      <SectionPanel section={currentSection} />

      <div>
        <button onClick={handlePrev} disabled={isFirst}>
          Anterior
        </button>

        <button onClick={handleNext}>
          {isLast ? "Finalizar" : "Próximo"}
        </button>
      </div>
    </div>
  );
}

export default ChecklistForm;