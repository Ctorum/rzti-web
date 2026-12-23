export const contato = {
  telefone: "(11) 98287-0484",
  tel: "+5511982870484",
  email: "rztisv@gmail.com",
  cidade: "São Paulo, SP",
};

export function whatsapp(assunto = "os serviços da RZTI") {
  const texto = encodeURIComponent(`Olá, gostaria de saber mais sobre ${assunto}`);
  return `https://api.whatsapp.com/send?phone=5511982870484&text=${texto}`;
}

export const servicos = [
  {
    id: "totvs-rm",
    titulo: "Consultoria TOTVS RM",
    resumo:
      "Implementação, customização e suporte em todos os módulos e aplicativos da suíte.",
    assunto: "a consultoria TOTVS RM",
    grupos: [
      {
        nome: "Gestão de RH",
        itens: ["Folha de Pagamento", "Automação de Ponto", "Gestão de Pessoas", "Segurança e Medicina do Trabalho"],
      },
      {
        nome: "Portais e talentos",
        itens: ["Portal Meu RH", "Banco de Talentos", "Relatórios RMReports", "Planilha Net"],
      },
      {
        nome: "Análise e customização",
        itens: ["CUBO", "Layouts", "Conceitos", "Fórmulas Visuais"],
      },
    ],
  },
  {
    id: "esocial",
    titulo: "eSocial RM, TAF e TSS",
    resumo:
      "Implementação, configuração e suporte dos módulos fiscais e de obrigações trabalhistas do RM.",
    assunto: "eSocial RM - TAF - TSS",
    grupos: [
      { nome: "Instalação", texto: "Instalação completa dos módulos eSocial, TAF e TSS, integrados ao seu RM." },
      { nome: "Atualização e configuração", texto: "Sistemas atualizados e configurados conforme a legislação muda." },
      { nome: "Suporte", texto: "Solução de problemas e apoio técnico para a operação não parar." },
    ],
  },
  {
    id: "banco-de-dados",
    titulo: "Oracle e SQL Server",
    resumo:
      "Administração, otimização e segurança de bancos de dados para clientes da linha RM.",
    assunto: "Oracle - MSSQL",
    grupos: [{ nome: "O que fazemos", itens: ["Instalação", "Atualização", "Backup"] }],
  },
];
