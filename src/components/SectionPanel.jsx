// src/components/SectionPanel.jsx

import { useChecklist } from "../context/ChecklistContext";
import { ITEM_GROUPS } from "../config/checklistConfig";
import styles from "../styles/SectionPanel.module.css";

function SectionPanel({ section }) {
  const { answers, handleCheck, handleObservation } = useChecklist();

  return (
    <div className={styles.container}>
      {Object.entries(ITEM_GROUPS).map(([group, items]) => {
        const checkedCount = items.filter(
          (item) => answers[section][group][item]
        ).length;

        return (
          <div key={group} className={styles.group}>
            <div className={styles.groupHeader}>
              <h4 className={styles.groupTitle}>{group}</h4>
              <span className={styles.groupCounter}>
                {checkedCount}/{items.length}
              </span>
            </div>

            <div className={styles.itemList}>
              {items.map((item) => {
                const isChecked = answers[section][group][item];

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