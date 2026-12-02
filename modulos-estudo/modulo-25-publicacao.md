# Módulo 25 — CI/CD, publicação e manutenção

## 1. Objetivo

Publicar o projeto de portfólio e preparar sua manutenção, usando testes e ambientes dos módulos 18–24.

## 2. Conceitos fundamentais

Integração contínua executa verificações a cada alteração; entrega ou implantação contínua automatiza etapas posteriores. HTTPS protege dados em trânsito. Backup é uma cópia recuperável, e sua utilidade depende de testar a restauração. Tags e releases identificam versões; versionamento semântico comunica o tipo de mudança.

## 3. Arquitetura e responsabilidades

GitHub Actions valida código; serviços de hospedagem executam aplicação e API; PostgreSQL persiste dados. O provedor de segredos armazena credenciais; logs e monitoramento ajudam a diagnosticar falhas sem expor informações privadas.

## 4. Decisões técnicas e trade-offs

Implantação automática acelera entregas; uma etapa de revisão antes de produção reduz riscos em mudanças relevantes. Migrations devem ser compatíveis com a aplicação em execução; retorno de código não desfaz automaticamente alterações de dados.

## 5. Implementação prática

Configure pipeline de lint, testes e build com banco de teste isolado. Escolha hospedagem e publique com HTTPS e segredos no provedor. Planeje migrations e backup antes de dados reais; teste restauração em ambiente separado. Documente no README do código como executar, testar e acessar a demonstração, com arquitetura, capturas, decisões e limitações. Use dados fictícios na demonstração.

## 6. Desafios

- Simule falha de pipeline e confirme que ela impede avanço conforme sua política.
- Teste restauração em banco isolado sem sobrescrever produção.
- Explique quando aumentar versões major, minor e patch.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Pipeline executa verificações e a aplicação publicada funciona com segurança configurada.
- [ ] Backup e restauração foram exercitados em ambiente isolado.
- [ ] README de portfólio apresenta instruções e limitações reais.

**Aprendizado:**

- [ ] Explico CI/CD, migração segura, HTTPS e recuperação.
- [ ] Comparo Next.js full stack e arquitetura separada incluindo custo operacional.

Commit sugerido: `ci: validar e preparar publicacao`.

## 8. Referências

- [GitHub Actions](https://docs.github.com/en/actions)
- [Lista de produção do Next.js](https://nextjs.org/docs/app/guides/production-checklist)
