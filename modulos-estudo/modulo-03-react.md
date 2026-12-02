# Módulo 03 — Fundamentos de React

## 1. Objetivo

Aprofundar componentes, props, estado e eventos criando uma lista fictícia de lançamentos. Utilize o projeto do módulo 02.

## 2. Conceitos fundamentais

Componentes são funções que descrevem interface. Props são entradas recebidas; estado é memória local atualizada com setters. Ao atualizar estado, React pode renderizar novamente. Atualize objetos e arrays de modo imutável: `setItens(anterior => [...anterior, novoItem])` cria um novo array.

Estado derivado deve ser calculado a partir da fonte, evitando cópias inconsistentes. `useEffect` sincroniza com sistemas externos e pode retornar uma limpeza; não é necessário para calcular um total. `useRef` guarda uma referência sem provocar renderização. `useMemo` e `useCallback` são otimizações a considerar após medir; não use por padrão. Context permite compartilhar valores em uma árvore, mas não substitui todo estado local. Custom hooks extraem lógica reutilizável.

## 3. Arquitetura e responsabilidades

Uma página cliente reúne formulário, filtros e lista. A lista apresenta itens por props; o componente que precisa compartilhar o filtro mantém seu estado. Dados ainda são fictícios e ficam em memória.

## 4. Decisões técnicas e trade-offs

Um formulário controlado mantém valores no estado React e facilita feedback imediato; um não controlado pode ser lido via `FormData`, reduzindo estado manual. O primeiro é adequado ao exercício interativo; experimente o segundo em formulários simples.

## 5. Implementação prática

Crie um tipo para um lançamento fictício, uma lista e um filtro por tipo. Implemente botão para adicionar exemplo e calcule o total filtrado diretamente. Mantenha IDs estáveis para as chaves de renderização. Teste lista vazia, mudança de filtro e inclusão. Experimente foco em input com `useRef`; se usar efeito, explique o sistema externo sincronizado e sua limpeza.

## 6. Desafios

- Corrija uma atualização que modifica o array original com `push`.
- Explique por que mudar uma prop não deve alterar o objeto recebido diretamente.
- Extraia um custom hook de filtro e avalie se a extração realmente simplifica o código.

## 7. Critérios de conclusão

**Implementação:**

- [ ] A lista e o filtro funcionam com dados fictícios e exibem estado vazio.
- [ ] Adicionar item não modifica o array anterior diretamente.

**Aprendizado:**

- [ ] Distingo props, estado local, global e derivado.
- [ ] Explico ciclo de montagem, atualização e limpeza, e quando hooks são desnecessários.

Commit sugerido: `feat: praticar componentes e estado`.

## 8. Referências

- [Aprenda React](https://react.dev/learn)
- [Você pode não precisar de um Effect](https://react.dev/learn/you-might-not-need-an-effect)
