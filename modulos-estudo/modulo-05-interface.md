# Módulo 05 — Interface, componentes e responsividade

## 1. Objetivo

Criar uma interface consistente e acessível para as rotas do módulo 04, usando HTML semântico e Tailwind CSS.

## 2. Conceitos fundamentais

HTML semântico comunica significado ao navegador e a tecnologias assistivas. Flexbox organiza itens em uma dimensão; Grid é útil para relações em linhas e colunas. Responsividade adapta a interface ao espaço disponível. Um design system documenta padrões, como cores, tipografia, espaçamento e componentes.

## 3. Arquitetura e responsabilidades

O layout abriga navegação; componentes reutilizáveis apresentam cartões, tabela e formulários. A página fornece dados fictícios e decide quando mostrar carregamento, erro ou ausência de dados.

## 4. Decisões técnicas e trade-offs

shadcn/ui fornece componentes cujo código pode ser adaptado; HTML e CSS simples podem ser suficientes para elementos menores. Componentes demais dificultam manutenção: extraia quando houver reutilização ou responsabilidade clara.

## 5. Implementação prática

Defina cores e espaçamentos coerentes; monte navegação acessível para celular e desktop. Crie lista ou tabela de lançamentos, botões, labels e mensagens de estado. Garanta foco visível, nomes acessíveis, contraste adequado e operação por teclado. Não dependa apenas de cor para distinguir receitas e despesas.

## 6. Desafios

- Percorra o fluxo apenas pelo teclado e registre obstáculos.
- Compare Grid e Flexbox em um trecho do layout.
- Descreva como o estado vazio pode orientar o primeiro lançamento.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Interface funciona em tamanhos de tela diferentes sem perda de conteúdo.
- [ ] Campos têm labels e ações têm foco visível e nome acessível.

**Aprendizado:**

- [ ] Explico semântica, responsividade e responsabilidades dos componentes.
- [ ] Justifico quando adotar ou evitar uma biblioteca visual.

Commit sugerido: `feat: estruturar interface responsiva`.

## 8. Referências

- [Formulários acessíveis — W3C](https://www.w3.org/WAI/tutorials/forms/)
- [Tailwind CSS](https://tailwindcss.com/docs)
