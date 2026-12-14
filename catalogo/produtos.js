const CONFIG = {
  loja: "Maison Gala",
  whatsapp: "5521990240092"
};

const GRUPOS = [
  {
    id: "noivas",
    numero: "01",
    titulo: "Noivas",
    destaque: "O vestido para o seu grande dia",
    descricao: "Uma seleção de silhuetas, tecidos e detalhes para encontrar o vestido que traduz a sua história.",
    foto: "imagens/capa-sessao-noivas.webp",
    
    sections: [
      {
        id: "vestidos-de-noiva",
        titulo: "Vestidos de noiva",
        descricao: "Do romantismo da renda à elegância de linhas minimalistas.",
        produtos: [
          { ref: "NV-001", nome: "Clássico em renda", descricao: "Renda delicada e caimento atemporal para uma cerimônia inesquecível.", foto: "imagens/vestido-frente.webp", fotos: ["imagens/vestido-frente.webp", "imagens/vestido1.webp", "imagens/vestido2.webp", "imagens/vestido3.webp"] },
          { ref: "NV-002", nome: "Silhueta romântica", descricao: "Volume suave, acabamento delicado e presença em cada detalhe.", foto: "imagens/capa-card-noivas.webp" },
          { ref: "NV-003", nome: "Elegância essencial", descricao: "Uma inspiração de linhas limpas para celebrar com leveza.", foto: "imagens/capa-card-noivas.webp" },
          { ref: "NV-005", nome: "Romance em cada detalhe", descricao: "Uma proposta delicada para uma cerimônia cheia de significado.", foto: "imagens/capa-card-noivas.webp" },
        ]
      },
      {
        id: "complementos-da-noiva",
        titulo: "Complementos da noiva",
        descricao: "Véus, detalhes e acessórios que completam a produção.",
        produtos: [
          { ref: "NV-004", nome: "Véu e detalhes de cerimônia", descricao: "Complementos para harmonizar com o vestido escolhido.", foto: "imagens/acessorios-noivas.webp" }
        ]
      }
    ]
  },
  {
    id: "madrinhas-maes",
    numero: "02",
    titulo: "Madrinhas e mães",
    destaque: "Elegância para celebrar junto",
    descricao: "Vestidos para madrinhas, mães dos noivos e convidadas, em diferentes comprimentos, cores e estilos.",
    foto: "imagens/capa-madrinha.webp",
    sections: [
      {
        id: "vestidos-de-madrinha",
        titulo: "Vestidos de madrinha",
        descricao: "Longos de gala em tons que conversam com a paleta da celebração.",
        produtos: [
          { ref: "MM-001", nome: "Longo rosa de cerimônia", descricao: "Uma inspiração fluida para composições de madrinhas.", foto: "imagens/madrinha.webp" },
          { ref: "MM-002", nome: "Longo verde esmeralda", descricao: "Cor profunda e caimento elegante para celebrações noturnas.", foto: "imagens/madrinha.webp" },
          { ref: "MM-008", nome: "Longo para cerimônia ao entardecer", descricao: "Uma silhueta fluida para acompanhar a celebração com leveza.", foto: "imagens/madrinha.webp" },
          { ref: "MM-009", nome: "Elegância em tom rosé", descricao: "Uma opção romântica para compor a paleta do cortejo.", foto: "imagens/madrinha.webp" }
        ]
      },
      {
        id: "vestidos-para-maes",
        titulo: "Vestidos para mães",
        descricao: "Opções para mães da noiva e do noivo, com mais cobertura e tons sóbrios.",
        produtos: [
          { ref: "MM-003", nome: "Elegância em azul profundo", descricao: "Uma proposta sofisticada, com mangas e cobertura equilibrada.", foto: "imagens/mae.webp" }
        ]
      },
      {
        id: "vestidos-de-formatura",
        titulo: "Vestidos de formatura",
        descricao: "Modelos para celebrar conquistas com personalidade.",
        produtos: [
          { ref: "MM-004", nome: "Longo de festa", descricao: "Uma inspiração de gala para uma noite especial.", foto: "imagens/mae.webp" }
        ]
      },
      {
        id: "vestidos-de-festa",
        titulo: "Vestidos de festa",
        descricao: "Silhuetas midi e curtas para diferentes ocasiões.",
        produtos: [
          { ref: "MM-005", nome: "Midi em verde profundo", descricao: "Uma opção elegante para cerimônias e recepções.", foto: "imagens/mae.webp" }
        ]
      },
      {
        id: "plus-size",
        titulo: "Plus size",
        descricao: "Uma categoria própria, com diferentes estilos e atenção ao caimento.",
        produtos: [
          { ref: "MM-006", nome: "Vestido de festa plus size", descricao: "Uma inspiração de gala pensada para valorizar diferentes silhuetas.", foto: "imagens/mae.webp" }
        ]
      },
      {
        id: "acessorios-femininos",
        titulo: "Acessórios",
        descricao: "Clutches, bijuterias, estolas, sapatos e tiaras para finalizar a produção.",
        produtos: [
          { ref: "MM-007", nome: "Detalhes para a ocasião", descricao: "Acessórios para compor o visual com harmonia.", foto: "imagens/acessorios-madrinha.webp" }
        ]
      }
    ]
  },
  {
    id: "noivos-padrinhos",
    numero: "03",
    titulo: "Noivos e padrinhos",
    destaque: "Alfaiataria para grandes ocasiões",
    descricao: "Do black tie às cerimônias diurnas, explore trajes formais e acessórios para o cortejo.",
    foto: "imagens/Smoking clássico com lapela de cetim.webp",
    sections: [
      {
        id: "smokings",
        titulo: "Smokings",
        descricao: "Black tie clássico, azul-noite e versões contemporâneas.",
        produtos: [
          { ref: "NP-001", nome: "Smoking clássico com lapela de cetim", descricao: "Uma referência atemporal para eventos black tie.", foto: "imagens/Smoking clássico com lapela de cetim.webp" },
          { ref: "NP-002", nome: "Smoking azul-noite", descricao: "Uma leitura contemporânea da alfaiataria formal.", foto: "imagens/Smoking azul-noite.webp" },
          { ref: "NP-003", nome: "Smoking trespassado", descricao: "Estrutura marcante para ocasiões de gala.", foto: "imagens/Smoking trespassado.webp" },
          { ref: "NP-011", nome: "Smoking para celebração black tie", descricao: "Uma escolha clássica para cerimônias e noites de gala.", foto: "imagens/Smoking clássico com lapela de cetim.webp" }
        ]
      },
      {
        id: "ternos-de-gala",
        titulo: "Ternos de gala",
        descricao: "Alfaiataria clássica em tons sóbrios e cortes elegantes.",
        produtos: [
          { ref: "NP-004", nome: "Terno cinza-chumbo", descricao: "Uma escolha versátil para cerimônias formais.", foto: "imagens/Terno de gala cinza-chumbo.webp" },
          { ref: "NP-005", nome: "Terno azul-marinho", descricao: "Elegância clássica em uma tonalidade profunda.", foto: "imagens/Terno azul-marinho.webp" },
          { ref: "NP-006", nome: "Terno de três peças", descricao: "Colete e acabamento tradicional para um visual completo.", foto: "imagens/Terno clássico de três peças.webp" },
          { ref: "NP-012", nome: "Alfaiataria para momentos especiais", descricao: "Uma composição clássica para celebrar com elegância.", foto: "imagens/Terno azul-marinho.webp" }
        ]
      },
      {
        id: "fraques-e-casacas",
        titulo: "Fraques e casacas",
        descricao: "Trajes de cerimônia para eventos formais e celebrações durante o dia.",
        produtos: [
          { ref: "NP-007", nome: "Fraque para cerimônias de dia", descricao: "Uma referência tradicional para cerimônias diurnas.", foto: "imagens/Fraque para cerimônias de dia.webp" }
        ]
      },
      {
        id: "casamento-e-formatura",
        titulo: "Casamento e formatura",
        descricao: "Ternos em cores claras e tons de azul para celebrações especiais.",
        produtos: [
          { ref: "NP-008", nome: "Terno azul para celebrações", descricao: "Uma proposta contemporânea para casamentos e formaturas.", foto: "imagens/Terno azul-marinho.webp" },
          { ref: "NP-009", nome: "Terno clássico com colete", descricao: "Uma composição elegante para o noivo ou padrinho.", foto: "imagens/Terno clássico de três peças.webp" }
        ]
      },
      {
        id: "acessorios-masculinos",
        titulo: "Acessórios",
        descricao: "Gravatas borboleta, abotoaduras, lenços, sapatos e suspensórios.",
        produtos: [
          { ref: "NP-010", nome: "Detalhes de alfaiataria", descricao: "Acessórios para completar a composição do traje.", foto: "imagens/acessorios-noivo.webp" }
        ]
      }
    ]
  },
  {
    id: "cortejo",
    numero: "04",
    titulo: "Pajens e daminhas",
    destaque: "Pequenos detalhes, grandes memórias",
    descricao: "Trajes para o cortejo infantil, com conforto e delicadeza para acompanhar a celebração.",
    foto: "imagens/capa-daminha-pajem.webp",
    sections: [
      {
        id: "pajens",
        titulo: "Pajens",
        descricao: "Mini smokings e terninhos para os pequenos integrantes do cortejo.",
        produtos: [
          { ref: "PD-001", nome: "Terninho de cerimônia", descricao: "Uma inspiração clássica para acompanhar o cortejo.", foto: "imagens/pajem-referencia.webp" },
          { ref: "PD-002", nome: "Mini traje com gravata", descricao: "Composição elegante com detalhes delicados.", foto: "imagens/pajem-referencia.webp"},
          { ref: "PD-007", nome: "Terno infantil clássico", descricao: "Uma proposta confortável para acompanhar a cerimônia.", foto: "imagens/pajem-referencia.webp" }
        ]
      },
      {
        id: "daminhas",
        titulo: "Daminhas",
        descricao: "Vestidos e combinações leves para as pequenas.",
        produtos: [
          { ref: "PD-003", nome: "Vestido de daminha", descricao: "Uma inspiração delicada para a entrada da cerimônia.", foto: "imagens/daminha.webp" },
          { ref: "PD-004", nome: "Saia com colete", descricao: "Uma alternativa charmosa para compor o cortejo.", foto: "imagens/daminha.webp" },
          { ref: "PD-008", nome: "Vestido leve para o cortejo", descricao: "Um visual delicado para as pequenas celebrarem com conforto.", foto: "imagens/daminha.webp" }
        ]
      },
      {
        id: "festa-infantil",
        titulo: "Vestidos de festa infantil",
        descricao: "Modelos especiais para celebrações em família.",
        produtos: [
          { ref: "PD-005", nome: "Vestido infantil de festa", descricao: "Uma referência clássica para ocasiões especiais.", foto: "imagens/vestido-festa-infantil.webp" }
        ]
      },
      {
        id: "acessorios-infantis",
        titulo: "Acessórios",
        descricao: "Coroas de flores, laços, gravatas e sapatos para completar o visual.",
        produtos: [
          { ref: "PD-006", nome: "Detalhes para o cortejo", descricao: "Acessórios delicados para pajens e daminhas.", foto: "imagens/acessorios-daminhas.webp" }
        ]
      }
    ]
  }
];

const PREFIXOS_REFERENCIA = {
  noivas: "NV",
  "madrinhas-maes": "MM",
  "noivos-padrinhos": "NP",
  cortejo: "PD"
};

GRUPOS.forEach((grupo) => {
  const prefixo = PREFIXOS_REFERENCIA[grupo.id];
  let proximaReferencia = Math.max(0, ...grupo.sections.flatMap((secao) =>
    secao.produtos.map((produto) => Number(produto.ref.split("-")[1]) || 0)
  ));

  grupo.sections.forEach((secao) => {
    const modelo = secao.produtos[0];
    while (secao.produtos.length < 4 && modelo) {
      const numeroOpcao = secao.produtos.length + 1;
      proximaReferencia += 1;
      secao.produtos.push({
        ref: prefixo + "-" + String(proximaReferencia).padStart(3, "0"),
        nome: secao.titulo + " — opção " + numeroOpcao,
        descricao: secao.descricao + " Consulte a equipe para confirmar detalhes e disponibilidade.",
        foto: modelo.foto
      });
    }
  });
});
