# Módulo 06 — Componentes e renderização no Next.js

## 1. Objetivo

Compreender onde componentes são executados e como a interface chega ao navegador, com base nas páginas dos módulos 04 e 05.

## 2. Conceitos fundamentais

Server Components executam no servidor. Client Components permitem estado, eventos e APIs do navegador, mas também podem participar da renderização inicial no servidor. Hidratação associa a lógica interativa ao HTML inicial. SSR, CSR, SSG e ISR descrevem estratégias de renderização ou atualização: não são sinônimos de Server ou Client Components.

Streaming permite enviar partes da interface conforme ficam prontas. `Suspense` define uma alternativa enquanto uma parte aguarda; `loading.tsx` e `error.tsx` auxiliam no tratamento de carregamento e erro.

## 3. Arquitetura e responsabilidades

Uma página de servidor pode obter dados e passá-los a componentes clientes com props adequadas à serialização. A fronteira `use client` deve ficar próxima da parte interativa. Segredos permanecem no servidor.

## 4. Decisões técnicas e trade-offs

Renderizar no servidor pode reduzir código entregue ao navegador e aproximar dados; interatividade local exige componentes clientes. Determine a fronteira pela necessidade, sem transformar uma página inteira em cliente por um único botão.

## 5. Implementação prática

Mantenha o resumo da página no servidor e mova o filtro interativo para um componente cliente. Simule dados demorados e teste `Suspense`, carregamento e erro. Compare HTML inicial e comportamento após hidratação; evite valores diferentes entre primeira renderização no servidor e navegador.

## 6. Desafios

- Explique por que um Client Component não implica exclusivamente CSR.
- Identifique um caso que poderia causar erro de hidratação.
- Desenhe o fluxo entre página de servidor e filtro cliente.

## 7. Critérios de conclusão

**Implementação:**

- [ ] A fronteira cliente está limitada à interatividade necessária.
- [ ] Os estados de carregamento e erro foram exercitados.

**Aprendizado:**

- [ ] Distingo local de execução e estratégia de renderização.
- [ ] Explico hidratação, streaming e limites de dados enviados ao cliente.

Commit sugerido: `refactor: separar componentes de servidor e cliente`.

## 8. Referências

- [Server e Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Carregamento de dados](https://nextjs.org/docs/app/getting-started/fetching-data)
