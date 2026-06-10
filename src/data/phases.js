export const phases = [
  // ================= NÍVEL 1: REVISÃO DE JAVASCRIPT MODERNO =================
  {
    id: 1,
    level: 1,
    title: "Variáveis Modernas",
    subtitle: "Entendendo let, const e escopo de bloco",
    theory: `
      <p>No JavaScript moderno (ES6+), deixamos de usar <code>var</code> para declarar variáveis devido a problemas de escopo de função que causavam vazamento de dados. Agora usamos:</p>
      <ul>
        <li><code>const</code>: Para constantes (valores ou referências que não serão reatribuídos). É a melhor prática padrão.</li>
        <li><code>let</code>: Para variáveis de escopo de bloco cujo valor precisará ser alterado posteriormente.</li>
      </ul>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual o escopo de uma variável declarada com 'let' ou 'const'?",
        options: [
          "Escopo global apenas.",
          "Escopo de bloco (limitada ao bloco {}, como loops, ifs ou funções em que foi declarada).",
          "Escopo de arquivo, vazando automaticamente para qualquer outro script do projeto.",
          "Não possui escopo definido, comportando-se exatamente como o var."
        ],
        correctAnswer: 1,
        explanation: "let e const respeitam escopo de bloco, evitando conflitos de nomes fora de loops, condicionais ou funções."
      },
      b: {
        type: "blanks",
        question: "Complete as lacunas para declarar uma constante de configuração e uma variável contadora de escopo de bloco:",
        code: `[INPUT_0] PORTA = 3000;
[INPUT_1] totalConexoes = 0;
totalConexoes = totalConexoes + 1;`,
        answers: ["const", "let"],
        explanation: "PORTA é uma constante (não muda), enquanto totalConexoes é reatribuída, exigindo o let."
      },
      c: {
        type: "code",
        instructions: "Declare uma constante chamada `TAXA` com o valor numérico `0.15` e uma variável chamada `saldo` com valor `100`. Em seguida, reatribua à variável `saldo` o seu valor original somado a `saldo * TAXA`. Retorne a variável `saldo` no final.",
        hint: "Use const TAXA = 0.15; let saldo = 100; depois saldo = saldo + (saldo * TAXA); e retorne saldo;",
        initialCode: `function calcular() {
  // Escreva seu código aqui:
  
}
`,
        validation: `
          try {
            if (typeof calcular !== 'function') throw new Error("A função 'calcular' precisa ser declarada.");
            const res = calcular();
            if (res !== 115) throw new Error("O saldo final deveria ser 115, mas retornou " + res);
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 2,
    level: 1,
    title: "Arrow Functions (Básico)",
    subtitle: "A sintaxe moderna de funções em JavaScript",
    theory: `
      <p>Arrow Functions fornecem uma sintaxe compacta para declarar funções em JavaScript usando o operador <code>=></code>.</p>
      <pre><code>// Clássica:
function dobro(x) { return x * 2; }

// Arrow Function:
const dobro = (x) => { return x * 2; };</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Como declaramos uma Arrow Function que não recebe nenhum parâmetro?",
        options: [
          "const ola = => { ... }",
          "const ola = () => { ... }",
          "const ola = _ => { ... }",
          "As opções B e C estão corretas."
        ],
        correctAnswer: 3,
        explanation: "Para funções sem parâmetros, usamos parênteses vazios () ou a convenção de underline _ antes da flecha =>."
      },
      b: {
        type: "blanks",
        question: "Complete a declaração da arrow function a seguir para retornar a soma de dois números:",
        code: `const somar = [INPUT_0] a, b [INPUT_1] => {
  return a + b;
};`,
        answers: ["(", ")"],
        explanation: "Os parâmetros a e b devem ser envolvidos por parênteses em Arrow Functions com mais de um argumento."
      },
      c: {
        type: "code",
        instructions: "Declare uma arrow function chamada `dobro` que recebe um número `n` como parâmetro e retorna o valor multiplicado por 2.",
        hint: "Use const dobro = (n) => { return n * 2; }",
        initialCode: `// Declare a arrow function dobro aqui:
`,
        validation: `
          try {
            if (typeof dobro !== 'function') throw new Error("A função 'dobro' não foi declarada.");
            if (dobro(5) !== 10) throw new Error("dobro(5) deveria ser 10, mas retornou " + dobro(5));
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 3,
    level: 1,
    title: "Arrow Functions (Retorno Implícito)",
    subtitle: "Simplificando ainda mais a escrita de blocos de código",
    theory: `
      <p>Se a sua Arrow Function executa apenas uma única instrução de retorno, você pode omitir as chaves <code>{}</code> e a palavra-chave <code>return</code>. O resultado da expressão é retornado de forma implícita.</p>
      <pre><code>// Com chaves:
const triplo = (x) => { return x * 3; }

// Retorno implícito:
const triplo = (x) => x * 3;</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual das seguintes Arrow Functions está escrita incorretamente para retorno implícito?",
        options: [
          "const somar = (a, b) => a + b;",
          "const somar = (a, b) => { a + b };",
          "const somar = (a, b) => { return a + b; };",
          "Todas estão corretas."
        ],
        correctAnswer: 1,
        explanation: "Se você abrir chaves {}, o retorno implícito é desativado. Você DEVE usar a palavra 'return' se houver chaves, caso contrário a função retornará undefined."
      },
      b: {
        type: "blanks",
        question: "Converta a função abaixo para a sintaxe de retorno implícito eliminando as chaves e o return nas lacunas vazias:",
        code: `// Com chaves: const quadrado = (x) => { return x * x; };
// Retorno implícito:
const quadrado = (x) [INPUT_0] x [INPUT_1] x;`,
        answers: ["=>", "*"],
        explanation: "Substituímos o bloco de chaves e o return diretamente por '=> x * x'."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `quadrado` usando a sintaxe de retorno implícito (sem chaves e sem a palavra 'return') que recebe um número `n` e retorna `n` multiplicado por si mesmo.",
        hint: "Escreva: const quadrado = n => n * n;",
        initialCode: `// Escreva a arrow function quadrado aqui:
`,
        validation: `
          try {
            if (typeof quadrado !== 'function') throw new Error("A função 'quadrado' não foi declarada.");
            if (quadrado.toString().includes('return') || quadrado.toString().includes('{')) {
              throw new Error("Você deve utilizar a sintaxe de retorno implícito (sem chaves {} e sem return).");
            }
            if (quadrado(4) !== 16) throw new Error("quadrado(4) deveria retornar 16, mas retornou " + quadrado(4));
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 4,
    level: 1,
    title: "Template Literals",
    subtitle: "Strings dinâmicas sem concatenação manual",
    theory: `
      <p>Template Literals utilizam crases (<code>\`</code>) no lugar de aspas comuns. Elas permitem quebrar linhas diretamente e injetar expressões de JavaScript no meio do texto usando <code>\${expressao}</code>.</p>
      <pre><code>const nome = "Julia";
console.log(\`Olá, \${nome}!\`);</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual caractere é utilizado para delimitar uma Template Literal?",
        options: [
          "Aspas simples ( ' )",
          "Aspas duplas ( \" )",
          "Crases ( ` )",
          "Parênteses ( ( )"
        ],
        correctAnswer: 2,
        explanation: "As crases (backticks) ativam as capacidades dinâmicas de interpolação em JavaScript."
      },
      b: {
        type: "blanks",
        question: "Preencha as lacunas para criar a mensagem formatada dinamicamente:",
        code: `const canal = "HTTP";
const status = \`Porta aberta no canal [INPUT_0][INPUT_1]canal[INPUT_2]\`;`,
        answers: ["$", "{", "}"],
        explanation: "A sintaxe de interpolação em template strings é sempre ${expressao}."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function com retorno implícito chamada `apresentar` que recebe o parâmetro `nome` e retorna a string: `'Olá, meu nome é Nome!'` utilizando template literals.",
        hint: "const apresentar = (nome) => `Olá, meu nome é ${nome}!`;",
        initialCode: `// Escreva a arrow function apresentar aqui:
`,
        validation: `
          try {
            if (typeof apresentar !== 'function') throw new Error("A função 'apresentar' não foi declarada.");
            const res = apresentar("Lucas");
            if (res !== "Olá, meu nome é Lucas!") throw new Error("Resultado incorreto: " + res);
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 5,
    level: 1,
    title: "Métodos de Array: forEach()",
    subtitle: "Iterando sobre elementos de uma lista",
    theory: `
      <p>O método <code>.forEach()</code> executa uma função de callback fornecida uma vez para cada elemento do array. É usado para loops limpos sem controle manual de índices.</p>
      <pre><code>const itens = ['a', 'b'];
itens.forEach(item => console.log(item));</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "O que o método forEach() retorna após a sua execução?",
        options: [
          "Um novo array transformado.",
          "Um booleano indicando se a lista está vazia.",
          "Sempre undefined.",
          "O tamanho final do array original."
        ],
        correctAnswer: 2,
        explanation: "O forEach apenas executa uma função de efeito colateral para cada item, não retornando nenhum valor (undefined)."
      },
      b: {
        type: "blanks",
        question: "Complete as lacunas para somar os preços usando o forEach:",
        code: `const precos = [10, 20, 30];
let total = 0;
precos.[INPUT_0](preco => {
  total [INPUT_1]= preco;
});`,
        answers: ["forEach", "+"],
        explanation: "Chamamos o método forEach e usamos o operador '+=' para somar o valor atual ao total."
      },
      c: {
        type: "code",
        instructions: "Escreva uma função chamada `somarValores` que recebe um array de números e, usando o método `.forEach()`, calcula e retorna a soma de todos os números desse array.",
        hint: "Use let total = 0; numeros.forEach(n => total += n); return total;",
        initialCode: `function somarValores(numeros) {
  // Escreva seu código aqui:
  
}
`,
        validation: `
          try {
            if (typeof somarValores !== 'function') throw new Error("Função 'somarValores' não declarada.");
            const res = somarValores([5, 10, 15]);
            if (res !== 30) throw new Error("A soma deveria ser 30, mas retornou " + res);
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 6,
    level: 1,
    title: "Métodos de Array: map()",
    subtitle: "Transformando dados de listas",
    theory: `
      <p>O método <code>.map()</code> cria um <strong>novo array</strong> preenchido com os resultados da chamada de uma função de transformação fornecida em cada elemento do array original.</p>
      <pre><code>const numeros = [1, 2];
const emDobro = numeros.map(x => x * 2); // [2, 4]</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "O método .map() altera o array original sobre o qual foi chamado?",
        options: [
          "Sim, modifica o array original no local.",
          "Não, ele sempre retorna um novo array sem modificar o original.",
          "Apenas se o array for de objetos complexos.",
          "Sim, mas apenas em conexões assíncronas do Node."
        ],
        correctAnswer: 1,
        explanation: "O .map() respeita a imutabilidade, retornando uma cópia contendo os elementos modificados."
      },
      b: {
        type: "blanks",
        question: "Preencha as lacunas para gerar uma lista de preços em centavos (multiplicados por 100):",
        code: `const reais = [1.5, 2.0];
const centavos = reais.[INPUT_0](r => r [INPUT_1] 100);`,
        answers: ["map", "*"],
        explanation: "Usamos .map() para transformar cada item multiplicando por 100."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `triplicarValores` que recebe um array de números e retorna um novo array contendo cada um dos números originais multiplicados por 3, usando o método `.map()`.",
        hint: "const triplicarValores = (lista) => lista.map(n => n * 3);",
        initialCode: `// Escreva a arrow function triplicarValores aqui:
`,
        validation: `
          try {
            if (typeof triplicarValores !== 'function') throw new Error("A função 'triplicarValores' não foi declarada.");
            const res = triplicarValores([1, 2, 3]);
            if (!Array.isArray(res)) throw new Error("Deveria retornar um array.");
            if (res[0] !== 3 || res[1] !== 6 || res[2] !== 9) throw new Error("Resultado incorreto: " + JSON.stringify(res));
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 7,
    level: 1,
    title: "Métodos de Array: filter()",
    subtitle: "Filtrando itens por critérios específicos",
    theory: `
      <p>O método <code>.filter()</code> cria um novo array com todos os elementos que passaram no teste implementado pela função fornecida (retornaram um valor verdadeiro/true).</p>
      <pre><code>const notas = [5, 8, 9];
const aprovados = notas.filter(n => n >= 7); // [8, 9]</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual o tipo de retorno esperado na função callback passada para o método .filter()?",
        options: [
          "Um novo elemento modificado.",
          "Um valor booleano (true para manter o item, false para descartar).",
          "Um número correspondente ao índice do array.",
          "Nenhum, o callback apenas armazena em disco."
        ],
        correctAnswer: 1,
        explanation: "O filtro decide se mantém o item na lista final baseando-se em um teste que retorna verdadeiro ou falso."
      },
      b: {
        type: "blanks",
        question: "Complete as lacunas para filtrar apenas os números maiores que zero:",
        code: `const numeros = [-10, 5, 20];
const positivos = numeros.[INPUT_0](n => n [INPUT_1] 0);`,
        answers: ["filter", ">"],
        explanation: "Chamamos o método filter e testamos se o valor é maior que zero (n > 0)."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `obterPares` que recebe um array de números e, usando o método `.filter()`, retorna um novo array contendo apenas os números pares (dica: use o operador de resto `% 2 === 0`).",
        hint: "const obterPares = (numeros) => numeros.filter(n => n % 2 === 0);",
        initialCode: `// Escreva a arrow function obterPares aqui:
`,
        validation: `
          try {
            if (typeof obterPares !== 'function') throw new Error("A função 'obterPares' não foi declarada.");
            const res = obterPares([1, 2, 3, 4, 5, 6]);
            if (res.length !== 3 || res[0] !== 2 || res[2] !== 6) throw new Error("Resultado incorreto: " + JSON.stringify(res));
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 8,
    level: 1,
    title: "Objetos em JavaScript",
    subtitle: "Estruturação e acesso a dados chave/valor",
    theory: `
      <p>Objetos são coleções de propriedades contendo chaves e valores. Eles nos permitem agrupar informações relacionadas em uma única entidade de dados.</p>
      <pre><code>const usuario = {
  nome: "Amanda",
  idade: 17
};

// Acesso com notação de ponto:
console.log(usuario.nome); // Amanda</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual a sintaxe correta para ler a propriedade 'porta' de um objeto chamado 'config'?",
        options: [
          "config.porta",
          "config['porta']",
          "config(porta)",
          "As opções A e B estão corretas."
        ],
        correctAnswer: 3,
        explanation: "Tanto a notação de ponto (config.porta) quanto a notação de colchetes (config['porta']) são sintaxes válidas para acessar dados de propriedades."
      },
      b: {
        type: "blanks",
        question: "Preencha as lacunas para acessar o modelo da configuração da placa de rede:",
        code: `const hardware = { rede: { modelo: 'Gigabit' } };
const mod = hardware.[INPUT_0].[INPUT_1];`,
        answers: ["rede", "modelo"],
        explanation: "Acessamos de forma encadeada: hardware.rede.modelo."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `obterNomeCompleto` que recebe um objeto contendo as propriedades `nome` e `sobrenome`. A função deve retornar o nome completo concatenado e separado por um espaço simples usando Template Literals.",
        hint: "const obterNomeCompleto = (pessoa) => `${pessoa.nome} ${pessoa.sobrenome}`;",
        initialCode: `// Escreva a arrow function obterNomeCompleto aqui:
`,
        validation: `
          try {
            if (typeof obterNomeCompleto !== 'function') throw new Error("A função 'obterNomeCompleto' não foi declarada.");
            const res = obterNomeCompleto({ nome: "Renata", sobrenome: "Melo" });
            if (res !== "Renata Melo") throw new Error("Esperava 'Renata Melo', mas recebeu: '" + res + "'");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 9,
    level: 1,
    title: "Desestruturação (Destructuring)",
    subtitle: "Extraindo campos de objetos de forma rápida",
    theory: `
      <p>A desestruturação permite extrair valores de propriedades de objetos diretamente para variáveis locais de mesmo nome, reduzindo a repetição de código.</p>
      <pre><code>const configuracao = { host: '127.0.0.1', porta: 80 };

// Tradicional: const host = configuracao.host;
// Desestruturado:
const { host, porta } = configuracao;</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual o caractere utilizado do lado esquerdo da igualdade na desestruturação de propriedades de um objeto?",
        options: [
          "Colchetes ( [ ] )",
          "Chaves ( { } )",
          "Parênteses ( ( ) )",
          "Crases ( \` \` )"
        ],
        correctAnswer: 1,
        explanation: "Usamos chaves { } para corresponder com a estrutura de chaves do objeto desestruturado."
      },
      b: {
        type: "blanks",
        question: "Preencha as lacunas para desestruturar 'titulo' e 'ano' do objeto livro:",
        code: `const livro = { titulo: 'Node.js', ano: 2026 };
[INPUT_0] [INPUT_1] titulo, ano [INPUT_2] = livro;`,
        answers: ["const", "{", "}"],
        explanation: "Declaramos 'const { titulo, ano } = livro;' para fazer a desestruturação do objeto."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `apresentarProduto` que recebe um objeto contendo `{ nome, preco }`. Usando a sintaxe de desestruturação nos parâmetros da própria função (ou dentro dela), retorne a string: `'Produto: Nome, Preco: Preco'`. (Use template literals).",
        hint: "const apresentarProduto = ({ nome, preco }) => `Produto: ${nome}, Preco: ${preco}`;",
        initialCode: `// Escreva a arrow function apresentarProduto aqui:
`,
        validation: `
          try {
            if (typeof apresentarProduto !== 'function') throw new Error("A função 'apresentarProduto' não foi declarada.");
            const res = apresentarProduto({ nome: "Cadeira", preco: 250 });
            if (res !== "Produto: Cadeira, Preco: 250") throw new Error("Recebido incorretamente: " + res);
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 10,
    level: 1,
    title: "Spread e Rest Operator",
    subtitle: "Copiando e aglutinando dados com o operador ...",
    theory: `
      <p>O operador de três pontos <code>...</code> serve tanto para espalhar (copiar) as propriedades de um objeto/array (Spread) quanto para capturar múltiplos argumentos em listas (Rest).</p>
      <pre><code>const base = { a: 1 };
const copia = { ...base, b: 2 }; // { a: 1, b: 2 }</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Para que usamos o Spread Operator (...) em objetos literais em JavaScript?",
        options: [
          "Para deletar propriedades do objeto.",
          "Para criar cópias rasas das propriedades de um objeto existente para um novo objeto.",
          "Para criptografar as chaves do objeto no servidor.",
          "Para bloquear a adição de novas chaves."
        ],
        correctAnswer: 1,
        explanation: "O operador espalha os campos do objeto original dentro do novo objeto, facilitando clones e adições de campos."
      },
      b: {
        type: "blanks",
        question: "Preencha as lacunas para clonar o objeto de usuario adicionando o campo 'ativo':",
        code: `const usuario = { nome: 'Carla' };
const usuarioAtivo = { [INPUT_0][INPUT_1][INPUT_2]usuario, ativo: true };`,
        answers: [".", ".", "."],
        explanation: "Os três pontos (...) espalham os campos do objeto 'usuario'."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `clonarEModificar` que recebe dois parâmetros: um objeto `original` e uma string `novaProp`. A função deve retornar uma cópia do objeto `original` (usando spread) contendo a nova propriedade `status` definida com o valor da string `novaProp` passada.",
        hint: "const clonarEModificar = (original, novaProp) => ({ ...original, status: novaProp });",
        initialCode: `// Escreva sua arrow function clonarEModificar aqui:
`,
        validation: `
          try {
            if (typeof clonarEModificar !== 'function') throw new Error("A função 'clonarEModificar' não foi declarada.");
            const original = { id: 1, nome: "Servico" };
            const clone = clonarEModificar(original, "ativo");
            if (clone.status !== 'ativo') throw new Error("A propriedade status deveria ser 'ativo', recebeu: " + clone.status);
            if (clone.nome !== 'Servico') throw new Error("O objeto copiado deveria reter os campos originais.");
            if (clone === original) throw new Error("A função deve retornar um novo objeto (clone), não o objeto original.");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  // ================= NÍVEL 2: O LADO DE LÁ - APIS E ASSINCRONISMO =================
  {
    id: 11,
    level: 2,
    title: "A Matriz de Dados (JSON)",
    subtitle: "Entendendo e manipulando o formato de troca de dados na web",
    theory: `
      <p>JSON (JavaScript Object Notation) é o formato padrão utilizado por computadores para enviar e receber dados na Web. Ele é escrito de forma idêntica a um objeto ou array do JavaScript, porém estruturado como uma grande string de texto.</p>
      <p>Para interagir com dados JSON no JavaScript, usamos o objeto global <code>JSON</code> com dois métodos principais:</p>
      <ul>
        <li><code>JSON.parse(textoJSON)</code>: Pega uma string JSON recebida do servidor e a converte de volta para um objeto ou array JavaScript que podemos ler.</li>
        <li><code>JSON.stringify(objetoJS)</code>: Converte um objeto ou array JavaScript em uma string de texto formatada para ser enviada na rede.</li>
      </ul>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual método nativo do JavaScript é utilizado para converter uma string formatada em JSON de volta para um objeto ou array do JS?",
        options: [
          "JSON.stringify()",
          "JSON.parse()",
          "JSON.toObject()",
          "JSON.convert()"
        ],
        correctAnswer: 1,
        explanation: "O método JSON.parse() lê a string JSON e reconstrói a estrutura de objetos e arrays do JavaScript."
      },
      b: {
        type: "blanks",
        question: "Complete as lacunas para converter a string JSON recebida em objeto e, em seguida, converter outro objeto em string JSON:",
        code: `const objeto = JSON.[INPUT_0]('{"nome":"Arthur"}');\nconst textoJSON = JSON.[INPUT_1](objeto);`,
        answers: ["parse", "stringify"],
        explanation: "JSON.parse decodifica a string em objeto e JSON.stringify codifica o objeto de volta em string."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `processarJSON` que recebe uma string formatada em JSON. A função deve converter a string em um objeto JavaScript, adicionar a propriedade `processado` com o valor booleano `true` e retornar o objeto modificado novamente como uma string JSON.",
        hint: "const processarJSON = (jsonStr) => { const obj = JSON.parse(jsonStr); obj.processado = true; return JSON.stringify(obj); };",
        initialCode: `// Escreva sua arrow function processarJSON aqui:
`,
        validation: `
          try {
            if (typeof processarJSON !== 'function') throw new Error("A função 'processarJSON' não foi declarada.");
            const res = processarJSON('{"nome":"Loot"}');
            const parsed = JSON.parse(res);
            if (parsed.nome !== 'Loot') throw new Error("Propriedades originais foram perdidas.");
            if (parsed.processado !== true) throw new Error("Propriedade 'processado' deveria ser true.");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 12,
    level: 2,
    title: "Cliente x Servidor",
    subtitle: "Como funciona a comunicação e status codes na Web",
    theory: `
      <p>A Web funciona com base em dois participantes fundamentais:</p>
      <ul>
        <li><strong>Cliente</strong>: Aquele que faz a pergunta (ex: seu navegador buscando dados). O cliente envia uma <strong>Requisição</strong> (Request).</li>
        <li><strong>Servidor</strong>: Aquele que responde à pergunta (ex: a API da Web). O servidor retorna uma <strong>Resposta</strong> (Response).</li>
      </ul>
      <p>Toda resposta do servidor vem acompanhada de um número chamado <strong>Status Code HTTP</strong>:</p>
      <ul>
        <li><code>200 a 299</code>: Sucesso (Tudo deu certo).</li>
        <li><code>400 a 499</code>: Erro do Cliente (Você pediu algo errado, ex: 404 Not Found).</li>
        <li><code>500 a 599</code>: Erro do Servidor (O servidor quebrou ou está com problemas).</li>
      </ul>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "No modelo de comunicação web, o que representa um 'Endpoint'?",
        options: [
          "O cabo de rede principal que conecta os computadores.",
          "O botão de fechar a janela do navegador.",
          "Um endereço URL específico exposto por uma API para o envio ou leitura de dados.",
          "O banco de dados físico interno do computador."
        ],
        correctAnswer: 2,
        explanation: "Endpoints são as URLs específicas que a API expõe para que possamos enviar requisições e obter respostas."
      },
      b: {
        type: "blanks",
        question: "Preencha para ilustrar quem envia e quem processa e responde na Web:",
        code: `O [INPUT_0] envia a requisição e o [INPUT_1] processa e retorna a resposta.`,
        answers: ["cliente", "servidor"],
        explanation: "O cliente (client) solicita informações e o servidor (server) as devolve."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `verificarStatus` que recebe um número representando um código de status HTTP. Se o código estiver na faixa de sucesso (200 a 299), retorne 'Sucesso'. Se estiver na faixa de erro do cliente (400 a 499), retorne 'Erro do Cliente'. Se estiver na faixa de erro do servidor (500 a 599), retorne 'Erro do Servidor'. Para qualquer outro valor, retorne 'Outro'.",
        hint: "const verificarStatus = (status) => status >= 200 && status <= 299 ? 'Sucesso' : (status >= 400 && status <= 499 ? 'Erro do Cliente' : (status >= 500 && status <= 599 ? 'Erro do Servidor' : 'Outro'));",
        initialCode: `// Escreva sua arrow function verificarStatus aqui:
`,
        validation: `
          try {
            if (typeof verificarStatus !== 'function') throw new Error("A função 'verificarStatus' não foi declarada.");
            if (verificarStatus(200) !== 'Sucesso') throw new Error("200 deveria retornar 'Sucesso'.");
            if (verificarStatus(404) !== 'Erro do Cliente') throw new Error("404 deveria retornar 'Erro do Cliente'.");
            if (verificarStatus(500) !== 'Erro do Servidor') throw new Error("500 deveria retornar 'Erro do Servidor'.");
            if (verificarStatus(302) !== 'Outro') throw new Error("302 deveria retornar 'Outro'.");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 13,
    level: 2,
    title: "O Servidor de Testes (json-server)",
    subtitle: "Simulando APIs e salvando dados localmente",
    theory: `
      <p>Em projetos reais, os dados ficam salvos em um banco de dados no servidor. No desenvolvimento técnico de estudos, usamos o pacote <code>json-server</code>.</p>
      <p>Essa ferramenta cria automaticamente um servidor web completo e uma API REST simulada a partir de um arquivo JSON simples no computador (ex: <code>db.json</code>). Quando criamos ou deletamos algo na API, o <code>json-server</code> atualiza automaticamente o arquivo <code>db.json</code>.</p>
      <p>Para iniciar o servidor no terminal apontando para o arquivo de banco de dados, usamos:</p>
      <pre><code>npx json-server --watch db.json</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual a finalidade principal de utilizarmos o pacote 'json-server' em ambiente de desenvolvimento?",
        options: [
          "Criar um layout bonito para o site front-end.",
          "Criar rapidamente uma API REST completa de testes a partir de um simples arquivo db.json local.",
          "Configurar a conexão do modem de rede física do laboratório.",
          "Criptografar arquivos de senhas do sistema operacional."
        ],
        correctAnswer: 1,
        explanation: "O json-server cria um backend fake local e persistente para que possamos aprender a consumir APIs sem precisar criar um servidor complexo do zero."
      },
      b: {
        type: "blanks",
        question: "Preencha para rodar o json-server observando as alterações no arquivo 'db.json':",
        code: `npx json-[INPUT_0] --watch db.[INPUT_1]`,
        answers: ["server", "json"],
        explanation: "Rodamos npx json-server passando o arquivo de extensão json."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `obterConfigDB` que recebe uma string contendo o nome de um arquivo (ex: 'db.json'). A função deve retornar um objeto contendo duas chaves: `command` contendo o comando de terminal completo para rodar o json-server observando este arquivo (ex: 'npx json-server --watch db.json') e `port` contendo o número padrão 3000 do servidor.",
        hint: "const obterConfigDB = (file) => ({ command: 'npx json-server --watch ' + file, port: 3000 });",
        initialCode: `// Escreva sua arrow function obterConfigDB aqui:
`,
        validation: `
          try {
            if (typeof obterConfigDB !== 'function') throw new Error("A função 'obterConfigDB' não foi declarada.");
            const res = obterConfigDB("db.json");
            if (res.command !== "npx json-server --watch db.json") throw new Error("Comando incorreto.");
            if (res.port !== 3000) throw new Error("Porta padrão incorreta.");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 14,
    level: 2,
    title: "Viagem no Tempo (Assincronismo)",
    subtitle: "Promises e sintaxe async/await na Web",
    theory: `
      <p>As requisições de rede levam tempo para ir e voltar do servidor. Por isso, no JavaScript, essas operações são <strong>assíncronas</strong> e retornam um objeto chamado <code>Promise</code> (promessa de dados futuros).</p>
      <p>Para não congelar o navegador esperando essa resposta, usamos a palavra-chave <code>async</code> na função e <code>await</code> antes de cada Promise para aguardar sua resolução:</p>
      <pre><code>async function carregar() {
  const dados = await fetch('http://api.com');
  console.log(dados);
}</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Por que chamadas de comunicação de rede na web devem ser executadas de forma assíncrona?",
        options: [
          "Para que o código ocupe menos linhas no arquivo.",
          "Para evitar que a interface de usuário do navegador congele enquanto aguarda a resposta do servidor.",
          "Porque o JavaScript não suporta funções tradicionais.",
          "Para aumentar a segurança de criptografia do banco."
        ],
        correctAnswer: 1,
        explanation: "O assincronismo permite que o navegador continue rodando animações e respondendo cliques do usuário enquanto busca dados in segundo plano."
      },
      b: {
        type: "blanks",
        question: "Preencha para declarar a função assíncrona e aguardar o resultado da busca:",
        code: `[INPUT_0] function carregar() {\n  const res = [INPUT_1] fetch(url);\n}`,
        answers: ["async", "await"],
        explanation: "Declaramos async antes de function e usamos await antes da chamada assíncrona."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `esperarValor` que recebe uma Promise como parâmetro. A função deve esperar a Promise ser resolvida (usando await) e retornar o valor resolvido multiplicado por 2.",
        hint: "const esperarValor = async (promessa) => (await promessa) * 2;",
        initialCode: `// Escreva sua arrow function assíncrona esperarValor aqui:
`,
        validation: `
          try {
            if (typeof esperarValor !== 'function') throw new Error("A função 'esperarValor' não foi declarada.");
            const p = Promise.resolve(10);
            const resPromise = esperarValor(p);
            if (!(resPromise instanceof Promise)) throw new Error("A função deve retornar uma Promise (ser async).");
            return resPromise.then(val => {
              if (val !== 20) throw new Error("Esperava-se o valor 20, recebeu: " + val);
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 15,
    level: 2,
    title: "Leitura com GET (Fetch API)",
    subtitle: "Fazendo requisições GET para obter dados do servidor",
    theory: `
      <p>A forma nativa do navegador para fazer requisições para APIs é usando a <strong>Fetch API</strong> por meio da função <code>fetch(url)</code>. Por padrão, ela realiza uma requisição de leitura do tipo <strong>GET</strong>.</p>
      <p>Como a resposta do <code>fetch()</code> vem empacotada, precisamos convertê-la para um objeto JavaScript legível usando o método <code>resposta.json()</code> (que também é assíncrono):</p>
      <pre><code>const resposta = await fetch('http://localhost:3000/itens');
const dados = await resposta.json();</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual é o verbo HTTP padrão utilizado pela função global fetch() quando nenhum método é especificado?",
        options: [
          "POST",
          "DELETE",
          "GET",
          "PATCH"
        ],
        correctAnswer: 2,
        explanation: "O fetch() assume por padrão que você deseja obter dados de leitura, enviando uma requisição do tipo GET."
      },
      b: {
        type: "blanks",
        question: "Preencha para buscar e ler a lista de itens da API local no formato JSON:",
        code: `const resposta = await [INPUT_0]('http://localhost:3000/itens');\nconst dados = await resposta.[INPUT_1]();`,
        answers: ["fetch", "json"],
        explanation: "Chamamos o fetch e em seguida decodificamos a resposta com o método .json()."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `buscarLoot` que recebe uma URL. A função deve chamar fetch() nessa URL, extrair os dados de resposta convertendo-os para JSON e retornar os dados obtidos.",
        hint: "const buscarLoot = async (url) => { const res = await fetch(url); return await res.json(); };",
        initialCode: `// Escreva sua arrow function assíncrona buscarLoot aqui:
`,
        validation: `
          try {
            if (typeof buscarLoot !== 'function') throw new Error("A função 'buscarLoot' não foi declarada.");
            const p = buscarLoot("http://localhost:3000/itens");
            if (!(p instanceof Promise)) throw new Error("Deve retornar uma Promise.");
            return p.then(dados => {
              if (!Array.isArray(dados) || dados.length === 0) throw new Error("Deveria retornar a lista de itens.");
              if (dados[0].nome !== "Espada Laser") throw new Error("Conteúdo retornado inválido.");
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 16,
    level: 2,
    title: "Renderizando o Loot",
    subtitle: "Desenhando dados da API na interface gráfica do usuário",
    theory: `
      <p>Após obtermos o JSON da API com <code>fetch</code>, precisamos atualizar o HTML da nossa página (DOM) para que o usuário veja os dados na tela.</p>
      <p>Podemos criar elementos HTML dinamicamente e injetar textos dentro deles usando:</p>
      <ul>
        <li><code>document.createElement('div')</code>: Cria uma tag <code>&lt;div&gt;</code> vazia na memória do navegador.</li>
        <li><code>elemento.textContent = 'Texto'</code>: Insere um texto seguro dentro do elemento criado.</li>
        <li><code>elemento.className = 'classe-css'</code>: Adiciona classes CSS para estilizar o card cyberpunk.</li>
      </ul>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual propriedade do DOM usamos para alterar apenas o conteúdo textual interno de um elemento HTML recém-criado sem interpretar tags HTML?",
        options: [
          "innerHTML",
          "className",
          "textContent",
          "style"
        ],
        correctAnswer: 2,
        explanation: "textContent altera o texto simples do elemento, sendo mais seguro do que innerHTML pois previne injeções maliciosas."
      },
      b: {
        type: "blanks",
        question: "Preencha para criar um elemento de parágrafo e inserir o texto da recompensa:",
        code: `const p = document.[INPUT_0]('p');\np.[INPUT_1] = 'Recompensa de ouro';`,
        answers: ["createElement", "textContent"],
        explanation: "Criamos o elemento no DOM e em seguida definimos seu texto interno."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `criarCardLoot` que recebe um objeto contendo { nome, raridade }. A função deve criar um elemento DOM do tipo div, definir sua classe CSS como 'loot-card' (usando className) e definir seu conteúdo de texto (textContent) no formato: 'Nome (Raridade)' (ex: 'Espada Laser (Lendário)'). Retorne o elemento criado.",
        hint: "const criarCardLoot = ({ nome, raridade }) => { const div = document.createElement('div'); div.className = 'loot-card'; div.textContent = `${nome} (${raridade})`; return div; };",
        initialCode: `// Escreva sua arrow function criarCardLoot aqui:
`,
        validation: `
          try {
            if (typeof criarCardLoot !== 'function') throw new Error("A função 'criarCardLoot' não foi declarada.");
            
            const mockDocument = {
              createElement: (tag) => {
                return {
                  tagName: tag.toUpperCase(),
                  className: '',
                  textContent: ''
                };
              }
            };
            
            const prevDoc = typeof document !== 'undefined' ? document : null;
            if (!prevDoc) {
              globalThis.document = mockDocument;
            }
            
            try {
              const el = criarCardLoot({ nome: "Poção", raridade: "Comum" });
              if (!el || el.tagName !== 'DIV') throw new Error("Deveria criar um elemento DIV.");
              if (el.className !== 'loot-card') throw new Error("Classe CSS incorreta.");
              if (el.textContent !== 'Poção (Comum)') throw new Error("Texto interno incorreto.");
            } finally {
              if (!prevDoc) delete globalThis.document;
            }
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  
  // ================= NÍVEL 3: HACKEANDO A API - DOMINANDO O CRUD =================
  {
    id: 17,
    level: 3,
    title: "Inserindo com POST",
    subtitle: "Criando novos registros no json-server",
    theory: `
      <p>Para adicionar novos itens ou cadastrar usuários no servidor, enviamos uma requisição com o verbo <strong>POST</strong>.</p>
      <p>Ao contrário do GET, no POST precisamos passar opções adicionais para o <code>fetch</code> indicando os cabeçalhos (headers) da requisição e enviando a string JSON no corpo (body):</p>
      <pre><code>fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json' // Indica que o corpo está em JSON
  },
  body: JSON.stringify(novoItem) // O objeto JS convertido em string
});</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Quais opções mínimas precisamos definir na chamada fetch() para criar novos registros enviando dados estruturados ao json-server?",
        options: [
          "Apenas a URL do endpoint.",
          "Apenas definir o método como POST.",
          "Definir o método como 'POST', configurar o cabeçalho 'Content-Type' como 'application/json' e converter o corpo com 'JSON.stringify()'.",
          "Definir o método como 'GET' e anexar dados no cabeçalho."
        ],
        correctAnswer: 2,
        explanation: "Configurar método POST, cabeçalho application/json e passar o body serializado avisa o servidor que novos dados em JSON estão sendo enviados."
      },
      b: {
        type: "blanks",
        question: "Preencha para enviar os dados de um item usando POST no fetch:",
        code: `fetch(url, {\n  [INPUT_0]: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.[INPUT_1](item)\n});`,
        answers: ["method", "stringify"],
        explanation: "Definimos o método POST e usamos JSON.stringify no corpo da chamada."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `adicionarItem` que recebe uma `url` e um objeto `item` (ex: { nome: 'Cajado' }). A função deve enviar uma requisição POST com os cabeçalhos apropriados de JSON e o objeto serializado no corpo. Ao final, retorne os dados JSON devolvidos pela resposta do servidor.",
        hint: "const adicionarItem = async (url, item) => { const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) }); return await res.json(); };",
        initialCode: `// Escreva sua arrow function assíncrona adicionarItem aqui:
`,
        validation: `
          try {
            if (typeof adicionarItem !== 'function') throw new Error("A função 'adicionarItem' não foi declarada.");
            const p = adicionarItem("http://localhost:3000/itens", { nome: "Cajado", raridade: "Lendário" });
            if (!(p instanceof Promise)) throw new Error("A função deve retornar uma Promise.");
            return p.then(novoItem => {
              if (novoItem.nome !== "Cajado" || !novoItem.id) throw new Error("Erro na criação do item no mock.");
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 18,
    level: 3,
    title: "Tratamento de Anomalias",
    subtitle: "Utilizando try/catch para lidar com erros de rede",
    theory: `
      <p>Requisições de rede podem falhar por muitos motivos (ex: servidor offline, falta de sinal de internet). Se o <code>fetch</code> quebrar e não tratarmos o erro, a aplicação inteira pode parar.</p>
      <p>Envolvemos operações de risco em blocos <code>try/catch</code>. Se o código dentro do <code>try</code> quebrar, o fluxo de execução salta imediatamente para o bloco <code>catch</code>, onde podemos tratar o problema com segurança:</p>
      <pre><code>try {
  const res = await fetch(url);
  const dados = await res.json();
} catch (erro) {
  console.log('Ops! Servidor indisponível.');
}</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Se o servidor estiver offline, como o fetch() sinaliza isso na Promise e qual bloco é ideal para capturar essa anomalia?",
        options: [
          "Retorna status 200 normal.",
          "A Promise é resolvida com valor null e tratada no try.",
          "A Promise é rejeitada (erro de rede) e capturada pelo bloco catch.",
          "A chamada fetch é bloqueada e nada acontece."
        ],
        correctAnswer: 2,
        explanation: "Erros de rede que impedem a conexão de se completar (servidor offline) causam a rejeição da Promise do fetch, ativando o bloco catch."
      },
      b: {
        type: "blanks",
        question: "Preencha para capturar falhas na busca de dados da API:",
        code: `[INPUT_0] {\n  const res = await fetch(url);\n} [INPUT_1] (erro) {\n  console.log(erro);\n}`,
        answers: ["try", "catch"],
        explanation: "Colocamos o código de risco dentro de 'try' e o tratamento de erro dentro de 'catch'."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `buscarSeguro` que recebe uma `url`. A função deve tentar realizar um fetch (GET) e retornar os dados de resposta em JSON. Caso ocorra qualquer erro (como falha de rede/offline), a função deve capturar o erro e retornar a string 'Offline'.",
        hint: "const buscarSeguro = async (url) => { try { const res = await fetch(url); return await res.json(); } catch(e) { return 'Offline'; } };",
        initialCode: `// Escreva sua arrow function assíncrona buscarSeguro aqui:
`,
        validation: `
          try {
            if (typeof buscarSeguro !== 'function') throw new Error("A função 'buscarSeguro' não foi declarada.");
            this.serverOffline = true;
            const p = buscarSeguro("http://localhost:3000/itens");
            if (!(p instanceof Promise)) throw new Error("Deveria retornar uma Promise.");
            return p.then(res => {
              if (res !== 'Offline') throw new Error("Deveria ter retornado 'Offline' em caso de erro.");
              this.serverOffline = false;
              return true;
            }).catch(err => {
              this.serverOffline = false;
              throw err;
            });
          } catch(e) {
            this.serverOffline = false;
            throw e;
          }
        `
      }
    }
  },
  {
    id: 19,
    level: 3,
    title: "Parâmetros de Rota",
    subtitle: "Acessando recursos específicos na URL",
    theory: `
      <p>Em rotas do tipo RESTful, para consultar, atualizar ou deletar um item específico, enviamos o identificador único (ID) do elemento anexado diretamente no final da URL.</p>
      <p>Exemplo para ler apenas o herói com ID <code>5</code>:</p>
      <pre><code>const urlHeroi = 'http://localhost:3000/herois/5';
const res = await fetch(urlHeroi);</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Em uma API RESTful sob json-server, qual convenção de URL usamos para consultar o herói que possui ID 5?",
        options: [
          "http://localhost:3000/herois?id=5",
          "http://localhost:3000/herois/5",
          "http://localhost:3000/herois/get/5",
          "http://localhost:3000/herois#5"
        ],
        correctAnswer: 1,
        explanation: "APIs REST representam recursos individuais adicionando o ID diretamente no caminho após a barra (/id)."
      },
      b: {
        type: "blanks",
        question: "Preencha para buscar o herói de ID específico no servidor:",
        code: `const urlHeroi = 'http://localhost:3000/herois/' + [INPUT_0];\nconst resposta = await fetch([INPUT_1]);`,
        answers: ["id", "urlHeroi"],
        explanation: "Montamos o link concatenando o id do herói e passamos a URL montada na chamada fetch."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function chamada `construirUrlHeroi` que recebe a `urlBase` (ex: 'http://localhost:3000/herois') e um ID `idHeroi` (número). A função deve retornar a URL completa para consultar o herói. Certifique-se de que a URL final possua apenas uma barra / dividindo a base e o ID (remova barras redundantes no final da base se existirem).",
        hint: "const construirUrlHeroi = (base, id) => { const limpa = base.endsWith('/') ? base.slice(0, -1) : base; return `${limpa}/${id}`; };",
        initialCode: `// Escreva sua arrow function construirUrlHeroi aqui:
`,
        validation: `
          try {
            if (typeof construirUrlHeroi !== 'function') throw new Error("A função 'construirUrlHeroi' não foi declarada.");
            if (construirUrlHeroi("http://localhost:3000/herois", 5) !== "http://localhost:3000/herois/5") throw new Error("Caminho padrão incorreto.");
            if (construirUrlHeroi("http://localhost:3000/herois/", 10) !== "http://localhost:3000/herois/10") throw new Error("Falha ao tratar barra redundante.");
            true;
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 20,
    level: 3,
    title: "Evolução com PATCH e PUT",
    subtitle: "Atualizando dados existentes no servidor",
    theory: `
      <p>Para atualizar um recurso que já existe no banco de dados, usamos os verbos HTTP:</p>
      <ul>
        <li><strong>PUT</strong>: Substitui o recurso inteiro. O objeto antigo é apagado e o novo toma seu lugar.</li>
        <li><strong>PATCH</strong>: Modifica parcialmente o recurso. Altera apenas os campos enviados no corpo (body), deixando os outros intactos.</li>
      </ul>
      <pre><code>// Exemplo: alterando apenas o nível com PATCH
fetch('http://localhost:3000/herois/5', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nivel: 16 })
});</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual método HTTP é tipicamente usado para atualizar apenas específicos campos de um recurso existente, mantendo os outros originais?",
        options: [
          "PUT",
          "PATCH",
          "POST",
          "GET"
        ],
        correctAnswer: 1,
        explanation: "PATCH serve para modificações parciais em um registro existente, enquanto PUT é empregado para substituições completas."
      },
      b: {
        type: "blanks",
        question: "Preencha para enviar dados de atualização parcial usando PATCH:",
        code: `fetch(url, {\n  method: '[INPUT_0]',\n  headers: { 'Content-[INPUT_1]': 'application/json' },\n  body: JSON.stringify(dados)\n});`,
        answers: ["PATCH", "Type"],
        explanation: "Avisamos que o método é PATCH e o cabeçalho é o Content-Type."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `atualizarNivelHeroi` que recebe `urlBase`, o `id` do herói e o novo `nivel` (número). Ela deve enviar uma chamada PATCH para a URL do herói específico (urlBase/id) atualizando apenas o campo nivel. Retorne o JSON da resposta.",
        hint: "const atualizarNivelHeroi = async (base, id, nivel) => { const res = await fetch(`${base}/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nivel }) }); return await res.json(); };",
        initialCode: `// Escreva sua arrow function assíncrona atualizarNivelHeroi aqui:
`,
        validation: `
          try {
            if (typeof atualizarNivelHeroi !== 'function') throw new Error("A função 'atualizarNivelHeroi' não foi declarada.");
            const p = atualizarNivelHeroi("http://localhost:3000/herois", 5, 20);
            if (!(p instanceof Promise)) throw new Error("Deve retornar uma Promise.");
            return p.then(heroi => {
              if (heroi.nivel !== 20) throw new Error("Nível não foi atualizado.");
              if (heroi.nome !== "Kaelen") throw new Error("O nome original foi apagado (deveria usar PATCH para atualização parcial).");
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 21,
    level: 3,
    title: "Exclusão com DELETE",
    subtitle: "Removendo registros do json-server",
    theory: `
      <p>Para deletar de vez um recurso no servidor (ex: vender item, apagar conta), enviamos uma requisição com o verbo <strong>DELETE</strong> para a URL com a chave ID.</p>
      <p>O método DELETE geralmente não precisa de corpo (body) nem cabeçalhos JSON, pois basta o ID na URL para identificar o que deve ser removido:</p>
      <pre><code>fetch('http://localhost:3000/itens/1', {
  method: 'DELETE'
});</code></pre>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "Qual método HTTP é usado para remover permanentemente um recurso no servidor RESTful?",
        options: [
          "POST",
          "REMOVE",
          "DELETE",
          "CLEAR"
        ],
        correctAnswer: 2,
        explanation: "O verbo HTTP recomendado pela arquitetura REST para remoção de recursos é o DELETE."
      },
      b: {
        type: "blanks",
        question: "Preencha para deletar o item específico através do fetch:",
        code: `fetch(urlItem, {\n  [INPUT_0]: '[INPUT_1]'\n});`,
        answers: ["method", "DELETE"],
        explanation: "Passamos a propriedade 'method' com o valor 'DELETE'."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `deletarItem` que recebe `urlBase` e o `id` do item a ser excluído. A função deve enviar uma requisição DELETE para a URL específica do item (urlBase/id) e retornar o JSON da resposta.",
        hint: "const deletarItem = async (base, id) => { const res = await fetch(`${base}/${id}`, { method: 'DELETE' }); return await res.json(); };",
        initialCode: `// Escreva sua arrow function assíncrona deletarItem aqui:
`,
        validation: `
          try {
            if (typeof deletarItem !== 'function') throw new Error("A função 'deletarItem' não foi declarada.");
            const inicialLength = this.db.itens.length;
            const p = deletarItem("http://localhost:3000/itens", 1);
            if (!(p instanceof Promise)) throw new Error("Deve retornar uma Promise.");
            return p.then(deletado => {
              if (deletado.id !== 1) throw new Error("O ID deletado incorreto.");
              if (this.db.itens.length !== inicialLength - 1) throw new Error("Item não foi removido do banco mockado.");
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  },
  {
    id: 22,
    level: 3,
    title: "Terminal de Suprimentos",
    subtitle: "Integrando todas as operações do CRUD",
    theory: `
      <p>CRUD representa as quatro operações básicas do armazenamento de dados:</p>
      <ul>
        <li><strong>C</strong>reate (Criar - POST)</li>
        <li><strong>R</strong>ead (Ler - GET)</li>
        <li><strong>U</strong>pdate (Atualizar - PUT/PATCH)</li>
        <li><strong>D</strong>elete (Excluir - DELETE)</li>
      </ul>
      <p>Neste desafio final do curso, vamos combinar os métodos realizando múltiplos passos assíncronos em sequência para gerenciar o estoque completo.</p>
    `,
    challenges: {
      a: {
        type: "choice",
        question: "O termo CRUD na engenharia de software representa qual sequência de operações básicas em um banco de dados?",
        options: [
          "Compile, Run, Update, Debug",
          "Create, Read, Update, Delete",
          "Connection, Request, Upload, Download",
          "Custom, Response, User, Database"
        ],
        correctAnswer: 1,
        explanation: "CRUD resume a base da persistência: Criar (Create), Ler (Read), Atualizar (Update) e Excluir (Delete)."
      },
      b: {
        type: "blanks",
        question: "Preencha para correlacionar o CRUD com os verbos HTTP correspondentes:",
        code: `// CRUD: [INPUT_0] = POST, [INPUT_1] = GET, Update = PUT/PATCH, Delete = DELETE.`,
        answers: ["Create", "Read"],
        explanation: "Create se mapeia no POST e Read no verbo GET."
      },
      c: {
        type: "code",
        instructions: "Escreva uma arrow function assíncrona chamada `gerenciarInventario` que recebe a `urlBase` da API (ex: 'http://localhost:3000/itens'). A função deve realizar duas etapas consecutivas em ordem:\n1. Adicionar um novo item no inventário enviando um POST para a `urlBase` com o objeto { nome: 'Escudo', quantidade: 5 } e aguardar a resposta.\n2. Fazer um GET para a `urlBase` para ler o inventário atualizado.\nRetorne a lista completa de itens atualizada.",
        hint: "const gerenciarInventario = async (url) => { await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: 'Escudo', quantidade: 5 }) }); const res = await fetch(url); return await res.json(); };",
        initialCode: `// Escreva sua arrow function assíncrona gerenciarInventario aqui:
`,
        validation: `
          try {
            if (typeof gerenciarInventario !== 'function') throw new Error("A função 'gerenciarInventario' não foi declarada.");
            const p = gerenciarInventario("http://localhost:3000/itens");
            if (!(p instanceof Promise)) throw new Error("Deve retornar uma Promise.");
            return p.then(itens => {
              if (!Array.isArray(itens)) throw new Error("Deveria retornar a lista.");
              const cadastrado = itens.find(i => i.nome === "Escudo");
              if (!cadastrado || cadastrado.quantidade !== 5) throw new Error("O novo item não foi cadastrado ou retornado.");
              return true;
            });
          } catch(e) {
            throw e;
          }
        `
      }
    }
  }
];
