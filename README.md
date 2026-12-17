# Restaurant Support & Customer Success Intelligence

Protótipo independente para portfólio de suporte SaaS de restaurantes. Dados sintéticos. Sem vínculo com a Nola.

## Executar
Abra `docs/index.html` no navegador ou execute `python -m http.server 8000 --directory docs` e acesse localhost:8000.

## Testes
Node.js 20+: `node --test tests/*.test.cjs`.

## Escopo implementado
Demonstração estática interativa: chamados, resolução com nota obrigatória, rascunho de bug, base de conhecimento, copiloto determinístico com aprovação humana, CSAT e backlog calculados, passagem de plantão.

## Limitações
Não é o MVP completo especificado anteriormente. Não possui PostgreSQL, autenticação, RBAC, persistência, API LLM real, auditoria durável ou integração externa. Não usar em produção. Testes de navegador e segurança ainda não executados. Dados e alterações são locais à sessão.

## Publicação
Crie um repositório público vazio, envie os arquivos e em Settings > Pages selecione Deploy from a branch, main, /docs. A página não necessita de servidor.
