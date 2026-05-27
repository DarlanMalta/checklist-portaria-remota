// src/components/Summary.jsx

import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS, ITEM_GROUPS } from "../config/checklistConfig";

function Summary() {
  const { identification, answers, setCurrentStep } = useChecklist();

  function handleSend() {
    console.log("Identificação:", identification);
    console.log("Respostas:", answers);
  }

  return (
    <div>
      <h2>Resumo do Checklist</h2>

      <div>
        <p><strong>Técnico:</strong> {identification.name}</p>
        <p><strong>Condomínio:</strong> {identification.condo}</p>
        <p><strong>Data:</strong> {identification.date}</p>
      </div>

      {SECTIONS.map((section) => (
        <div key={section}>
          <h3>{section}</h3>

          {Object.entries(ITEM_GROUPS).map(([group, items]) => {
            const checkedItems = items.filter(
              (item) => answers[section][group][item] === true
            );

            if (checkedItems.length === 0) return null;

            return (
              <div key={group}>
                <h4>{group}</h4>
                {checkedItems.map((item) => (
                  <p key={item}>✔ {item}</p>
                ))}
              </div>
            );
          })}

          {answers[section].observacoes && (
            <p>
              <strong>Observações:</strong> {answers[section].observacoes}
            </p>
          )}
        </div>
      ))}

      <div>
        <button onClick={() => setCurrentStep(2)}>Voltar</button>
        <button onClick={handleSend}>Enviar Relatório</button>
      </div>
    </div>
  );
}

export default Summary;