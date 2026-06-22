// src/components/Summary.jsx

// IMPORTS NECESSÁRIOS
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useChecklist } from "../context/ChecklistContext";
import { SECTIONS, ITEM_GROUPS } from "../config/checklistConfig";
import styles from "../styles/Summary.module.css";

// CHAVES DO EMAILJS — IDENTIFICAM O SERVIÇO, TEMPLATE E CONTA
const SERVICE_ID = "service_visbfts";
const TEMPLATE_ID = "template_7fympvu";
const PUBLIC_KEY = "o50glP9unB2Sc715y";

function Summary() {
  // IMPORTS DO CONTEXT
  const { identification, answers, setCurrentStep, resetChecklist } = useChecklist();

  // ESTADOS QUE CONTROLAM O FEEDBACK VISUAL DO BOTÃO DE ENVIO
  const [sending, setSending] = useState(false); // TRUE ENQUANTO O E-MAIL ESTÁ SENDO ENVIADO
  const [sent, setSent] = useState(false);       // TRUE QUANDO O ENVIO FOI BEM SUCEDIDO
  const [error, setError] = useState(false);     // TRUE SE ALGO DER ERRADO NO ENVIO

  // MONTA O TEXTO DO RELATÓRIO PERCORRENDO TODAS AS SEÇÕES E GRUPOS
  // RETORNA UMA STRING FORMATADA QUE VAI PARA O TEMPLATE DO EMAILJS
  function buildRelatorio() {
    let texto = "";

    for (const section of SECTIONS) {
      texto += `\n📍 ${section}\n`;
      texto += `${"─".repeat(30)}\n`;

      for (const [group, items] of Object.entries(ITEM_GROUPS)) {
        // FILTRA APENAS OS ITENS MARCADOS DO GRUPO
        const checkedItems = items.filter(
          (item) => answers[section][group][item]
        );

        // SE O GRUPO NÃO TEM NENHUM ITEM MARCADO, PULA PARA O PRÓXIMO
        if (checkedItems.length === 0) continue;

        texto += `\n🔧 ${group}\n`;
        for (const item of checkedItems) {
          texto += `  ✅ ${item}\n`;
        }
      }

      // ADICIONA AS OBSERVAÇÕES DA SEÇÃO SE HOUVER
      if (answers[section].observacoes) {
        texto += `\n📝 Observações: ${answers[section].observacoes}\n`;
      }

      texto += "\n";
    }

    return texto;
  }

  // FUNÇÃO DE ENVIO — ASYNC POIS O EMAILJS É UMA OPERAÇÃO ASSÍNCRONA
  async function handleSend() {
    setSending(true);
    setError(false);

    // MONTA O OBJETO COM OS DADOS QUE VÃO PARA O TEMPLATE DO EMAILJS
    // CADA CHAVE CORRESPONDE A UMA VARIÁVEL {{}} NO TEMPLATE
    const templateParams = {
      data: identification.date,
      tecnico: identification.name,
      condominio: identification.condo,
      relatorio: buildRelatorio(),
    };

    try {
  // ENVIA O E-MAIL VIA EMAILJS
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
  setSent(true); // MOSTRA "ENVIADO ✔" POR 2 SEGUNDOS ANTES DE RESETAR
  setTimeout(() => {
    resetChecklist(); // ZERA TUDO E VOLTA PARA A TELA 1
  }, 2000);
} catch (err) {
  console.error("Erro ao enviar:", err);
  setError(true); // ALGO DEU ERRADO
} finally {
  setSending(false); // SEMPRE DESATIVA O ESTADO DE ENVIO AO FINALIZAR
}
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Resumo do Checklist</h2>
        <span className={styles.accent} />
      </div>

      <div className={styles.content}>

        {/* EXIBE OS DADOS DE IDENTIFICAÇÃO DO CONTEXT */}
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
          // VARIÁVEL BOOLEANA QUE VERIFICA SE HÁ ALGUM ITEM MARCADO NA SEÇÃO
          const hasAnyChecked = Object.entries(ITEM_GROUPS).some(([group, items]) =>
            items.some((item) => answers[section][group][item])
          );

          // RETURN DO MAP EXTERNO — RENDERIZA O CARD DE CADA SEÇÃO
          return (
            <div key={section} className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>{section}</h3>
              </div>

              {/* SE NENHUM ITEM FOI MARCADO NA SEÇÃO, EXIBE AVISO */}
              {!hasAnyChecked && (
                <p className={styles.emptySection}>Nenhum item verificado</p>
              )}

              {Object.entries(ITEM_GROUPS).map(([group, items]) => {
                // FILTRA APENAS OS ITENS MARCADOS DO GRUPO
                const checkedItems = items.filter(
                  (item) => answers[section][group][item]
                );

                // SE O GRUPO NÃO TEM NENHUM ITEM MARCADO, NÃO RENDERIZA NADA
                if (checkedItems.length === 0) return null;

                // SE TEM ITENS MARCADOS, RENDERIZA O CARD DO GRUPO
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

              {/* OBSERVAÇÕES DA SEÇÃO — SÓ RENDERIZA SE O CAMPO NÃO ESTIVER VAZIO */}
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

      {/* FOOTER — CONTROLA A NAVEGAÇÃO E O ENVIO DO RELATÓRIO */}
      <div className={styles.footer}>
        <button
          className={styles.buttonSecondary}
          onClick={() => setCurrentStep(2)}
          disabled={sending || sent} // DESABILITA O BOTÃO DURANTE O ENVIO E APÓS O SUCESSO
        >
          Voltar
        </button>

        {/* BOTÃO COM TRÊS ESTADOS: ENVIANDO / ENVIADO / ENVIAR RELATÓRIO */}
        <button
          className={styles.buttonPrimary}
          onClick={handleSend}
          disabled={sending || sent}
        >
          {sending ? "Enviando..." : sent ? "Enviado ✔" : "Enviar Relatório"}
        </button>
      </div>

      {/* MENSAGEM DE ERRO — SÓ APARECE SE O ENVIO FALHAR */}
      {error && (
        <p className={styles.errorMessage}>
          Erro ao enviar. Verifique sua conexão e tente novamente.
        </p>
      )}
    </div>
  );
}

export default Summary;