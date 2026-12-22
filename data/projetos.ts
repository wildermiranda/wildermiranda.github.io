export interface ProjetoEspecificacao {
  label: string;
  value: string;
  href?: string;
}

export interface ProjetoImagem {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjetoEtapa {
  label: string;
  description: string;
  image?: ProjetoImagem;
}

export interface Projeto {
  slug: string;
  img: string;
  title: string;
  shortDescription: string;
  lead: string;
  coverSrc: string;
  coverAlt: string;
  specifications: ProjetoEspecificacao[];
  challenge: string[];
  solution: {
    paragraphs?: string[];
    bullets?: string[];
    steps?: ProjetoEtapa[];
  };
  result: string[];
  nextSlug: string;
}

export const PROJETOS: Projeto[] = [
  {
    slug: "analise-ecommerce-olist",
    img: "/olist-dashboard.svg",
    title: "Análise de E-commerce Olist",
    shortDescription:
      "Relatório em Power BI com dados de e-commerce da Olist, de 2016 a 2018: auditoria, ETL, modelo estrela, DAX e storytelling em um único projeto.",
    lead: "Relatório em Power BI construído de ponta a ponta sobre dados de e-commerce da Olist, da auditoria dos dados ao dashboard, passando por ETL, modelagem e DAX.",
    coverSrc: "/olist-dashboard.png",
    coverAlt: "Visualização do Dashboard de E-commerce Olist no Power BI",
    specifications: [
      { label: "Tipo", value: "Relatório analítico em Power BI" },
      {
        label: "Ferramentas",
        value: "Power BI, Power Query (M), DAX, modelagem dimensional",
      },
      {
        label: "Contexto",
        value: "Dataset público de e-commerce da Olist, de 2016 a 2018",
      },
      {
        label: "Escopo",
        value: "Auditoria de dados, ETL, modelagem, DAX e visualização",
      },
      {
        label: "Vídeo",
        value: "Assistir Vídeo",
        href: "https://www.youtube.com/watch?v=IikusGIw8Gc",
      },
    ],
    challenge: [
      "Transformar a base pública de e-commerce da Olist, com pedidos, pagamentos, itens, produtos e avaliações entre setembro de 2016 e agosto de 2018, em um relatório que responda rápido: como a receita evoluiu, onde ela se concentra e como o cliente avalia a compra.",
      "Antes de qualquer gráfico, os dados precisavam de auditoria. Inconsistências entre pedidos, pagamentos e datas de entrega distorceriam SLA, lead time e ticket médio se entrassem no modelo sem tratamento.",
    ],
    solution: {
      paragraphs: [
        "O projeto foi construído em nove camadas, da auditoria dos dados à narrativa do relatório:",
      ],
      steps: [
        {
          label: "Auditoria",
          description:
            "Testes de integridade entre pedidos e pagamentos encontraram 1 pedido entregue sem registro de pagamento e 8 pedidos com status delivered sem data de entrega.",
        },
        {
          label: "Tratamento",
          description:
            "No Power Query, a coluna delivery_status classifica cada pedido como No Prazo, Em atraso, Não Aplicável ou Erro de Logística. As anomalias ficam isoladas sem apagar linhas do histórico, e categorias nulas viram “sem_categoria” para preservar a receita.",
        },
        {
          label: "Modelagem",
          description:
            "Pedidos no centro do modelo, ligados a itens, pagamentos, avaliações, clientes e ao calendário. Os itens se conectam a vendedores e produtos, os clientes à dimensão de estados e os produtos à de categorias. Os relacionamentos são um para muitos, com filtro em direção única, exceto pedidos e clientes, que são um para um.",
          image: {
            src: "/modelagem-olist.png",
            alt: "Diagrama do modelo de dados no Power BI, com as tabelas de pedidos, itens, pagamentos, avaliações, clientes, vendedores, produtos, estado, categoria e calendário e seus relacionamentos",
            width: 1540,
            height: 910,
            caption: "Modelo de dados no Power BI.",
          },
        },
        {
          label: "Calendário",
          description:
            "Tabela calendar criada em DAX (1.096 dias), marcada como tabela de datas e ordenada por mês_nº. Ela substitui a hierarquia automática, que expunha nomes técnicos no tooltip. As datas de entrega usam relacionamentos inativos ativados com USERELATIONSHIP.",
        },
        {
          label: "Categorias",
          description:
            "Os nomes técnicos da base, como moveis_sala, não servem para um relatório executivo. Usei o Claude como apoio para traduzir e nomear de forma amigável as 71 categorias originais e agrupá-las em macrocategorias, em vez de renomear uma a uma, o que otimizou meu tempo. O resultado virou a tabela dimensão categoria_produto: 74 nomes técnicos em 72 categorias, com pares de sufixo _2 unificados. Uma consulta com EXCEPT valida que nenhuma categoria ficou sem mapeamento, e a tabela segue editável, já que nomes e grupos são regras de negócio.",
        },
        {
          label: "Medidas",
          description:
            "Medidas DAX alimentam os cinco indicadores do topo. O título que resume a concentração das 3 maiores categorias também é uma medida: usa ALL() no denominador, então o percentual respeita os filtros da página.",
        },
        {
          label: "Mapa",
          description:
            "Shape Map com GeoJSON personalizado dos estados brasileiros, que reconhece nomes acentuados, como São Paulo, Paraná, Ceará e Goiás, sem regiões em branco.",
        },
        {
          label: "Visualização",
          description:
            "Gráfico de receita e ticket médio com eixo em dois níveis (ano e mês), rótulos agrupados, meses abreviados, ordem cronológica e linha sem suavização. Filtros por ano, mês e categoria.",
        },
        {
          label: "Narrativa",
          description:
            "Cada gráfico traz como título a conclusão que sustenta, como “A região Sudeste representa 65% da receita total”, e um subtítulo que explica o que está sendo medido.",
        },
      ],
    },
    result: [
      "O relatório mostra que a receita cresceu pelo volume de pedidos, e não pelo valor de cada compra: o ticket médio ficou estável em torno de R$ 160. No total, foram R$ 15,4 milhões em 96.478 pedidos, com 91,88% entregues no prazo e nota média de 4,09.",
      "A receita se concentra no Sudeste (65%) e nas três maiores categorias (25%), e 79% das avaliações estão nas notas 4 e 5.",
      "Anomalias, regras de tratamento e decisões de modelagem ficaram documentadas, o que permite retomar qualquer etapa do projeto no futuro.",
    ],
    nextSlug: "gestao-de-contratos",
  },
  {
    slug: "gestao-de-contratos",
    img: "/gestão-de-contratos.svg",
    title: "Gestão de Contratos",
    shortDescription:
      "Dashboard interativo projetado para explorar dados, cruzar informações estratégicas e extrair insights valiosos no próprio Excel.",
    lead: "Painel interativo em Excel que reúne o status de todos os contratos da companhia e mostra, em um só lugar, quais precisam de ação.",
    coverSrc: "/contratos.png",
    coverAlt: "Visualização do Dashboard de Gestão de Contratos",
    specifications: [
      { label: "Tipo", value: "Dashboard interativo no Excel (os dados da imagem são fictícios)" },
      { label: "Ferramentas", value: "Excel, Power Query, Tabela Dinâmica" },
      { label: "Contexto", value: "Área comercial do Grupo GPS" },
      {
        label: "Vídeo",
        value: "Assistir vídeo",
        href: "https://www.youtube.com/watch?v=yniZXFbitWw&t=15s",
      },
    ],
    challenge: [
      "Acompanhar os contratos de uma companhia exige uma visão única: quais estão regularizados, com que acuracidade e quais pendências precisam de ação. O desafio era reunir essa informação em um só lugar, de forma que a Diretoria pudesse explorá-la sem depender de relatórios manuais.",
    ],
    solution: {
      paragraphs: [
        "Construí o painel inteiramente no Excel. O Power Query importa e padroniza os dados dos contratos, e as Tabelas Dinâmicas cruzam as informações e alimentam as visões do painel. A pessoa que usa explora os dados e filtra os cruzamentos sem sair do Excel.",
        "O painel destaca três tipos de pendência:",
      ],
      bullets: [
        "Contratos sem cláusula de reajuste",
        "Contratos sem assinatura",
        "Contratos com cliente inexistente",
      ],
    },
    result: [
      "O Diretor passou a acompanhar a acuracidade dos contratos regularizados e a atuar sobre as pendências a partir de uma única fonte, que concentra o status de todos os contratos da companhia.",
    ],
    nextSlug: "dashboard-de-vendas",
  },
  {
    slug: "dashboard-de-vendas",
    img: "/dashboard-de-vendas.svg",
    title: "Dashboard de Vendas de Automóveis",
    shortDescription:
      "Projeto prático de análise de dados onde dados brutos armazenados em PostgreSQL foram transformados em um painel interativo dinâmico.",
    lead: "Solução de dados completa, do banco de dados ao painel interativo, que responde às perguntas de negócio de uma base de vendas de automóveis.",
    coverSrc: "/dashboard-de-vendas.png",
    coverAlt: "Visualização do Dashboard de Vendas de Automóveis",
    specifications: [
      { label: "Tipo", value: "Projeto prático de análise de dados" },
      {
        label: "Ferramentas",
        value: "PostgreSQL, SQL, Python, Streamlit, Plotly",
      },
      { label: "Contexto", value: "Base de vendas de automóveis" },
      {
        label: "Vídeo",
        value: "Assistir vídeo",
        href: "https://www.youtube.com/watch?v=Rnu03wLBQzU&t=46s",
      },
      {
        label: "Código-fonte",
        value: "github.com/wildermiranda/SalesDashboard",
        href: "https://github.com/wildermiranda/SalesDashboard",
      },
    ],
    challenge: [
      "Transformar dados brutos de vendas em respostas que qualquer pessoa consiga explorar, sem precisar escrever consultas. O projeto cobre o caminho inteiro: do armazenamento dos dados até a visualização dos indicadores.",
    ],
    solution: {
      steps: [
        {
          label: "Armazenamento",
          description:
            "Os dados brutos de vendas ficam armazenados em um banco PostgreSQL.",
        },
        {
          label: "Extração",
          description:
            "Consultas SQL extraem do banco os dados necessários para responder aos questionamentos sobre as vendas.",
        },
        {
          label: "Visualização",
          description:
            "Um painel em Python, com Streamlit, transforma o resultado das consultas em gráficos interativos com Plotly.",
        },
        {
          label: "Exploração",
          description:
            "O painel permite explorar os principais indicadores de desempenho de forma dinâmica.",
        },
      ],
    },
    result: [
      "Um painel interativo e dinâmico, construído sobre dados brutos e com o código-fonte disponível no GitHub.",
    ],
    nextSlug: "analise-ecommerce-olist",
  },
];

export function getProjetoBySlug(slug: string): Projeto | undefined {
  return PROJETOS.find((p) => p.slug === slug);
}