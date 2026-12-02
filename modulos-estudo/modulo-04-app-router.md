# Módulo 04 — App Router, navegação e layouts

## 1. Objetivo

Organizar as primeiras páginas e compreender rotas, layouts e navegação, aplicando React e a estrutura do módulo 02.

## 2. Conceitos fundamentais

No App Router, segmentos são representados por pastas e `page.tsx` torna uma rota acessível. `layout.tsx` compartilha estrutura; layouts podem ser aninhados. Uma pasta `[id]` representa segmento dinâmico. `Link` navega entre rotas da aplicação.

## 3. Arquitetura e responsabilidades

O layout principal define a estrutura comum; cada página define o conteúdo da rota. Em uma rota de detalhes, o ID identifica o recurso procurado; as demais informações serão obtidas no servidor mais adiante.

## 4. Decisões técnicas e trade-offs

Layout compartilhado é útil para navegação e estrutura persistentes; um componente simples pode bastar para um bloco repetido dentro de uma página. Não crie layouts aninhados sem necessidade.

## 5. Implementação prática

Crie páginas para dashboard, lançamentos, categorias e metas com dados fictícios. Adicione navegação com `Link` e uma rota dinâmica para detalhes de lançamento. Implemente `not-found.tsx` para recurso inexistente; teste acesso direto à URL e caminho desconhecido. Confira na documentação a assinatura de parâmetros da versão instalada.

## 6. Desafios

- Explique a diferença entre `page.tsx` e `layout.tsx`.
- Teste uma URL de detalhe com ID inexistente e proponha a resposta adequada.
- Explique por que receber um ID não garante permissão de acesso.

## 7. Critérios de conclusão

**Implementação:**

- [ ] As quatro páginas e a navegação funcionam diretamente pela URL.
- [ ] Um recurso inexistente apresenta retorno compreensível.

**Aprendizado:**

- [ ] Explico segmentos estáticos, dinâmicos e layouts aninhados.
- [ ] Identifico a responsabilidade de buscar e autorizar o recurso.

Commit sugerido: `feat: criar rotas principais`.

## 8. Referências

- [Layouts e páginas no Next.js](https://nextjs.org/docs/app/getting-started/layouts-and-pages)
- [Navegação e links](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
