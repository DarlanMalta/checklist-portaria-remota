// src/components/SectionPanel.jsx

import { useChecklist } from "../context/ChecklistContext";
import { ITEM_GROUPS } from "../config/checklistConfig";

function SectionPanel({ section }) {
  const { answers, handleCheck, handleObservation} = useChecklist();

  return (
    <div>
      {Object.entries(ITEM_GROUPS).map(([group, items]) => (
        <div key={group}>
          <h4>{group}</h4>

          {items.map((item) => (
            <div key={item}>
              <label>
                <input
                  type="checkbox"
                  checked={answers[section][group][item]}
                  onChange={(e) =>
                    handleCheck(section, group, item, e.target.checked)
                  }
                />
                {item}
              </label>
            </div>
          ))}
        </div>
      ))}

      <div>
        <label>Observações</label>
        <textarea
  value={answers[section].observacoes}
  onChange={(e) => handleObservation(section, e.target.value)}
  placeholder="Observações sobre esta seção..."
/>
      </div>
    </div>
  );
}

export default SectionPanel;