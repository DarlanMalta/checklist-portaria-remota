// src/components/SectionPanel.jsx
//IMPORTS NECESSÁRIOS
import { useChecklist } from "../context/ChecklistContext";
import { ITEM_GROUPS } from "../config/checklistConfig";
import styles from "../styles/SectionPanel.module.css";


function SectionPanel({ section }) {
  const { answers, handleCheck, handleObservation } = useChecklist();
  // TELA RESPONSÁVEL POR RENDERIZAR O CONTEÚDO PRINCIPAL DAS SECTIONS E ITEM_GROUPS, A CURRENT SECTION
  return (
    //MAP QUE ITERA SOB GROUPS
    <div className={styles.container}>
      {Object.entries(ITEM_GROUPS).map(([group, items]) => {
        const checkedCount = items.filter(
          (item) => answers[section][group][item]
        ).length;
// RETURN DO MAP GROUPS, PARA CADA GRUPO RETORNA UM CARD
        return (
          <div key={group} className={styles.group}>
            <div className={styles.groupHeader}>
              <h4 className={styles.groupTitle}>{group}</h4>
              <span className={styles.groupCounter}>
                {checkedCount}/{items.length}
              </span>
            </div>
            {/* MAP QUE ITERA SOB ITEMS */}
            <div className={styles.itemList}>
              {items.map((item) => {
                const isChecked = answers[section][group][item];
                
              //  RETURN DO MAP ITEMS, PARA CADA ITEM RETORNA UM CHECKBOX
                return (
                  <label
                    key={item}
                    className={`${styles.item} ${isChecked ? styles.itemChecked : ""}`}
                  >
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={isChecked}
                      onChange={(e) =>
                        handleCheck(section, group, item, e.target.checked)
                      }
                    />
                    <span
                      className={`${styles.itemLabel} ${isChecked ? styles.itemLabelChecked : ""}`}
                    >
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
{/* // TEXTAREA DE OBSERVAÇÕES */}
      <div className={styles.observationsContainer}>
        <label className={styles.observationsLabel}>Observações</label>
        <textarea
          className={styles.textarea}
          value={answers[section].observacoes}
          onChange={(e) => handleObservation(section, e.target.value)}
          placeholder="Observações sobre esta seção..."
        />
      </div>
    </div>
  );
}

export default SectionPanel;