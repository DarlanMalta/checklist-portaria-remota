// src/config/checklistConfig.js

export const SECTIONS = [
  "Porta Social Externa",
  "Porta Social Interna",
  "Portão Veicular 1",
  "Portão Veicular 2",
];

export const ITEM_GROUPS = {
  Motor: [
    "Fixação",
    "Fixação do braço",
    "Lubrificação",
    "Curso completo",
  ],
  Interfones: [
    "Fixação",
    "Volumes",
    "Cortes",
  ],
  Sensores: [
    "Abriu",
    "Fechou",
    "Permanece aberta",
    "Gerou evento",
  ],
  Estrutural: [
    "Empenado",
    "Quebrado",
    "Cremalheira",
    "Roldanas",
    "Trilho",
    "Batedor",
  ],
  "Facial / Biometria": [
    "Fixação",
    "Alimentação",
    "Autenticação",
    "SIP registrada",
  ],
  Eletroimã: [
    "Fixação",
    "Travando",
    "Teste de pressão",
  ],
  Comandos: [
    "Abertura",
    "Ativa permanece aberto",
    "Desativa permanece aberto",
  ],
  Programação: [
    "Temporização",
    "Rampa",
    "Potência abertura",
    "Potência fechamento",
  ],
};