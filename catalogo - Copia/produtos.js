/*
  ARQUIVO DE PRODUTOS: para incluir, retirar ou alterar um traje, edite só este arquivo.
  - codigo: referência única da peça (vai na mensagem do WhatsApp)
  - categoria: uma das chaves de CATEGORIAS
  - foto: foto da peça. Se não existir, o site usa imagens/padrao/<categoria>.webp
*/
const CONFIG = {
  loja: "Maison Gala",
  whatsapp: "5521990240092" // DDI + DDD + número, só dígitos
};

const CATEGORIAS = {
  smoking: "Smokings",
  terno: "Ternos de gala",
  fraque: "Fraques",
  acessorios: "Acessórios"
};

const PRODUTOS = [
  { codigo: "SM-001", nome: "Smoking clássico preto com lapela de cetim", categoria: "smoking", foto: "imagens/trajes/SM-001.webp" },
  { codigo: "SM-002", nome: "Smoking azul-noite com gravata borboleta", categoria: "smoking", foto: "imagens/trajes/SM-002.webp" },
  { codigo: "SM-003", nome: "Smoking trespassado com colete", categoria: "smoking", foto: "imagens/trajes/SM-003.webp" },
  { codigo: "TG-001", nome: "Terno de gala cinza-chumbo", categoria: "terno", foto: "imagens/trajes/TG-001.webp" },
  { codigo: "TG-002", nome: "Terno azul-marinho slim", categoria: "terno", foto: "imagens/trajes/TG-002.webp" },
  { codigo: "TG-003", nome: "Terno preto de três peças", categoria: "terno", foto: "imagens/trajes/TG-003.webp" },
  { codigo: "FQ-001", nome: "Fraque cinza para cerimônias de dia", categoria: "fraque", foto: "imagens/trajes/FQ-001.webp" },
  { codigo: "FQ-002", nome: "Fraque preto com colete", categoria: "fraque", foto: "imagens/trajes/FQ-002.webp" },
  { codigo: "AC-001", nome: "Gravata borboleta de seda", categoria: "acessorios", foto: "imagens/trajes/AC-001.webp" },
  { codigo: "AC-002", nome: "Abotoaduras e lenço de bolso", categoria: "acessorios", foto: "imagens/trajes/AC-002.webp" },
  { codigo: "AC-003", nome: "Sapato oxford de verniz", categoria: "acessorios", foto: "imagens/trajes/AC-003.webp" },
  { codigo: "AC-004", nome: "Suspensório e faixa de smoking (cummerbund)", categoria: "acessorios", foto: "imagens/trajes/AC-004.webp" }
];
