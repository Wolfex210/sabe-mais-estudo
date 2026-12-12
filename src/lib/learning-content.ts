/**
 * Conteúdo original de uma trilha inicial, sem pretensão de cobertura curricular
 * integral. Deve ser consumido exclusivamente pela função autenticada existente,
 * nunca importado por componentes públicos.
 *
 * updatedAt é uma referência editorial literal solicitada para este conjunto;
 * não representa verificação on-line das fontes nessa data.
 */

export type LearningSource = {
  readonly label: string;
  readonly url: `https://${string}`;
};

export type LearningPractice = {
  readonly difficulty: "inicial" | "aplicação" | "análise" | "desafio";
  readonly prompt: string;
  readonly commentedAnswer: string;
};

export type LearningUnit = {
  readonly id: string;
  readonly subjectSlug: string;
  readonly title: string;
  readonly stage: string;
  readonly estimatedMinutes: number;
  readonly objectives: readonly [string, string, string];
  readonly prerequisites: readonly string[];
  readonly explanation: string;
  readonly workedExample: {
    readonly prompt: string;
    readonly solution: string;
  };
  readonly practices: readonly [
    LearningPractice,
    LearningPractice,
    LearningPractice,
    LearningPractice,
  ];
  readonly nextStep: string;
  readonly sources: readonly [LearningSource, LearningSource];
  readonly updatedAt: "2026-12-12";
};

type UnitDraft = Omit<LearningUnit, "updatedAt">;

function unit(draft: UnitDraft): LearningUnit {
  return { ...draft, updatedAt: "2026-12-12" };
}

const units: readonly LearningUnit[] = [
  unit({
    id: "portugues-leitura-inferencias",
    subjectSlug: "portugues",
    title: "Ler além do explícito: inferências e evidências",
    stage: "Fundamentos — leitura",
    estimatedMinutes: 30,
    objectives: [
      "Distinguir informação explícita, inferência e opinião.",
      "Justificar interpretações com marcas do texto.",
      "Reconhecer a função de conectivos na construção do sentido.",
    ],
    prerequisites: [
      "Ler pequenos parágrafos com autonomia.",
      "Reconhecer frases afirmativas e negativas.",
    ],
    explanation: `Compreender um texto envolve localizar o que está escrito e relacionar pistas para construir sentidos que não aparecem literalmente. Informação explícita é aquela que pode ser recuperada diretamente: em “a biblioteca fecha às 18 horas”, o horário está declarado. Uma inferência depende de pistas e de conhecimentos pertinentes. Se alguém chega às 18h10 e encontra a porta trancada, pode-se inferir que chegou após o encerramento. Isso não autoriza concluir que os funcionários foram embora: a porta fechada não demonstra essa hipótese.

O contexto limita as interpretações possíveis. Pronomes retomam pessoas ou ideias, expressões temporais organizam acontecimentos e conectivos indicam relações entre proposições. Em “estudou bastante, mas não concluiu a atividade”, o “mas” introduz um resultado que contraria uma expectativa; não significa que estudar causou a dificuldade. Já “não concluiu porque faltavam dados” apresenta uma causa. Trocar um conectivo pode mudar a explicação dos fatos, mesmo quando as outras palavras permanecem iguais.

Uma leitura cuidadosa separa evidência, conclusão e grau de certeza. Palavras como “talvez”, “sempre” e “apenas” alteram o alcance de uma afirmação. Um relato de um único aluno não prova algo sobre toda a escola. Para responder a questões interpretativas, formule uma hipótese, localize as palavras que a sustentam e verifique se existe outra explicação compatível. Em gêneros como notícia, crônica e anúncio, considere também quem fala, para quem e com qual finalidade. A intenção comunicativa ajuda a entender escolhas de linguagem, mas não substitui as pistas efetivamente presentes.`,
    workedExample: {
      prompt:
        "Leia: “Embora a chuva tivesse parado, Luana guardou o livro na mochila antes de atravessar o pátio ainda molhado.” O que está explícito e o que pode ser inferido?",
      solution:
        "1. Localize as informações declaradas: a chuva parou, o pátio continuava molhado e Luana guardou o livro antes da travessia. 2. Observe “embora”: a oração apresenta uma circunstância que poderia favorecer outro comportamento, sem impedir a ação narrada. 3. Uma inferência plausível é que Luana quis proteger o livro da umidade. 4. Essa intenção não foi declarada e não é a única possível; por isso, deve ser apresentada como hipótese, não como certeza. 5. Não há evidência de que o livro já estivesse estragado.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Em “O laboratório abre às 8h, mas hoje abriu às 9h”, qual é o horário habitual e qual palavra marca contraste?",
        commentedAnswer:
          "O horário habitual é 8h. “Mas” marca o contraste entre o funcionamento habitual e a abertura excepcional às 9h.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "“Rafa voltou para buscar o guarda-chuva ao ouvir os trovões.” Formule uma inferência apoiada no trecho.",
        commentedAnswer:
          "Rafa provavelmente considerou a possibilidade de chuva. Os trovões e a busca do guarda-chuva sustentam essa leitura; não provam que efetivamente choveu.",
      },
      {
        difficulty: "análise",
        prompt:
          "Compare “Ficou em casa porque estava doente” e “Ficou em casa, portanto estava doente”. A relação lógica permanece igual?",
        commentedAnswer:
          "Não. Na primeira frase, a doença é apresentada como causa de ficar em casa. Na segunda, ficar em casa é usado como base para concluir que havia doença, uma conclusão não garantida, pois há outras razões para permanecer em casa.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um anúncio afirma: “Três alunos usaram nosso aplicativo e melhoraram as notas. Logo, ele melhora as notas de qualquer estudante.” Identifique dois limites dessa conclusão.",
        commentedAnswer:
          "Três casos não sustentam uma generalização para qualquer estudante. Além disso, melhora após o uso não demonstra que o aplicativo foi a causa: tempo de estudo, apoio e dificuldade das provas também podem influenciar. Seria necessário um estudo mais adequado para avaliar o efeito.",
      },
    ],
    nextStep:
      "Escolha uma notícia curta, transcreva duas informações explícitas e escreva duas inferências; sublinhe a evidência de cada uma e indique seu grau de certeza.",
    sources: [
      {
        label: "CEALE/UFMG — Centro de Alfabetização, Leitura e Escrita",
        url: "https://ceale.fae.ufmg.br/",
      },
      {
        label: "Ministério da Educação — Base Nacional Comum Curricular",
        url: "https://basenacionalcomum.mec.gov.br/",
      },
    ],
  }),
  unit({
    id: "portugues-argumentacao-coesao",
    subjectSlug: "portugues",
    title: "Construir argumentos e conectar ideias",
    stage: "Desenvolvimento — escrita",
    estimatedMinutes: 35,
    objectives: [
      "Diferenciar tese, argumento e exemplo.",
      "Empregar conectivos e retomadas com clareza.",
      "Revisar uma conclusão para que respeite as evidências.",
    ],
    prerequisites: [
      "Identificar o assunto principal de um parágrafo.",
      "Distinguir informação explícita de inferência.",
    ],
    explanation: `Um texto argumentativo defende uma posição sobre uma questão discutível. A tese é essa posição; os argumentos apresentam razões para aceitá-la. “A escola deveria ampliar o horário da biblioteca” é uma tese. “Parte dos estudantes só pode estudar depois das aulas” pode funcionar como argumento, desde que essa informação seja sustentada. Um exemplo torna uma razão concreta, mas um caso isolado não demonstra automaticamente a situação da maioria. Evite substituir uma justificativa por expressões como “é óbvio” ou “todo mundo sabe”.

A coesão torna visíveis as relações entre as partes do texto. “Além disso” acrescenta uma razão; “porém” introduz contraste; “por exemplo” anuncia uma ilustração; “portanto” apresenta uma conclusão. Esses conectivos não corrigem um raciocínio inadequado: é preciso que a relação anunciada realmente exista. Pronomes e expressões de retomada também conectam ideias, mas devem ter referentes identificáveis. Em “A diretora falou com a professora quando ela saiu”, não sabemos com segurança quem saiu. Repetir um nome pode ser melhor do que manter uma ambiguidade.

Argumentar com responsabilidade inclui reconhecer condições e objeções. Ampliar a biblioteca exige considerar pessoal, segurança e orçamento. Apresentar uma dificuldade não obriga a abandonar a proposta: é possível delimitá-la, sugerindo um projeto-piloto em dias específicos. A conclusão deve retomar a tese à luz das razões apresentadas, sem introduzir um dado decisivo que não foi explicado antes. Na revisão, confira se cada parágrafo cumpre uma função, se as evidências são identificáveis e se palavras absolutas, como “sempre” e “todos”, exageram o que os dados permitem afirmar.`,
    workedExample: {
      prompt:
        "Transforme “Precisamos de coleta seletiva porque é bom. Todos vão reciclar” em um argumento mais preciso, sem inventar dados.",
      solution:
        "1. Delimite a tese: implantar um projeto-piloto de coleta seletiva na escola. 2. Troque a avaliação vaga por uma razão: separar materiais na origem pode facilitar sua destinação adequada. 3. Explicite condições: orientar a comunidade e combinar o recolhimento com um serviço ou cooperativa. 4. Retire a promessa sem evidência de adesão universal. 5. Versão: “A escola deveria testar a coleta seletiva em um bloco, pois a separação na origem pode facilitar o aproveitamento dos materiais. Para isso, precisa orientar os usuários e garantir a destinação. Após um mês, a participação e a contaminação dos recipientes devem ser avaliadas.”",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Em “A escola deveria instalar bebedouros adicionais, pois há filas no intervalo”, identifique tese e argumento.",
        commentedAnswer:
          "A tese é instalar bebedouros adicionais. O argumento é a existência de filas no intervalo, informação que precisaria ser observada ou documentada para sustentar a proposta.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Una com um conectivo adequado: “O projeto tem benefícios. Sua execução exige recursos.”",
        commentedAnswer:
          "Uma possibilidade é: “O projeto tem benefícios, mas sua execução exige recursos.” O conectivo explicita a ressalva, sem negar os benefícios.",
      },
      {
        difficulty: "análise",
        prompt:
          "Revise a ambiguidade: “Carla contou a Beatriz que seu texto seria publicado.” Considere que o texto é de Beatriz.",
        commentedAnswer:
          "“Carla contou a Beatriz que o texto de Beatriz seria publicado.” Também cabe “Carla avisou Beatriz sobre a publicação do texto dela”, se o contexto eliminar a ambiguidade. A primeira versão é mais explícita.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Escreva uma tese sobre reduzir desperdício na merenda, uma razão e uma ressalva, sem culpar todos os estudantes nem inventar estatísticas.",
        commentedAnswer:
          "Resposta possível: “A escola deveria testar porções iniciais menores com possibilidade de repetir, pois isso permite ajustar a quantidade ao apetite. Porém, a mudança deve preservar o acesso à alimentação suficiente e ser acompanhada pela equipe responsável.” Há proposta, mecanismo explicativo e condição de implementação, sem generalização indevida.",
      },
    ],
    nextStep:
      "Escreva um parágrafo de 100 a 150 palavras sobre uma melhoria escolar e marque tese, razão, exemplo e ressalva com cores diferentes.",
    sources: [
      {
        label: "CEALE/UFMG — Centro de Alfabetização, Leitura e Escrita",
        url: "https://ceale.fae.ufmg.br/",
      },
      {
        label: "Wikipédia — Coesão textual",
        url: "https://pt.wikipedia.org/wiki/Coes%C3%A3o_textual",
      },
    ],
  }),
  unit({
    id: "matematica-fracoes-proporcoes",
    subjectSlug: "matematica",
    title: "Frações, razões e proporcionalidade",
    stage: "Fundamentos — números",
    estimatedMinutes: 35,
    objectives: [
      "Interpretar frações com referência ao inteiro.",
      "Resolver situações de proporcionalidade direta.",
      "Distinguir aumento percentual de variação em pontos percentuais.",
    ],
    prerequisites: [
      "Efetuar as quatro operações com números naturais.",
      "Interpretar números decimais em preços e medidas.",
    ],
    explanation: `Uma fração representa uma relação entre quantidades e precisa de uma referência. Em 3/4 de uma barra dividida em partes iguais, o denominador informa quantas partes formam a barra e o numerador indica quantas foram consideradas. Frações equivalentes representam o mesmo número: 3/4 = 6/8, pois numerador e denominador foram multiplicados pelo mesmo número não nulo. Para somar frações de denominadores diferentes, é necessário expressá-las em unidades fracionárias compatíveis; somar diretamente os denominadores não preserva o tamanho das partes.

Uma razão compara grandezas em uma ordem definida. A razão entre 2 litros de concentrado e 6 litros de água é 2:6, equivalente a 1:3. Isso não significa que o concentrado seja um terço da bebida final: são 2 litros em 8, isto é, um quarto. Duas grandezas são diretamente proporcionais quando a razão entre seus valores correspondentes permanece constante. Em uma receita sem perdas, dobrar o número de porções dobra todos os ingredientes. Já uma corrida de táxi com tarifa inicial fixa não tem preço total diretamente proporcional à distância.

Porcentagem é uma razão de denominador 100. Um desconto de 15% sobre R$ 80 corresponde a 0,15 × 80 = R$ 12, deixando R$ 68 a pagar. A base do percentual importa: aumentar e depois reduzir um preço em 10% não o devolve ao original, pois a segunda operação usa outra base. Também é preciso distinguir porcentagem de pontos percentuais: passar de 20% para 30% é crescer 10 pontos percentuais, mas o aumento relativo é de 50%, calculado por (30 − 20)/20. Registrar unidades e explicitar a base evita respostas numericamente corretas para a pergunta errada.`,
    workedExample: {
      prompt:
        "Uma receita para 4 pessoas usa 300 g de arroz cru. Mantendo a proporção, quanto usar para 10 pessoas? Se um pacote de 1 kg custa R$ 8, quanto custa a quantidade usada?",
      solution:
        "1. Calcule o fator de ampliação: 10/4 = 2,5. 2. Multiplique a massa: 300 × 2,5 = 750 g. 3. Converta para a unidade do preço: 750 g = 0,75 kg. 4. Calcule o custo proporcional do arroz utilizado: 0,75 × 8 = R$ 6. 5. Distinga custo de consumo e desembolso: se for necessário comprar um pacote inteiro, a compra custa R$ 8 e sobram 250 g.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt: "Calcule 1/2 + 1/4 e explique a escolha do denominador.",
        commentedAnswer:
          "1/2 = 2/4. Logo, 2/4 + 1/4 = 3/4. O denominador 4 permite somar quantidades expressas em quartos do mesmo inteiro.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Cinco cadernos iguais custam R$ 35, sem desconto por quantidade. Quanto custam oito?",
        commentedAnswer:
          "Cada caderno custa 35/5 = R$ 7. Oito custam 8 × 7 = R$ 56. A solução pressupõe preço unitário constante.",
      },
      {
        difficulty: "análise",
        prompt:
          "Uma mistura tem 1 copo de suco concentrado e 4 de água. O concentrado corresponde a 25% da mistura?",
        commentedAnswer:
          "Não. A mistura tem 5 copos ao todo; o concentrado representa 1/5 = 20%. Os 25% descrevem a razão entre concentrado e água, não entre concentrado e total.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um produto de R$ 200 aumenta 20% e depois recebe desconto de 20%. Qual é o preço final e a variação relativa ao início?",
        commentedAnswer:
          "Após o aumento: 200 × 1,20 = R$ 240. Depois: 240 × 0,80 = R$ 192. A redução em relação ao início é R$ 8, ou 8/200 = 4%. Percentuais iguais em bases diferentes não se anulam.",
      },
    ],
    nextStep:
      "Adapte uma receita para uma quantidade não inteira de vezes a original e organize uma tabela com ingrediente, quantidade inicial, fator e quantidade final.",
    sources: [
      {
        label: "OpenStax — Prealgebra 2e: Fractions",
        url: "https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions",
      },
      {
        label: "OpenStax — Prealgebra 2e: Percents",
        url: "https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent",
      },
    ],
  }),
  unit({
    id: "matematica-equacoes-modelagem",
    subjectSlug: "matematica",
    title: "Equações do primeiro grau e modelos de custo",
    stage: "Desenvolvimento — álgebra",
    estimatedMinutes: 35,
    objectives: [
      "Traduzir relações de um problema em equações.",
      "Resolver equações preservando a igualdade.",
      "Interpretar soluções e limites de um modelo linear.",
    ],
    prerequisites: [
      "Operar com números negativos e decimais.",
      "Calcular proporções e interpretar unidades.",
    ],
    explanation: `Uma equação afirma que duas expressões têm o mesmo valor. A incógnita representa um número que torna essa igualdade verdadeira. Em 3x + 5 = 20, o objetivo não é deslocar símbolos mecanicamente, mas encontrar o valor de x. Subtrair 5 dos dois membros preserva a igualdade e produz 3x = 15; dividir ambos por 3 fornece x = 5. A expressão popular “passar para o outro lado trocando o sinal” resume algumas operações, mas pode esconder por que elas são válidas e provocar erros com produtos e parênteses.

Modelar começa pela escolha do significado da variável e de sua unidade. Se um serviço cobra R$ 12 de taxa fixa mais R$ 4 por quilômetro, seu custo pode ser representado por C(d) = 12 + 4d, com d em quilômetros e C em reais. A taxa fixa é o custo para d = 0 dentro do modelo, enquanto 4 é a taxa de variação em reais por quilômetro. Esse custo é uma função afim, mas não é diretamente proporcional à distância, pois a razão C(d)/d não é constante. Na realidade, tarifas mínimas, arredondamentos e outras cobranças podem limitar o modelo.

Encontrar uma solução algébrica é apenas parte do trabalho. É preciso substituí-la na expressão original, verificar unidades e examinar o domínio possível. Uma resposta de 2,5 ônibus pode fazer sentido em um cálculo intermediário, mas não como quantidade de veículos contratados: nesse caso, as condições exigem um número inteiro e talvez arredondamento para cima. Equações também podem não ter solução ou ter infinitas soluções. Em 2x + 1 = 2x + 3, subtrair 2x leva a 1 = 3, uma contradição; em 2(x + 1) = 2x + 2, a igualdade vale para qualquer número real.`,
    workedExample: {
      prompt:
        "O plano A de impressão custa R$ 10 fixos mais R$ 0,20 por página. O B custa R$ 4 fixos mais R$ 0,35 por página. Em que quantidade têm o mesmo custo?",
      solution:
        "1. Defina p como o número inteiro não negativo de páginas. 2. Escreva A(p) = 10 + 0,20p e B(p) = 4 + 0,35p. 3. Iguale: 10 + 0,20p = 4 + 0,35p. 4. Subtraia 4 e 0,20p de ambos os membros: 6 = 0,15p. 5. Divida por 0,15: p = 40. 6. Confira: A(40) = 18 e B(40) = 18 reais. Antes de 40 páginas, B é mais barato; depois, A é mais barato, mantendo-se as tarifas.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt: "Resolva 2x − 6 = 10 e confira por substituição.",
        commentedAnswer:
          "Somando 6 aos dois membros: 2x = 16. Dividindo por 2: x = 8. Conferência: 2 × 8 − 6 = 10.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Um estacionamento cobra R$ 8 de entrada mais R$ 3 por hora cobrada. Para uma conta de R$ 23, quantas horas foram cobradas nesse modelo?",
        commentedAnswer:
          "8 + 3h = 23; então 3h = 15 e h = 5 horas cobradas. O tempo efetivo pode depender da regra de arredondamento do estabelecimento.",
      },
      {
        difficulty: "análise",
        prompt:
          "Um aluno resolve 2(x + 3) = 14 escrevendo 2x + 3 = 14. Identifique e corrija o erro.",
        commentedAnswer:
          "A multiplicação por 2 deve atingir os dois termos do parêntese: 2x + 6 = 14. Logo, 2x = 8 e x = 4. Substituindo: 2(4 + 3) = 14.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um transporte cobra R$ 15 fixos e R$ 6 por passageiro. O orçamento é R$ 100. Qual é o maior número inteiro de passageiros, desconsiderando lotação?",
        commentedAnswer:
          "A condição é 15 + 6p ≤ 100, portanto p ≤ 85/6 ≈ 14,17. O maior inteiro possível é 14: custa R$ 99. Quinze custariam R$ 105, excedendo o orçamento.",
      },
    ],
    nextStep:
      "Compare dois preços reais com parte fixa e variável; escreva os modelos, encontre o ponto de igualdade e registre quais cobranças o modelo não contempla.",
    sources: [
      {
        label: "OpenStax — Elementary Algebra 2e: Solving Linear Equations",
        url: "https://openstax.org/books/elementary-algebra-2e/pages/2-introduction",
      },
      {
        label: "OpenStax — Elementary Algebra 2e: Math Models",
        url: "https://openstax.org/books/elementary-algebra-2e/pages/3-introduction",
      },
    ],
  }),
  unit({
    id: "ciencias-investigacao-evidencias",
    subjectSlug: "ciencias",
    title: "Investigar perguntas e avaliar evidências",
    stage: "Fundamentos — investigação científica",
    estimatedMinutes: 30,
    objectives: [
      "Transformar uma curiosidade em pergunta investigável.",
      "Identificar variáveis e condições de comparação.",
      "Interpretar resultados sem confundir associação e causa.",
    ],
    prerequisites: [
      "Ler tabelas simples.",
      "Comparar medidas e registrar observações.",
    ],
    explanation: `Uma investigação científica procura responder a perguntas por meio de evidências que outras pessoas possam examinar. “Qual planta é melhor?” é uma pergunta vaga; “como diferentes quantidades de luz afetam a altura de mudas da mesma espécie em três semanas?” define um resultado observável e um intervalo de tempo. A hipótese é uma explicação provisória que gera previsões testáveis. Uma previsão não confirmada não torna a investigação inútil: ela pode indicar que a hipótese precisa ser revista ou que o procedimento não isolou adequadamente os fatores relevantes.

Em um experimento comparativo, a variável independente é a condição deliberadamente alterada e a dependente é o resultado medido. Outras condições devem ser controladas sempre que possível. Ao investigar luz e crescimento, diferenças de solo, espécie, água ou tamanho inicial podem confundir a interpretação. Repetir a observação em várias mudas ajuda a perceber a variabilidade. Medir a mesma muda muitas vezes melhora o acompanhamento temporal, mas não equivale a usar várias mudas independentes. Nem toda ciência depende de experimentos controlados: astronomia e estudos históricos do clima também trabalham com observações e modelos.

Os dados precisam ser interpretados dentro dos limites do procedimento. Se duas grandezas variam juntas, há associação, mas pode existir um terceiro fator ou uma coincidência. Uma conclusão deve informar o que foi observado, como isso se relaciona com a hipótese e quais incertezas permanecem. Instrumentos têm resolução limitada e seres vivos variam. Registrar método, unidades, amostra e resultados inesperados permite crítica e reprodução. Segurança e ética também fazem parte do método: investigações escolares não devem envolver ingestão de substâncias, cultivo doméstico de microrganismos desconhecidos ou exposição de pessoas a riscos.`,
    workedExample: {
      prompt:
        "Uma turma quer saber se cobrir o solo reduz a perda de água. Proponha um teste escolar sem usar seres humanos ou animais.",
      solution:
        "1. Pergunta: recipientes com a mesma massa de solo úmido perdem menos água quando cobertos com palha? 2. Prepare vários recipientes equivalentes por condição, mantendo solo, água inicial, recipiente e local semelhantes. 3. Altere apenas a cobertura e distribua as posições para reduzir efeitos de sol e vento. 4. Pese os conjuntos no início e depois de um intervalo fixo, incluindo a palha na massa inicial do respectivo conjunto. 5. Compare a perda de massa, tomada como aproximação da perda de água, sem derramar material. 6. Apresente resultados individuais e médias; a conclusão vale para as condições testadas, não para todos os solos e climas.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Qual pergunta é mais investigável: “A água é importante?” ou “Quanto a massa de água em um recipiente aberto diminui em dois dias?”",
        commentedAnswer:
          "A segunda, porque define uma grandeza mensurável e um período. A primeira é ampla e precisa ser delimitada para orientar uma investigação.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Em um teste sobre quantidade de luz e crescimento de mudas, identifique uma variável independente, uma dependente e duas condições a controlar.",
        commentedAnswer:
          "Independente: quantidade ou duração da exposição à luz. Dependente: aumento de altura, por exemplo. Controlar espécie e quantidade de água são duas medidas possíveis; solo e idade inicial também importam.",
      },
      {
        difficulty: "análise",
        prompt:
          "Uma muda ao sol cresceu 4 cm e outra na sombra cresceu 2 cm. Isso basta para concluir que sol sempre duplica o crescimento?",
        commentedAnswer:
          "Não. Há apenas uma muda em cada condição, e diferenças iniciais ou outros fatores podem explicar parte do resultado. Além disso, “sempre” extrapola espécie, intensidade luminosa e período estudados.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Vendas de sorvete e casos de insolação aumentam no verão. Explique por que isso não demonstra que sorvete causa insolação e proponha uma informação adicional útil.",
        commentedAnswer:
          "O calor pode aumentar tanto o consumo de sorvete quanto a exposição a condições que favorecem insolação. Temperatura, tempo ao ar livre e outras condições de exposição ajudariam a investigar a associação. Não seria ético provocar insolação experimentalmente.",
      },
    ],
    nextStep:
      "Planeje uma comparação segura de evaporação com água, definindo pergunta, variáveis, três repetições por condição e uma tabela de registro; peça supervisão antes de executar.",
    sources: [
      {
        label: "UC Berkeley — Understanding Science",
        url: "https://undsci.berkeley.edu/",
      },
      {
        label: "OpenStax — Biology 2e: The Science of Biology",
        url: "https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology",
      },
    ],
  }),
  unit({
    id: "ciencias-agua-saneamento",
    subjectSlug: "ciencias",
    title: "Água, misturas e saneamento",
    stage: "Desenvolvimento — ambiente e saúde",
    estimatedMinutes: 35,
    objectives: [
      "Relacionar mudanças de estado ao ciclo da água.",
      "Distinguir separação de partículas e desinfecção.",
      "Explicar a função sanitária do tratamento de água e esgoto.",
    ],
    prerequisites: [
      "Reconhecer os estados sólido, líquido e gasoso.",
      "Distinguir observação de conclusão.",
    ],
    explanation: `A água circula entre atmosfera, superfície, seres vivos e subsolo. A energia solar favorece a evaporação, na qual moléculas deixam a fase líquida; o vapor de água é invisível. Quando o ar úmido esfria suficientemente, ocorre condensação em gotículas ou formação de cristais de gelo, processos associados às nuvens. A precipitação devolve água à superfície, onde ela pode escoar ou infiltrar. A infiltração depende do solo, da cobertura vegetal, do relevo e da ocupação urbana. O ciclo não garante distribuição uniforme nem disponibilidade de água potável em todos os lugares.

Água transparente não é necessariamente própria para beber. Ela pode conter substâncias dissolvidas e microrganismos que não vemos a olho nu. A decantação permite a sedimentação de parte das partículas; a filtração retém materiais conforme as características do filtro, mas um filtro improvisado não garante a remoção de contaminantes dissolvidos ou agentes infecciosos. Em sistemas convencionais de abastecimento, etapas como coagulação, floculação, decantação, filtração e desinfecção cumprem funções distintas. A sequência e as tecnologias dependem da qualidade da água captada e das normas aplicáveis.

Saneamento envolve mais que tratar água: inclui esgotamento sanitário, manejo de resíduos sólidos e drenagem de águas pluviais. Esgoto sem tratamento pode levar agentes causadores de doenças e excesso de nutrientes a rios e reservatórios. Superfícies impermeáveis aumentam o escoamento rápido e podem agravar alagamentos, dependendo da drenagem e da ocupação. Proteger mananciais e oferecer infraestrutura coletiva são medidas centrais; economizar em casa é útil, mas não substitui políticas públicas. Nunca prove água de experimentos nem considere uma montagem escolar uma solução de potabilização.`,
    workedExample: {
      prompt:
        "Uma amostra demonstrativa contém água, areia e sal dissolvido. Como separar componentes em laboratório supervisionado? A água filtrada pode ser bebida?",
      solution:
        "1. Reconheça que a areia é pouco solúvel e forma uma fase sólida separada; o sal está dissolvido. 2. Use filtração para reter a areia: a solução salina atravessa o filtro. 3. Para recuperar sal, a evaporação controlada do solvente pode produzir cristais, sem garantir pureza total. 4. Para recuperar também água, uma destilação adequada vaporiza e depois condensa a água em equipamento próprio. 5. Filtrar não remove o sal dissolvido nem garante desinfecção. Nenhuma amostra didática deve ser ingerida, inclusive após essas etapas.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "As gotas na parte externa de um copo frio vieram necessariamente de dentro dele? Explique.",
        commentedAnswer:
          "Não. Em geral, resultam da condensação do vapor de água do ar ao tocar a superfície fria. A água não precisou atravessar a parede do copo.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Um filtro de papel separa totalmente água e sal dissolvido? Justifique.",
        commentedAnswer:
          "Não. Nesse caso, água e íons dissolvidos atravessam o papel. O filtro pode reter partículas maiores, mas não separa o sal em solução.",
      },
      {
        difficulty: "análise",
        prompt:
          "Por que “a água ficou transparente após filtrar” não demonstra que ela é potável?",
        commentedAnswer:
          "Transparência indica pouca dispersão de luz por partículas visíveis, mas não exclui contaminantes químicos ou microrganismos. Potabilidade exige atender a padrões e controles apropriados.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um bairro sofre alagamentos e despejo de esgoto no córrego. Proponha duas ações coletivas diferentes e explique por que uma não substitui a outra.",
        commentedAnswer:
          "Ampliar coleta e tratamento de esgoto reduz a contaminação sanitária. Melhorar drenagem, conservar áreas permeáveis e planejar a ocupação ajuda a gerir águas de chuva. A rede de esgoto não substitui a drenagem, e drenar chuva não trata esgoto.",
      },
    ],
    nextStep:
      "Desenhe dois percursos separados: água do manancial à torneira e esgoto da residência ao tratamento. Marque onde entram as águas de chuva e verifique informações do serviço local.",
    sources: [
      {
        label: "USGS — Water Science School",
        url: "https://www.usgs.gov/special-topics/water-science-school",
      },
      {
        label: "Organização Mundial da Saúde — Drinking-water",
        url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water",
      },
    ],
  }),
  unit({
    id: "biologia-celulas-membranas",
    subjectSlug: "biologia",
    title: "Células e trocas pela membrana",
    stage: "Fundamentos — organização celular",
    estimatedMinutes: 35,
    objectives: [
      "Comparar células procarióticas e eucarióticas.",
      "Relacionar estruturas celulares a suas funções.",
      "Prever movimentos de água em situações de osmose.",
    ],
    prerequisites: [
      "Reconhecer seres vivos como sistemas organizados.",
      "Compreender concentração como quantidade relativa de soluto.",
    ],
    explanation: `A célula é a unidade básica de organização dos seres vivos. Células possuem membrana plasmática, citoplasma, material genético e ribossomos. Em procariontes, como bactérias e arqueias, o DNA não fica envolvido por um núcleo membranoso. Em eucariontes, há núcleo e compartimentos especializados. Essa distinção não significa que procariontes sejam organismos incompletos: eles apresentam grande diversidade metabólica e estruturas adequadas a seus modos de vida. Vírus são acelulares e dependem de células hospedeiras para produzir novas partículas virais.

Nas células eucarióticas, a compartimentalização permite que processos ocorram em ambientes regulados. Ribossomos participam da síntese de proteínas, mitocôndrias estão associadas à respiração celular aeróbia e cloroplastos realizam fotossíntese em plantas e algas que os possuem. Células vegetais também têm mitocôndrias; fotossíntese não substitui respiração. A parede celular vegetal, rica em celulose, oferece sustentação, enquanto a membrana controla trocas. Nem toda célula vegetal tem cloroplastos: muitas células de raízes, por exemplo, não são fotossintéticas.

A membrana apresenta permeabilidade seletiva. Na difusão, partículas têm movimento líquido a favor de seu gradiente, embora continuem se movimentando em ambos os sentidos. Na osmose, a água atravessa uma membrana seletivamente permeável; em um modelo simples, move-se predominantemente para o lado com maior concentração de solutos que não atravessam essa membrana, se outras condições forem equivalentes. Células vegetais em meio hipotônico tendem a ganhar água e ficar túrgidas, limitadas pela parede. Transporte ativo pode mover substâncias contra gradientes e exige energia, direta ou indiretamente. Essas previsões dependem dos solutos envolvidos e das propriedades da membrana.`,
    workedExample: {
      prompt:
        "Duas bolsas com membrana permeável à água, mas impermeável à sacarose, são colocadas em uma solução de sacarose a 5%. A bolsa A contém 2% e a B contém 10%. Qual tende a ganhar água?",
      solution:
        "1. Identifique o soluto que não atravessa a membrana: sacarose. 2. Compare interior e exterior de A: fora há maior concentração, 5% contra 2%; A tende a perder água. 3. Compare B: dentro há 10%, mais que os 5% externos; B tende a ganhar água. 4. A água se move nos dois sentidos, mas há fluxo líquido previsto nessas direções inicialmente. 5. A previsão considera condições físicas comparáveis e não permite calcular volumes finais sem mais dados.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Uma bactéria não tem núcleo membranoso. Isso significa que não tem DNA ou ribossomos?",
        commentedAnswer:
          "Não. Bactérias possuem DNA e ribossomos; o material genético não está delimitado por uma membrana nuclear.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Qual estrutura participa diretamente da síntese de proteínas? E qual realiza fotossíntese em células vegetais fotossintéticas?",
        commentedAnswer:
          "Ribossomos participam da síntese de proteínas. Cloroplastos realizam fotossíntese nas células vegetais que os possuem.",
      },
      {
        difficulty: "análise",
        prompt:
          "Por que é incorreto afirmar que plantas não precisam de mitocôndrias porque têm cloroplastos?",
        commentedAnswer:
          "A fotossíntese transforma energia luminosa em energia química, enquanto a respiração celular participa da obtenção de ATP a partir de compostos orgânicos. Plantas realizam ambos os processos, e muitas de suas células não têm cloroplastos.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Uma célula vegetal é colocada em solução muito concentrada de um soluto que não atravessa sua membrana. Preveja o movimento inicial de água e uma possível consequência celular.",
        commentedAnswer:
          "A água tende a sair da célula por osmose. O vacúolo e o conteúdo celular podem perder volume, reduzindo a turgescência; em condições suficientes pode ocorrer plasmólise, com afastamento da membrana em relação à parede. A intensidade depende das condições.",
      },
    ],
    nextStep:
      "Monte um quadro comparando bactéria, célula animal e célula vegetal quanto a núcleo, ribossomos, parede, mitocôndrias e cloroplastos, registrando as exceções estudadas.",
    sources: [
      {
        label: "OpenStax — Biology 2e: Cell Structure",
        url: "https://openstax.org/books/biology-2e/pages/4-introduction",
      },
      {
        label: "OpenStax — Biology 2e: Structure and Function of Plasma Membranes",
        url: "https://openstax.org/books/biology-2e/pages/5-introduction",
      },
    ],
  }),
  unit({
    id: "biologia-ecologia-energia",
    subjectSlug: "biologia",
    title: "Ecossistemas: energia, matéria e relações alimentares",
    stage: "Desenvolvimento — ecologia",
    estimatedMinutes: 35,
    objectives: [
      "Interpretar cadeias e teias alimentares.",
      "Diferenciar fluxo de energia e ciclagem da matéria.",
      "Analisar efeitos possíveis de alterações em populações.",
    ],
    prerequisites: [
      "Distinguir fotossíntese e respiração celular.",
      "Reconhecer produtores, consumidores e decompositores.",
    ],
    explanation: `Um ecossistema inclui organismos, ambiente físico e suas interações. Produtores, como plantas e muitas algas, incorporam energia em matéria orgânica; na maioria dos ecossistemas, a fonte inicial é a luz solar. Consumidores obtêm matéria e energia ao se alimentar de outros organismos. Fungos e bactérias decompositores transformam restos e resíduos, participando da devolução de nutrientes ao ambiente. Essas categorias descrevem papéis ecológicos e não uma escala de importância: a manutenção do sistema depende de processos realizados por diferentes grupos.

Em uma cadeia alimentar, a seta costuma indicar a transferência de matéria e energia do alimento para quem o consome. Capim → gafanhoto → sapo representa uma sequência possível, mas uma teia descreve melhor a variedade de dietas. Um animal onívoro pode ocupar diferentes níveis tróficos conforme o alimento consumido. A energia disponível tende a diminuir ao longo das transferências porque parte é utilizada no metabolismo e dissipada como calor, enquanto outra parte permanece em material não consumido ou não assimilado. A chamada regra dos 10% é uma aproximação didática, não uma constante universal.

Matéria e energia não têm o mesmo destino. Elementos como carbono e nitrogênio circulam entre componentes bióticos e abióticos, embora possam permanecer armazenados por tempos muito diferentes. A energia flui pelo sistema e é progressivamente dissipada como calor; ela não é reciclada pelos decompositores para retornar integralmente aos produtores. Alterar uma população pode afetar muitas outras, mas o resultado depende de recursos, competição, predadores alternativos e tempo de observação. Por isso, prever um aumento ou uma redução exige explicitar hipóteses, em vez de tratar toda teia como uma sequência automática e isolada.`,
    workedExample: {
      prompt:
        "Em um modelo simplificado, produtores incorporam 20.000 kJ em nova biomassa. Admita transferência de 10% para herbívoros e de 10% destes para carnívoros. Calcule as energias e explique o limite do modelo.",
      solution:
        "1. Para herbívoros: 20.000 × 0,10 = 2.000 kJ. 2. Para carnívoros: 2.000 × 0,10 = 200 kJ. 3. Os carnívoros recebem, nesse modelo, 1% da energia inicialmente incorporada pelos produtores. 4. A diferença não foi destruída: houve uso metabólico, dissipação de calor e energia em materiais não transferidos a esse elo. 5. Eficiências reais variam; os 10% foram uma hipótese fornecida, não uma lei fixa aplicável a toda teia.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Na cadeia capim → gafanhoto → sapo, o que indica a seta entre gafanhoto e sapo?",
        commentedAnswer:
          "Indica transferência de matéria e energia do gafanhoto, alimento, para o sapo, consumidor. Não indica a direção do ataque do predador.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Se 5.000 kJ estão disponíveis em um nível e a transferência seguinte é de 8%, qual energia chega ao próximo nível?",
        commentedAnswer:
          "5.000 × 0,08 = 400 kJ. O percentual foi dado para essa transferência específica.",
      },
      {
        difficulty: "análise",
        prompt:
          "Corrija: “Decompositores reciclam toda a energia dos organismos mortos para as plantas.”",
        commentedAnswer:
          "Decompositores participam da ciclagem da matéria e utilizam energia dos compostos orgânicos. Parte dessa energia é dissipada como calor; as plantas não recebem de volta toda a energia, necessitando de uma fonte como a luz.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Em uma área, serpentes comem roedores, e roedores comem sementes. A retirada de serpentes necessariamente reduz a quantidade de plantas? Explique uma previsão e duas condições que podem alterá-la.",
        commentedAnswer:
          "Uma hipótese é aumentar a população de roedores, intensificando o consumo de sementes e reduzindo o recrutamento de plantas. Isso não é necessário: outros predadores podem controlar os roedores e a disponibilidade de sementes ou doenças pode limitar seu crescimento. Espécies vegetais também respondem de formas diferentes.",
      },
    ],
    nextStep:
      "Desenhe uma teia com seis organismos de um ambiente brasileiro, indique a direção das transferências e escreva duas previsões condicionais sobre a retirada de uma espécie.",
    sources: [
      {
        label: "OpenStax — Biology 2e: Ecosystems",
        url: "https://openstax.org/books/biology-2e/pages/46-introduction",
      },
      {
        label: "OpenStax — Biology 2e: Energy Flow through Ecosystems",
        url: "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
      },
    ],
  }),
  unit({
    id: "historia-fontes-temporalidades",
    subjectSlug: "historia",
    title: "Fontes históricas, contexto e diferentes temporalidades",
    stage: "Fundamentos — pensamento histórico",
    estimatedMinutes: 30,
    objectives: [
      "Investigar autoria, finalidade e contexto de uma fonte.",
      "Distinguir acontecimento, registro e interpretação.",
      "Evitar anacronismos e reconhecer perspectivas silenciadas.",
    ],
    prerequisites: [
      "Ler pequenos relatos e legendas.",
      "Ordenar acontecimentos em antes, durante e depois.",
    ],
    explanation: `O conhecimento histórico é construído por perguntas dirigidas a vestígios do passado. Cartas, leis, objetos, construções, fotografias, registros sonoros e depoimentos podem servir como fontes. Uma fonte não entrega uma versão completa e neutra do que aconteceu: ela foi produzida em determinadas condições, por alguém, com possibilidades e interesses específicos. Uma fotografia registra algo que esteve diante de uma câmera, mas enquadramento, seleção, legenda e circulação influenciam o que ela comunica. Criticar uma fonte não significa descartá-la; significa avaliar quais perguntas ela ajuda a responder.

A distinção entre fonte primária e secundária depende da investigação. Uma carta do século XIX pode ser fonte primária para estudar seu autor; um livro atual sobre essa carta é uma interpretação posterior. Contudo, o próprio livro pode tornar-se fonte primária para pesquisar como a história era escrita na época de sua publicação. Para examinar um documento, pergunte quem o produziu, quando, para qual público e com que finalidade. Compare-o com outros registros, inclusive aqueles de grupos menos presentes nos arquivos oficiais. Ausência de registro não é prova automática de ausência de pessoas ou ações.

A cronologia organiza datas, mas explicar processos exige considerar durações diferentes. Uma lei pode ser assinada em um dia, enquanto mudanças sociais ligadas a ela ocorrem antes e depois. Periodizações são ferramentas interpretativas: marcos como “Brasil Colônia” ajudam a estudar, mas não tornam todas as regiões e experiências uniformes. Evitar anacronismo é não atribuir automaticamente ao passado conceitos e valores atuais como se tivessem o mesmo significado. Isso não impede analisar violência e desigualdade; exige compreender os contextos, os conflitos e as alternativas defendidas pelos próprios sujeitos históricos.`,
    workedExample: {
      prompt:
        "Um jornal de 1888 celebra a abolição da escravidão como um presente exclusivo da monarquia. Como analisar esse texto?",
      solution:
        "1. Identifique data, autoria ou linha editorial, público e posição política do jornal. 2. Separe o acontecimento legal de sua interpretação: a Lei Áurea foi assinada em 13 de maio de 1888, mas atribuir o processo exclusivamente à monarquia é uma narrativa. 3. Pergunte quais sujeitos aparecem e quais foram omitidos. 4. Compare com fontes sobre fugas, quilombos, ações judiciais, mobilização abolicionista e atuação de pessoas escravizadas e libertas. 5. Conclua que o jornal informa tanto sobre a celebração quanto sobre uma disputa de memória, sem representar sozinho todo o processo.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Uma panela antiga pode ser fonte histórica mesmo sem texto escrito? Indique uma pergunta possível.",
        commentedAnswer:
          "Sim. Material, marcas de uso e contexto de localização podem ajudar a investigar alimentação, técnicas ou circulação de objetos. Uma pergunta é: quais técnicas de produção foram empregadas?",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Liste três informações de contexto a buscar antes de usar um cartaz político como evidência.",
        commentedAnswer:
          "Autoria ou organização responsável, data de produção e público pretendido são três informações úteis. Finalidade, local de circulação e condições de preservação também ajudam.",
      },
      {
        difficulty: "análise",
        prompt:
          "Um retrato oficial mostra uma autoridade com uniforme e símbolos nacionais. Isso prova que toda a população apoiava seu governo?",
        commentedAnswer:
          "Não. O retrato mostra uma forma de representação e legitimação da autoridade. Apoio popular exige outras fontes e critérios; a imagem oficial pode ocultar conflitos e oposição.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Você pesquisa uma escola antiga e encontra um relatório que elogia suas instalações e uma carta de aluno que reclama de salas lotadas. Como tratar a divergência?",
        commentedAnswer:
          "Verifique datas, autores, finalidades e quais salas cada registro descreve. As fontes podem se referir a momentos ou setores diferentes, ou expressar interesses distintos. Procure matrículas, plantas e outros relatos; não escolha automaticamente uma como verdadeira nem suponha que as duas sejam falsas.",
      },
    ],
    nextStep:
      "Escolha um documento histórico digitalizado e produza uma ficha com autoria, data, público, finalidade, duas informações e duas perguntas que ele sozinho não responde.",
    sources: [
      {
        label: "Arquivo Nacional — Portal institucional e acervos",
        url: "https://www.gov.br/arquivonacional/pt-br",
      },
      {
        label: "Biblioteca Nacional Digital — Acervos e documentos",
        url: "https://bndigital.bn.gov.br/",
      },
    ],
  }),
  unit({
    id: "historia-colonizacao-resistencias",
    subjectSlug: "historia",
    title: "Colonização portuguesa, trabalho e resistências",
    stage: "Desenvolvimento — formação do Brasil",
    estimatedMinutes: 40,
    objectives: [
      "Relacionar colonização, ocupação territorial e exploração econômica.",
      "Diferenciar escravização indígena e tráfico de africanos sem apagar conexões.",
      "Reconhecer formas diversas de resistência à dominação colonial.",
    ],
    prerequisites: [
      "Localizar os séculos XVI a XVIII em uma linha do tempo.",
      "Examinar autoria e finalidade de fontes históricas.",
    ],
    explanation: `A chegada da expedição portuguesa em 1500 ocorreu em um território habitado por numerosos povos indígenas, com línguas, conhecimentos e formas de organização diversos. O início da colonização não foi a chegada de “civilização” a um espaço vazio. Nas primeiras décadas, a exploração do pau-brasil envolveu trocas, alianças e violência. A partir da década de 1530, a Coroa ampliou iniciativas de ocupação e produção, como capitanias hereditárias e lavoura açucareira. A implantação colonial variou entre regiões e encontrou negociações, conflitos e resistências permanentes.

A produção de açúcar articulou terra, equipamentos, comércio atlântico e trabalho compulsório. O engenho podia designar tanto instalações de processamento quanto uma unidade produtiva mais ampla. A escravização de indígenas teve grande importância e não desapareceu de modo imediato com a expansão do tráfico de africanos escravizados. Este tráfico conectou interesses econômicos e políticos de agentes em diferentes regiões do Atlântico e submeteu milhões de pessoas a deslocamento forçado e violência. Povos africanos também eram diversos; suas identidades não se reduziam à condição imposta de escravizados.

Pessoas submetidas à dominação atuaram historicamente por fugas, formação de quilombos, revoltas, preservação e transformação de práticas culturais, negociações e ações em espaços jurídicos e religiosos. Nenhuma forma isolada resume todas as experiências. A sociedade colonial incluía também trabalho livre, atividades de abastecimento, circulação interna e ocupações urbanas; não se limitava à exportação de um único produto. No século XVIII, a mineração intensificou mudanças territoriais e fiscais, sem encerrar a agricultura. Compreender esse conjunto exige relacionar estruturas de exploração às iniciativas dos sujeitos, evitando apresentar a população colonizada como passiva ou a independência posterior como destino inevitável.`,
    workedExample: {
      prompt:
        "Avalie a frase: “O açúcar era produzido apenas por africanos escravizados, e os indígenas ficaram fora da sociedade colonial.”",
      solution:
        "1. Identifique os absolutos “apenas” e “ficaram fora”. 2. Recorde que houve escravização e outras formas de exploração do trabalho indígena em diferentes regiões e períodos. 3. Reconheça a centralidade crescente de africanos escravizados em muitas áreas açucareiras, sem transformar isso em exclusividade absoluta. 4. Considere indígenas em aldeamentos, alianças, guerras, trocas e resistências, inclusive fora do controle colonial direto. 5. Reformule: “A produção açucareira utilizou intensamente trabalho escravizado, indígena e africano em configurações variáveis; povos indígenas participaram e resistiram à expansão colonial de maneiras diversas.”",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Por que a expressão “o Brasil estava vazio em 1500” é historicamente incorreta?",
        commentedAnswer:
          "O território era habitado por numerosos povos indígenas, com sociedades, línguas e formas próprias de uso do espaço. O Estado brasileiro ainda não existia, mas isso não significa ausência de habitantes e história.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Explique uma relação entre a produção açucareira e o comércio atlântico.",
        commentedAnswer:
          "O açúcar era comercializado em circuitos atlânticos, e a produção se conectava a financiamento, transporte e ao tráfico de africanos escravizados. Essas conexões contribuíam para os interesses econômicos da colonização.",
      },
      {
        difficulty: "análise",
        prompt:
          "Qual é o problema de tratar todas as pessoas trazidas da África como integrantes de uma única cultura?",
        commentedAnswer:
          "Isso apaga a diversidade de regiões, línguas, conhecimentos e experiências africanas. A violência do tráfico reuniu pessoas de origens distintas, que também produziram novas relações e práticas no contexto colonial.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um texto afirma que só revoltas armadas foram formas de resistência à escravidão. Apresente uma correção com três exemplos e uma cautela.",
        commentedAnswer:
          "A resistência incluiu fugas e quilombos, ações judiciais e preservação ou recriação de vínculos culturais, entre outras práticas. A cautela é não interpretar toda negociação ou manifestação cultural automaticamente da mesma forma: seu sentido depende do contexto e das evidências.",
      },
    ],
    nextStep:
      "Construa uma linha do tempo entre 1500 e 1800 com quatro processos, indicando em cada um agentes indígenas, africanos ou afrodescendentes e europeus, sem reduzir a narrativa a governantes.",
    sources: [
      {
        label: "IBGE — Brasil: 500 anos de povoamento",
        url: "https://brasil500anos.ibge.gov.br/",
      },
      {
        label: "SlaveVoyages — Base histórica do tráfico de pessoas escravizadas",
        url: "https://www.slavevoyages.org/",
      },
    ],
  }),
  unit({
    id: "geografia-cartografia-escalas",
    subjectSlug: "geografia",
    title: "Ler mapas: escala, orientação e representação",
    stage: "Fundamentos — cartografia",
    estimatedMinutes: 35,
    objectives: [
      "Interpretar título, legenda, orientação e fonte de mapas.",
      "Calcular distâncias usando escalas numéricas.",
      "Reconhecer que projeções e recortes influenciam a representação.",
    ],
    prerequisites: [
      "Converter centímetros, metros e quilômetros.",
      "Resolver multiplicações e divisões proporcionais.",
    ],
    explanation: `Um mapa é uma representação seletiva do espaço, elaborada para uma finalidade. O título informa o tema e o recorte; a legenda explica os símbolos; a escala relaciona distâncias no mapa e no terreno; a orientação indica direções; a fonte e a data ajudam a avaliar a informação. Nenhum desses elementos deve ser lido isoladamente. Um mapa de população municipal não mostra necessariamente a distribuição dentro de cada município, e uma cor intensa pode representar uma taxa alta em uma área pouco populosa, não o maior número absoluto de pessoas.

Na escala numérica 1:100.000, uma unidade no mapa corresponde a 100.000 unidades iguais no terreno. Assim, 1 cm representa 100.000 cm, equivalentes a 1 km. Quanto menor o denominador, maior a escala e, para o mesmo tamanho de papel, menor a área representada com possibilidade de mais detalhes. Um mapa 1:10.000 tem escala maior que um 1:1.000.000. A escala gráfica acompanha uma ampliação ou redução proporcional da imagem quando é redimensionada junto com ela; a escala numérica impressa deixa de valer se o tamanho for alterado sem atualização.

Representar a superfície aproximadamente esférica da Terra em um plano produz distorções. Projeções podem preservar certos atributos, como ângulos locais ou proporções de área, mas não preservam tudo simultaneamente em um mapa-múndi plano. A projeção de Mercator amplia relativamente as áreas de altas latitudes, o que deve ser considerado em comparações. Orientar o norte para cima é uma convenção frequente, não uma posição natural obrigatória. Ler criticamente um mapa envolve perguntar o que foi escolhido, omitido ou agregado e se a representação é adequada à comparação proposta.`,
    workedExample: {
      prompt:
        "Em um mapa de escala 1:250.000, dois pontos estão separados por 3,2 cm em linha reta. Qual é a distância no terreno? Ela equivale necessariamente ao trajeto por estrada?",
      solution:
        "1. Use a mesma unidade: 3,2 × 250.000 = 800.000 cm. 2. Converta: 100.000 cm = 1 km, portanto 800.000 cm = 8 km. 3. A medida corresponde à distância representada em linha reta no plano do mapa. 4. O trajeto rodoviário pode ser maior por curvas e desvios, e o relevo também pode afetar percursos. 5. A estimativa depende da escala válida e da precisão da medição.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Qual elemento explica o significado de cores e símbolos em um mapa?",
        commentedAnswer:
          "A legenda. Ela permite associar cores e símbolos às categorias ou aos valores representados.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Em uma escala 1:50.000, quantos quilômetros correspondem a 6 cm?",
        commentedAnswer:
          "6 × 50.000 = 300.000 cm = 3 km. É necessário converter a unidade depois de aplicar a escala.",
      },
      {
        difficulty: "análise",
        prompt:
          "Qual mapa tem escala maior: 1:20.000 ou 1:200.000? Qual tende a detalhar melhor um bairro?",
        commentedAnswer:
          "1:20.000 é maior, pois a redução é menor. Para o mesmo suporte, tende a permitir mais detalhes de uma área menor, sendo mais adequado ao bairro.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Uma imagem de mapa com escala numérica 1:100.000 é ampliada para o dobro de suas dimensões lineares. Qual passa a ser a escala efetiva? O que ocorre com uma barra de escala ampliada junto?",
        commentedAnswer:
          "A escala efetiva passa a 1:50.000: a mesma distância real ocupa o dobro do comprimento no papel. A barra gráfica continua válida se foi ampliada na mesma proporção; o texto 1:100.000 deixa de corresponder à imagem.",
      },
    ],
    nextStep:
      "Use um mapa local com escala conhecida para estimar duas distâncias; registre conversões e compare uma medida em linha reta com um trajeto real.",
    sources: [
      {
        label: "IBGE — Atlas Geográfico Escolar",
        url: "https://atlasescolar.ibge.gov.br/",
      },
      {
        label: "USGS — Map Projections",
        url: "https://www.usgs.gov/publications/map-projections-a-working-manual",
      },
    ],
  }),
  unit({
    id: "geografia-clima-urbanizacao",
    subjectSlug: "geografia",
    title: "Tempo, clima e riscos nas cidades",
    stage: "Desenvolvimento — sociedade e natureza",
    estimatedMinutes: 35,
    objectives: [
      "Distinguir tempo atmosférico de clima.",
      "Relacionar urbanização, escoamento e ilhas de calor.",
      "Analisar riscos considerando ameaça, exposição e vulnerabilidade.",
    ],
    prerequisites: [
      "Interpretar gráficos simples de temperatura e chuva.",
      "Reconhecer mudanças de estado da água e infiltração.",
    ],
    explanation: `Tempo atmosférico é o estado da atmosfera em determinado lugar e momento: chuva hoje à tarde, temperatura nesta manhã ou vento durante uma frente fria. Clima descreve padrões e variabilidade ao longo de períodos extensos, frequentemente analisados com referências de trinta anos. Um dia frio não refuta uma tendência de aquecimento, assim como uma tarde quente isolada não a comprova. Para comparar localidades, é preciso considerar estação do ano, latitude, altitude, influência marítima, relevo e circulação atmosférica, além da qualidade e extensão dos registros.

A urbanização transforma o balanço de energia e a circulação da água. Asfalto, concreto, pouca vegetação, geometria das construções e liberação de calor podem contribuir para ilhas de calor urbanas, cuja intensidade varia no espaço e no tempo. Impermeabilizar o solo reduz oportunidades de infiltração e tende a acelerar o escoamento superficial. Chuvas intensas, drenagem insuficiente, ocupação de várzeas e obstruções podem se combinar em alagamentos e inundações. Não é correto atribuir todos os episódios a uma única causa ou supor que toda cidade responda da mesma forma.

Risco não depende apenas da intensidade de uma ameaça natural. Ele envolve quem ou o que está exposto e as condições de vulnerabilidade e capacidade de resposta. Moradias frágeis, ausência de infraestrutura, acesso limitado a alertas e desigualdade podem aumentar perdas diante da mesma chuva. Planejamento urbano, proteção de encostas e margens, saneamento, áreas permeáveis, arborização apropriada e defesa civil atuam em dimensões diferentes. Medidas de adaptação precisam considerar os moradores e evitar deslocamentos sem garantia de direitos. A análise geográfica relaciona processos físicos às decisões históricas de ocupação e investimento.`,
    workedExample: {
      prompt:
        "Dois bairros recebem 60 mm de chuva em duas horas. Um alaga intensamente; o outro, não. A diferença prova que choveu mais no primeiro?",
      solution:
        "1. Use o dado fornecido: os acumulados informados são iguais. 2. Verifique como e onde foram medidos, pois postos podem não representar toda a área. 3. Se a comparação for adequada, investigue impermeabilização, relevo, drenagem, cursos d'água e condições anteriores do solo. 4. Para avaliar danos, acrescente exposição de moradias e infraestrutura e condições de vulnerabilidade. 5. Conclua que chuva semelhante pode ter impactos diferentes; não se pode inferir maior precipitação apenas pelo alagamento.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "“Amanhã haverá máxima de 29 °C” descreve tempo ou clima? Justifique.",
        commentedAnswer:
          "Tempo atmosférico, pois é uma previsão para um período curto e definido. Clima exige analisar padrões e variabilidade em séries longas.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Explique como substituir uma área de solo vegetado por pavimento impermeável pode alterar o escoamento.",
        commentedAnswer:
          "A substituição tende a reduzir a infiltração e aumentar a parcela da chuva que escoa rapidamente pela superfície, embora o efeito dependa de características locais e da drenagem.",
      },
      {
        difficulty: "análise",
        prompt:
          "Uma cidade registrou um recorde de calor em um dia. Esse dado sozinho permite calcular sua tendência climática?",
        commentedAnswer:
          "Não. É necessário examinar uma série de dados comparáveis, verificar medições e analisar tendências e variabilidade. O recorde pode integrar a evidência, mas isoladamente não fornece a tendência.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Proponha uma ação estrutural e uma ação de preparação para reduzir danos por inundações, explicando o que cada uma modifica.",
        commentedAnswer:
          "Uma ação estrutural possível é recuperar áreas de retenção e permeabilidade com planejamento da drenagem, reduzindo picos de escoamento. Uma ação de preparação é organizar alertas e rotas de evacuação acessíveis, melhorando resposta e reduzindo exposição durante o evento. Elas são complementares, não garantias de risco zero.",
      },
    ],
    nextStep:
      "Consulte uma série mensal de chuva ou temperatura do INMET, diferencie observação e média de referência e descreva uma limitação da comparação.",
    sources: [
      {
        label: "INMET — Instituto Nacional de Meteorologia",
        url: "https://portal.inmet.gov.br/",
      },
      {
        label: "IPCC — AR6, Grupo de Trabalho II: impactos, adaptação e vulnerabilidade",
        url: "https://www.ipcc.ch/report/ar6/wg2/",
      },
    ],
  }),
  unit({
    id: "ingles-present-simple-routines",
    subjectSlug: "ingles",
    title: "Present simple: rotinas, perguntas e frequência",
    stage: "Fundamentos — comunicação cotidiana",
    estimatedMinutes: 30,
    objectives: [
      "Descrever rotinas usando present simple.",
      "Construir perguntas e negativas com do e does.",
      "Interpretar advérbios de frequência em contexto.",
    ],
    prerequisites: [
      "Reconhecer os pronomes I, you, he, she, it, we e they.",
      "Conhecer verbos cotidianos como study, work e play.",
    ],
    explanation: `O present simple é usado, entre outras funções, para hábitos, situações relativamente estáveis e generalizações. “I study at night” significa que estudar à noite faz parte de uma rotina; não afirma que a pessoa está estudando no momento da fala. Em frases afirmativas com he, she e it, o verbo geralmente recebe -s: “She works”. Algumas terminações exigem -es, como em “He watches”, e verbos terminados em consoante + y trocam y por -ies: “She studies”. “Have” apresenta a forma “has” nessa pessoa.

Para perguntas e negativas com a maioria dos verbos de ação, usamos do ou does. “Do you study English?” pergunta sobre a rotina; “She does not study on Sundays” expressa uma negativa. Quando does aparece como auxiliar, o verbo principal volta à forma básica: “Does he work?”, e não “Does he works?”. As contrações don't e doesn't são frequentes. O verbo be segue outro padrão: “She is tired”, “Is she tired?” e “She isn't tired”. Não se deve aplicar automaticamente do e does a esse uso de be.

Advérbios ajudam a indicar frequência sem definir percentuais exatos. Always, usually, often, sometimes e never expressam, respectivamente, sempre, geralmente, frequentemente, às vezes e nunca. Em posições comuns, aparecem antes do verbo principal, como em “I usually walk to school”, mas depois de be, como em “She is usually early”. Expressões como “every day” e “twice a week” costumam ficar no final. Ao interpretar um pequeno texto, observe marcadores de rotina e sujeito; traduções palavra por palavra podem esconder a função de auxiliares que não têm equivalente isolado em português.`,
    workedExample: {
      prompt:
        "Passe “Marina studies English every day” para a negativa e para uma pergunta, preservando o sujeito.",
      solution:
        "1. Identifique Marina como terceira pessoa do singular, equivalente a she. 2. Escolha does para formar pergunta ou negativa. 3. Retire a marca -ies do verbo e recupere a forma básica study, porque a concordância fica no auxiliar. 4. Negativa: “Marina doesn't study English every day.” 5. Pergunta: “Does Marina study English every day?” 6. A negativa diz que não é uma rotina diária; não significa necessariamente que Marina nunca estuda inglês.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt: "Complete: “He ___ to school by bus.” Use go.",
        commentedAnswer:
          "“He goes to school by bus.” Na afirmativa com he, go assume a forma goes.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Transforme “They play football on Saturdays” em pergunta e negativa.",
        commentedAnswer:
          "Pergunta: “Do they play football on Saturdays?” Negativa: “They don't play football on Saturdays.” Com they, usa-se do, e play permanece na forma básica.",
      },
      {
        difficulty: "análise",
        prompt:
          "Corrija “Does she studies at night?” e explique por que “She doesn't study every day” não equivale a “She never studies”.",
        commentedAnswer:
          "O correto é “Does she study at night?”. Does já marca a terceira pessoa. “Doesn't study every day” nega a frequência diária, mas permite estudo em alguns dias; “never studies” indica ausência do hábito.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Escreva três frases sobre uma rotina fictícia: uma afirmativa com she, uma negativa e uma pergunta com what time.",
        commentedAnswer:
          "Modelo: “She usually studies in the afternoon. She doesn't study on Sundays. What time does she start?” Há -s apenas na afirmativa studies; após doesn't e does, usam-se study e start.",
      },
    ],
    nextStep:
      "Escreva cinco frases verdadeiras sobre sua semana e transforme duas em perguntas para entrevistar um colega, usando do ou does corretamente.",
    sources: [
      {
        label: "British Council — Present simple",
        url: "https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/present-simple",
      },
      {
        label: "Cambridge Dictionary — Present simple",
        url: "https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work",
      },
    ],
  }),
  unit({
    id: "ingles-past-simple-narratives",
    subjectSlug: "ingles",
    title: "Past simple: narrar acontecimentos concluídos",
    stage: "Desenvolvimento — narrativas",
    estimatedMinutes: 35,
    objectives: [
      "Reconhecer verbos regulares e irregulares no passado.",
      "Formar perguntas e negativas com did.",
      "Organizar uma narrativa curta com marcadores temporais.",
    ],
    prerequisites: [
      "Construir frases simples com sujeito e verbo.",
      "Usar auxiliares em perguntas no present simple.",
    ],
    explanation: `O past simple permite narrar eventos e situações situados em um período passado, frequentemente concluído no contexto. Expressões como yesterday, last week e two days ago ajudam a localizar os acontecimentos. Em “We visited a museum yesterday”, a visita é apresentada como um evento passado. Verbos regulares costumam receber -ed, mas há ajustes de escrita: live torna-se lived e study torna-se studied. Alguns verbos são irregulares, como go → went, see → saw e buy → bought; suas formas devem ser aprendidas em frases e contextos, não deduzidas pela terminação regular.

Nas perguntas e negativas com a maioria dos verbos, usamos did e a forma básica do verbo principal. “Did they visit the museum?” e “They didn't visit the museum” não mantêm -ed em visit. A mesma regra vale para irregulares: “Did she go?”, nunca “Did she went?”. Nas afirmativas, a forma passada não varia com a pessoa: “I went” e “She went”. O verbo be é uma exceção importante: emprega was ou were, e forma perguntas por inversão, como “Were you tired?”, sem did nesse padrão.

Uma narrativa clara combina acontecimentos com referências temporais e conectores, como first, then, after that e finally. Esses termos organizam a sequência, mas não demonstram por si só relação de causa. “I missed the bus, so I walked” apresenta uma consequência, enquanto “I missed the bus and met Ana” apenas coordena fatos no trecho. Na leitura, acompanhe os sujeitos para não atribuir todas as ações à mesma pessoa. Ao escrever, verifique se a frase se refere a um passado definido e se a presença de did exige devolver o verbo à forma básica.`,
    workedExample: {
      prompt:
        "Reescreva no passado: “On Saturdays, Leo goes to the library and studies. He doesn't buy books.” Use yesterday em vez da referência habitual.",
      solution:
        "1. Troque a referência por “Yesterday”, estabelecendo um período passado. 2. Converta go para o irregular went. 3. Converta study para studied. 4. Na negativa, troque doesn't por didn't e mantenha buy na forma básica. 5. Resultado: “Yesterday, Leo went to the library and studied. He didn't buy books.” 6. Uma pergunta possível é “Did Leo go to the library yesterday?”, com go após did.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt: "Complete no passado: “Yesterday, we ___ a film.” Use watch.",
        commentedAnswer:
          "“Yesterday, we watched a film.” Watch é regular; acrescenta-se -ed.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Transforme “Ana bought a notebook” em pergunta e negativa.",
        commentedAnswer:
          "“Did Ana buy a notebook?” e “Ana didn't buy a notebook.” Após did ou didn't, bought retorna à forma básica buy.",
      },
      {
        difficulty: "análise",
        prompt:
          "Corrija “Did you were at school yesterday?” e “He didn't went home”.",
        commentedAnswer:
          "“Were you at school yesterday?” usa inversão com be. “He didn't go home” usa did com o verbo principal na forma básica. Os dois padrões não devem ser misturados.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Escreva uma narrativa de três frases sobre ontem com um verbo irregular, um regular e uma negativa. Acrescente uma pergunta sobre ela.",
        commentedAnswer:
          "Modelo: “Yesterday, I went to the park. Then, I played volleyball. I didn't stay late. Did you play volleyball yesterday?” Went é irregular, played é regular, e stay e play aparecem na forma básica após did.",
      },
    ],
    nextStep:
      "Escreva um diário fictício de seis frases sobre o último fim de semana e sublinhe os verbos; depois transforme duas afirmativas em perguntas.",
    sources: [
      {
        label: "British Council — Past simple",
        url: "https://learnenglish.britishcouncil.org/grammar/english-grammar-reference/past-simple",
      },
      {
        label: "Cambridge Dictionary — Past simple",
        url: "https://dictionary.cambridge.org/grammar/british-grammar/past-simple-i-worked",
      },
    ],
  }),
  unit({
    id: "fisica-movimento-velocidade",
    subjectSlug: "fisica",
    title: "Movimento, referencial e velocidade média",
    stage: "Fundamentos — cinemática",
    estimatedMinutes: 35,
    objectives: [
      "Descrever movimento em relação a um referencial.",
      "Distinguir distância percorrida e deslocamento.",
      "Calcular velocidade média e interpretar gráficos de posição.",
    ],
    prerequisites: [
      "Operar com razões e números negativos.",
      "Converter horas, minutos, metros e quilômetros.",
    ],
    explanation: `Dizer que um corpo está em movimento exige indicar um referencial. Uma estudante sentada está em repouso em relação ao banco de um ônibus, mas em movimento em relação à rua quando o ônibus se desloca. Para descrever uma trajetória em uma dimensão, escolhemos uma origem, um eixo e um sentido positivo. A posição é uma coordenada nesse sistema, não uma distância acumulada. Uma posição negativa apenas indica um lado da origem; não significa que o corpo tenha percorrido uma “distância negativa”.

O deslocamento é a diferença entre posição final e inicial: Δs = s final − s inicial. A distância percorrida soma os comprimentos de todos os trechos e nunca é negativa. Em um passeio de ida e volta ao ponto de partida, o deslocamento é zero, mas a distância é positiva. A velocidade média em uma dimensão é Δs/Δt e pode ser negativa, positiva ou nula. Já a rapidez média é a distância total dividida pelo tempo total. Alguns materiais escolares chamam esta última de velocidade escalar média; por isso, convém conferir a definição usada em cada problema.

Em um gráfico de posição por tempo, a inclinação de uma reta representa a velocidade naquele trecho. Uma reta horizontal indica posição constante, não ausência de tempo. Inclinação negativa indica movimento no sentido negativo do eixo, e não necessariamente redução da rapidez. Para um movimento uniforme, s = s₀ + vt relaciona posição, posição inicial, velocidade constante e tempo decorrido. Esse modelo precisa de unidades compatíveis e vale apenas nos intervalos em que a velocidade é considerada constante. A média não revela sozinha todas as paradas e variações ocorridas durante o percurso.`,
    workedExample: {
      prompt:
        "Uma pessoa caminha de x = 0 até x = 120 m em 60 s e retorna até x = 40 m em mais 40 s. Calcule deslocamento, distância, velocidade média e rapidez média.",
      solution:
        "1. Tempo total: 60 + 40 = 100 s. 2. Deslocamento: 40 − 0 = +40 m. 3. Distância: 120 m na ida mais 80 m na volta, totalizando 200 m. 4. Velocidade média: 40/100 = +0,4 m/s, no sentido positivo. 5. Rapidez média: 200/100 = 2 m/s. 6. Os resultados diferem porque deslocamento considera apenas as posições inicial e final, enquanto distância soma o percurso.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt: "Converta 72 km/h para m/s.",
        commentedAnswer:
          "72 ÷ 3,6 = 20 m/s. O fator vem de 1 km = 1.000 m e 1 h = 3.600 s.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Em movimento uniforme, um móvel parte de s₀ = 10 m com v = 3 m/s. Qual é a posição após 8 s?",
        commentedAnswer:
          "s = 10 + 3 × 8 = 34 m. O deslocamento foi 24 m, diferente da posição final de 34 m.",
      },
      {
        difficulty: "análise",
        prompt:
          "Em um gráfico posição × tempo, a posição cai linearmente de 30 m para 10 m em 5 s. Qual é a velocidade e o que significa seu sinal?",
        commentedAnswer:
          "v = (10 − 30)/5 = −4 m/s. O sinal indica movimento no sentido negativo do eixo. Como a linha é reta, a velocidade é constante nesse trecho.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Uma ciclista percorre 6 km a 12 km/h e outros 6 km a 24 km/h, sem paradas. Sua rapidez média é 18 km/h?",
        commentedAnswer:
          "Não. Os tempos são 6/12 = 0,5 h e 6/24 = 0,25 h. A rapidez média é 12/0,75 = 16 km/h. A média aritmética das velocidades não vale aqui porque os intervalos de tempo são diferentes.",
      },
    ],
    nextStep:
      "Crie uma tabela de posição a cada 10 segundos para um trajeto fictício com ida, parada e retorno; desenhe o gráfico e calcule as duas médias.",
    sources: [
      {
        label: "OpenStax — Physics: Motion in One Dimension",
        url: "https://openstax.org/books/physics/pages/2-introduction",
      },
      {
        label: "OpenStax — College Physics 2e: Displacement",
        url: "https://openstax.org/books/college-physics-2e/pages/2-1-displacement",
      },
    ],
  }),
  unit({
    id: "fisica-forcas-newton",
    subjectSlug: "fisica",
    title: "Forças e leis de Newton em situações cotidianas",
    stage: "Desenvolvimento — dinâmica",
    estimatedMinutes: 40,
    objectives: [
      "Identificar forças e calcular a resultante em uma dimensão.",
      "Aplicar a segunda lei de Newton com unidades coerentes.",
      "Distinguir equilíbrio de forças e pares de ação e reação.",
    ],
    prerequisites: [
      "Interpretar velocidade e variação de velocidade.",
      "Somar números com sinais e resolver equações simples.",
    ],
    explanation: `Força descreve uma interação e é uma grandeza vetorial: possui intensidade, direção e sentido. Para analisar o movimento de um corpo, identifique quais outros corpos interagem com ele e represente as forças em um diagrama. O peso é a força gravitacional exercida pela Terra; perto da superfície, seu módulo pode ser aproximado por P = mg. A normal é uma força de contato perpendicular à superfície e não é sempre igual ao peso. O atrito atua na interação entre superfícies e pode impedir ou se opor ao deslizamento relativo, conforme a situação.

Em referenciais inerciais, a primeira lei de Newton afirma que uma resultante nula corresponde à manutenção da velocidade: o corpo pode permanecer parado ou seguir em movimento retilíneo uniforme. Não é necessário haver uma força resultante no sentido do movimento para que ele continue. A segunda lei relaciona resultante, massa e aceleração: para massa constante, F resultante = ma. A unidade newton equivale a kg·m/s². A aceleração tem o sentido da resultante e representa variação da velocidade, podendo aumentar, diminuir ou mudar a direção do movimento.

A terceira lei descreve forças de uma mesma interação sobre corpos diferentes. Se uma pessoa empurra uma parede, a parede exerce nela uma força de mesmo módulo e direção, com sentido oposto. Essas forças não se anulam no diagrama de um único corpo porque atuam em corpos distintos. Já peso e normal de um livro parado sobre uma mesa podem se equilibrar no livro, mas não formam um par de ação e reação. A reação ao peso é a força gravitacional exercida pelo livro sobre a Terra; a reação à normal é a força do livro sobre a mesa. Separar corpos e interações evita confusões frequentes.`,
    workedExample: {
      prompt:
        "Uma caixa de 5 kg é puxada horizontalmente com 18 N para a direita e sofre atrito de 8 N para a esquerda. Sem aceleração vertical, calcule a aceleração horizontal. Use g = 10 m/s².",
      solution:
        "1. Escolha a direita como sentido positivo. 2. Resultante horizontal: 18 − 8 = 10 N. 3. Pela segunda lei: a = 10/5 = 2 m/s² para a direita. 4. Na vertical, o peso vale 5 × 10 = 50 N para baixo. 5. Como a tração é horizontal e não há aceleração vertical, a normal vale 50 N para cima. 6. Peso e normal se equilibram nessa direção, mas não constituem par de ação e reação.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Duas forças horizontais de 12 N e 7 N atuam em sentidos opostos. Qual é o módulo da resultante?",
        commentedAnswer:
          "5 N, no sentido da força de 12 N. Como são opostas e colineares, subtraem-se os módulos.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Qual resultante produz aceleração de 3 m/s² em um carrinho de 4 kg?",
        commentedAnswer:
          "F resultante = ma = 4 × 3 = 12 N, na direção e no sentido da aceleração.",
      },
      {
        difficulty: "análise",
        prompt:
          "Um carro segue em linha reta com velocidade constante. Isso significa que nenhuma força atua nele?",
        commentedAnswer:
          "Não. Significa que a resultante é nula no referencial considerado inercial. Tração e resistências podem se equilibrar, assim como peso e forças de sustentação na direção vertical.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um elevador e sua carga têm massa total de 600 kg e aceleram para cima a 2 m/s². Com g = 10 m/s², calcule a tração total de sustentação e explique por que não é igual ao peso.",
        commentedAnswer:
          "Escolhendo para cima como positivo: T − mg = ma. Logo, T = 600 × (10 + 2) = 7.200 N. O peso é 6.000 N; a tração é maior para produzir resultante de 1.200 N para cima. Desconsideram-se outras forças verticais.",
      },
    ],
    nextStep:
      "Desenhe diagramas de forças para um livro sobre a mesa e uma caixa puxada horizontalmente; em cada seta, escreva quem exerce a força e sobre qual corpo.",
    sources: [
      {
        label: "OpenStax — Physics: Force and Newton's Laws of Motion",
        url: "https://openstax.org/books/physics/pages/4-introduction",
      },
      {
        label: "OpenStax — College Physics 2e: Newton's Third Law",
        url: "https://openstax.org/books/college-physics-2e/pages/4-4-newtons-third-law-of-motion-symmetry-in-forces",
      },
    ],
  }),
  unit({
    id: "quimica-materia-particulas",
    subjectSlug: "quimica",
    title: "Matéria, partículas, substâncias e misturas",
    stage: "Fundamentos — modelos da matéria",
    estimatedMinutes: 35,
    objectives: [
      "Distinguir elemento, substância e mistura.",
      "Relacionar estados físicos à organização das partículas.",
      "Classificar sistemas sem confundir fases e componentes.",
    ],
    prerequisites: [
      "Reconhecer estados físicos da matéria.",
      "Distinguir observação macroscópica de explicação por modelo.",
    ],
    explanation: `A Química relaciona propriedades observáveis da matéria a modelos de sua constituição. Um elemento químico é definido pelo número de prótons de seus átomos. Átomos podem participar de moléculas, como O₂ e H₂O, ou de estruturas que não são formadas por moléculas discretas, como muitos sólidos iônicos. Uma substância simples é constituída por um único elemento, mesmo que sua molécula tenha vários átomos, como O₂. Uma substância composta reúne mais de um elemento em composição definida, como a água pura. O₂ e H₂O não são elementos: são fórmulas de substâncias.

Misturas contêm duas ou mais substâncias e podem apresentar composição variável. Uma solução de sal em água é uma mistura homogênea quando todo o sal está dissolvido e o sistema apresenta uma fase. Já água e óleo, em condições usuais após a separação, formam fases distintas. Fase é uma região com propriedades macroscópicas uniformes; componente é uma substância considerada na composição do sistema. Gelo e água líquida puros podem formar duas fases de um único componente. Portanto, contar fases não equivale a contar substâncias nem prova que um sistema seja uma mistura.

Nos modelos de partículas, sólidos têm organização e movimentos limitados em torno de posições, líquidos permitem maior rearranjo e gases apresentam partículas muito mais afastadas em média. Aquecer aumenta, em geral, a energia do sistema; durante uma mudança de estado de uma substância pura, sob pressão constante e condições de equilíbrio, a temperatura pode permanecer constante enquanto há coexistência das fases. Derreter gelo não transforma moléculas de água em hidrogênio e oxigênio. Já uma transformação química altera a composição por reorganização dos átomos, sem criar um elemento novo por simples mudança de estado.`,
    workedExample: {
      prompt:
        "Classifique: A) água líquida pura com gelo puro; B) água com todo o açúcar dissolvido; C) água e óleo separados. Indique componentes e fases no modelo escolar.",
      solution:
        "1. Em A, há apenas H₂O: um componente e duas fases, sólida e líquida; é um sistema heterogêneo, mas não uma mistura. 2. Em B, considerando água e sacarose, há dois componentes e uma fase homogênea, desde que todo o açúcar esteja dissolvido. 3. Em C, considerando água e óleo como componentes do modelo simplificado, há duas fases e uma mistura heterogênea. 4. Óleo comercial é, rigorosamente, uma mistura de substâncias; a contagem simplificada deve explicitar essa convenção. 5. A classificação depende da composição e das condições observadas.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "O₂ é substância simples ou composta? E H₂O? Justifique pelo número de elementos, não pelo número de átomos.",
        commentedAnswer:
          "O₂ é simples porque contém somente o elemento oxigênio. H₂O é composta porque contém hidrogênio e oxigênio. Ter mais de um átomo não torna uma substância composta.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Água e sal totalmente dissolvido formam uma ou duas fases? Isso é substância pura?",
        commentedAnswer:
          "Uma fase, em uma solução homogênea nas condições descritas. Não é substância pura, pois contém água e sal.",
      },
      {
        difficulty: "análise",
        prompt:
          "Um aluno diz: “Ao ferver, a molécula de água se separa em hidrogênio e oxigênio”. Corrija usando o modelo de partículas.",
        commentedAnswer:
          "Na vaporização, as moléculas de H₂O permanecem moléculas de água e passam a ficar mais afastadas em média. Não ocorre, por esse processo, decomposição em H₂ e O₂.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Um recipiente fechado tem gelo, solução aquosa de sal não saturada e óleo separado. Sem contar o ar, quantas fases há? Por que não se pode obter o número exato de substâncias apenas contando essas fases?",
        commentedAnswer:
          "Há três fases no modelo descrito: gelo, solução líquida e óleo. Uma fase pode conter várias substâncias, como a solução de água e sal; além disso, óleo geralmente contém diferentes compostos. Assim, o número de fases não fornece o número de substâncias.",
      },
    ],
    nextStep:
      "Classifique cinco sistemas do cotidiano por fases e composição, sem ingerir ou misturar produtos; para cada um, escreva uma limitação do que é possível concluir apenas olhando.",
    sources: [
      {
        label: "OpenStax — Chemistry 2e: Phases and Classification of Matter",
        url: "https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter",
      },
      {
        label: "OpenStax — Chemistry 2e: Physical and Chemical Properties",
        url: "https://openstax.org/books/chemistry-2e/pages/1-3-physical-and-chemical-properties",
      },
    ],
  }),
  unit({
    id: "quimica-reacoes-conservacao",
    subjectSlug: "quimica",
    title: "Reações químicas e conservação dos átomos",
    stage: "Desenvolvimento — transformações químicas",
    estimatedMinutes: 40,
    objectives: [
      "Interpretar reagentes, produtos e coeficientes em equações.",
      "Balancear equações simples conservando átomos.",
      "Explicar resultados de massa considerando os limites do sistema.",
    ],
    prerequisites: [
      "Distinguir substâncias simples, compostas e misturas.",
      "Ler símbolos e índices em fórmulas como H₂O e CO₂.",
    ],
    explanation: `Uma reação química envolve transformação de substâncias por reorganização dos átomos e das ligações. A equação química representa reagentes à esquerda e produtos à direita da seta. Fórmulas identificam as substâncias; coeficientes indicam proporções entre entidades ou quantidades de matéria. Em 2 H₂ + O₂ → 2 H₂O, duas moléculas de hidrogênio reagem com uma de oxigênio para formar duas de água no modelo molecular. Isso não significa que 2 gramas de hidrogênio reajam com 1 grama de oxigênio, pois moléculas diferentes têm massas diferentes.

Balancear uma equação consiste em ajustar coeficientes para manter igual a quantidade de átomos de cada elemento nos dois membros. Os índices das fórmulas não podem ser alterados para facilitar a conta: trocar H₂O por H₂O₂ muda a substância, de água para peróxido de hidrogênio. Uma estratégia é contar os átomos, ajustar um elemento de cada vez e repetir a contagem final. Essa conservação vale para as reações químicas usuais tratadas aqui; transformações nucleares envolvem outro nível de descrição e não devem ser confundidas com o rearranjo químico.

A conservação da massa precisa ser aplicada a um sistema bem definido. Em um recipiente aberto, a massa medida pode diminuir se um produto gasoso escapar, ou aumentar se um reagente do ar for incorporado. Isso não representa destruição ou criação de matéria na reação. Em um sistema fechado que inclui todos os reagentes e produtos, as massas são conservadas na aproximação química escolar. Mudança de cor, liberação de gás ou variação de temperatura podem sugerir transformação, mas nenhum sinal isolado substitui uma análise: bolhas também aparecem na ebulição, que é uma mudança física. Investigações exigem segurança; não misture produtos de limpeza nem feche recipientes que gerem gás.`,
    workedExample: {
      prompt:
        "Balanceie a combustão completa do metano: CH₄ + O₂ → CO₂ + H₂O. Depois calcule a massa de produtos se 16 g de metano reagirem totalmente com 64 g de oxigênio, sem perdas.",
      solution:
        "1. O carbono já está equilibrado: um átomo em cada lado. 2. Há quatro hidrogênios no metano; coloque 2 diante de H₂O. 3. Os produtos têm quatro oxigênios no total: dois em CO₂ e dois em 2 H₂O; coloque 2 diante de O₂. 4. Resultado: CH₄ + 2 O₂ → CO₂ + 2 H₂O. 5. Nas proporções fornecidas, a massa total dos produtos é 16 + 64 = 80 g. 6. Esse total inclui dióxido de carbono e água; não se pode atribuir os 80 g apenas a um produto.",
    },
    practices: [
      {
        difficulty: "inicial",
        prompt:
          "Em 2 H₂ + O₂ → 2 H₂O, quais são os reagentes e o produto?",
        commentedAnswer:
          "Os reagentes são hidrogênio, H₂, e oxigênio, O₂. O produto é água, H₂O. Os coeficientes indicam proporções, não novas substâncias.",
      },
      {
        difficulty: "aplicação",
        prompt:
          "Balanceie Fe + O₂ → Fe₂O₃ usando os menores coeficientes inteiros positivos.",
        commentedAnswer:
          "4 Fe + 3 O₂ → 2 Fe₂O₃. Há quatro átomos de ferro e seis de oxigênio em cada lado. Os índices de Fe₂O₃ permanecem inalterados.",
      },
      {
        difficulty: "análise",
        prompt:
          "Uma reação em recipiente aberto libera gás e a massa medida diminui. A conservação da massa foi violada?",
        commentedAnswer:
          "Não necessariamente. O gás pode ter saído do recipiente e, portanto, do sistema que foi pesado. Considerando também o gás liberado e todas as trocas de matéria, a conservação continua válida na aproximação química usual.",
      },
      {
        difficulty: "desafio",
        prompt:
          "Em um sistema fechado, 12 g de A são misturados com 20 g de B. Formam-se 28 g de C e restam 4 g de B. Quanto de B reagiu e há coerência com a conservação da massa?",
        commentedAnswer:
          "Reagiram 20 − 4 = 16 g de B. Com os 12 g de A, isso totaliza 28 g de C. A massa inicial é 32 g e a final é 28 + 4 = 32 g. O excesso de B permanece no sistema e não deve ser ignorado.",
      },
    ],
    nextStep:
      "Balanceie H₂ + Cl₂ → HCl e N₂ + H₂ → NH₃, fazendo uma tabela de contagem de átomos antes e depois de cada ajuste; não realize as reações.",
    sources: [
      {
        label: "OpenStax — Chemistry 2e: Writing and Balancing Chemical Equations",
        url: "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations",
      },
      {
        label: "OpenStax — Chemistry 2e: Reaction Yields",
        url: "https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields",
      },
    ],
  }),
];

/**
 * Slugs desconhecidos retornam uma lista vazia.
 * A ordem das unidades corresponde à progressão pedagógica da matéria.
 */
export function getLearningUnits(slug: string): readonly LearningUnit[] {
  return units.filter((item) => item.subjectSlug === slug);
}

/**
 * A busca exige correspondência de matéria e ID.
 * IDs de outra matéria ou inexistentes retornam undefined.
 */
export function getLearningUnit(
  slug: string,
  unitId: string,
): LearningUnit | undefined {
  return units.find(
    (item) => item.subjectSlug === slug && item.id === unitId,
  );
}
