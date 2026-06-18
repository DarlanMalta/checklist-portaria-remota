// src/components/Summary.jsx
//IMPORTS NECESSÁRIOS
import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS, ITEM_GROUPS } from "../config/checklistConfig";
import styles from "../styles/Summary.module.css";

function Summary() {
  //IMPORTS DO CONTEXT
  const { identification, answers, setCurrentStep } = useChecklist();
  //LOG DE RETORNO 
  function handleSend() {
    console.log("Identificação:", identification);
    console.log("Respostas:", answers);
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Resumo do Checklist</h2>
        <span className={styles.accent} />
      </div>

      <div className={styles.content}>

      {/* SETTA OS ESTADOS DO STATE "IDENTIFICATION" DO CONTEXT E OS EXIBE */}
        <div className={styles.identification}>
          <div className={styles.identificationRow}>
            <span className={styles.identificationLabel}>Técnico</span>
            <span className={styles.identificationValue}>{identification.name}</span>
          </div>
          <div className={styles.identificationRow}>
            <span className={styles.identificationLabel}>Condomínio</span>
            <span className={styles.identificationValue}>{identification.condo}</span>
          </div>
          <div className={styles.identificationRow}>
            <span className={styles.identificationLabel}>Data</span>
            <span className={styles.identificationValue}>{identification.date}</span>
          </div>
        </div>

        {SECTIONS.map((section) => {
          // VARIAVEL QUE RETORNA UM VALOR BOOLEANO, VERIFICANDO QUAIS CAMPOS FORAM MARCADOS
          const hasAnyChecked = Object.entries(ITEM_GROUPS).some(([group, items]) =>
            items.some((item) => answers[section][group][item])
          );
// RETURN DO MAP, RETORNA OS VALORES MARCADOS
          return (
            <div key={section} className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{section}</h3>
              </div>

              {!hasAnyChecked && (
                <p className={styles.emptySection}>Nenhum item verificado</p>
              )}

              {Object.entries(ITEM_GROUPS).map(([group, items]) => {
                const checkedItems = items.filter(
                  (item) => answers[section][group][item]
                );

                // SE O GRUPO NÃO TEM NENHUM ITEM MARCADO RETORNA NULL
                if (checkedItems.length === 0) return null;
                //SE TEM ITEM MARCADO, RETORNA O ITEM
                return (
                  <div key={group} className={styles.group}>
                    <p className={styles.groupTitle}>{group}</p>
                    {checkedItems.map((item) => (
                      <div key={item} className={styles.item}>
                        <span className={styles.itemIcon}>✔</span>
                        {item}
                      </div>
                    ))}
                  </div>
                );
              })}
{/* OBSERVAÇÕES DE CADA SECTION */}
              {answers[section].observacoes && (
                <div className={styles.observations}>
                  <p className={styles.observationsLabel}>Observações</p>
                  <p className={styles.observationsText}>
                    {answers[section].observacoes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
{/* FOOTER CONTROLA A PÁGINA E ENVIA O RELATÓRIO */}
      <div className={styles.footer}>
        <button
          className={styles.buttonSecondary}
          onClick={() => setCurrentStep(2)}
        >
          Voltar
        </button>
        <button
          className={styles.buttonPrimary}
          onClick={handleSend}
        >
          Enviar Relatório
        </button>
      </div>
    </div>
  );
}

export default Summary;