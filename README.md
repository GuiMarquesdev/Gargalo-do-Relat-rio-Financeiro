🚀 Gargalo do Relatório Financeiro
Este repositório demonstra a refatoração de um algoritmo de processamento de dados financeiros, focando em melhorar a legibilidade, manutenção e performance de código legado em TypeScript.

📋 Cenário
O projeto simula a geração de um relatório de gastos totais por usuário. O objetivo é filtrar apenas transações com status PAGO e consolidar o valor total gasto por cada cliente.

🛠️ Evolução do Código
1. Código Legado (Problema)
A versão inicial utilizava laços de repetição aninhados (for dentro de for), o que resulta em uma complexidade de tempo O(n * m).

Problema: À medida que o número de usuários e transações cresce, o tempo de execução aumenta drasticamente.

Manutenção: Lógica manual de acumulação de valores.

2. Versão Refatorada (Solução)
A solução utiliza métodos de alta ordem (Higher-Order Functions) para tornar o código declarativo e eficiente:

.map(): Para iterar sobre a lista de usuários.

.filter(): Para isolar transações válidas (PAGO) e remover usuários sem gastos do relatório final.

.reduce(): Para somar os valores de forma concisa.

💻 Tecnologias
TypeScript: Tipagem estática para maior segurança no desenvolvimento.

Node.js: Ambiente de execução.

🚀 Como Executar
Clone o repositório:

Bash
git clone https://github.com/seu-usuario/nome-do-repositorio.git
Instale as dependências (se houver):

Bash
npm install
Execute os scripts para comparar os resultados.

Este projeto faz parte dos meus estudos para fortalecer conhecimentos em algoritmos, estruturas de dados e Clean Code.
