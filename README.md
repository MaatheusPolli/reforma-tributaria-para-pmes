# Reforma tributária para PMEs

Abra `dist/index.html` para comparar hipóteses manuais de base, alíquotas de IBS e CBS e crédito, identificadas pelo setor e regime. A página também permite registrar datas em uma agenda temporária.

O resultado após o crédito é limitado a zero e não demonstra aproveitamento do excedente. O cálculo é apenas aritmético e não implementa regras oficiais por regime ou setor, tributos devidos, créditos autorizados ou prazos oficiais. Verifique todos os parâmetros com a contabilidade. Integrações, regras legais e calendários atualizados estão pendentes; a agenda desaparece ao recarregar.

Projeto estático sem dependências. Execute `node --test tests/*.test.js` para verificar a aritmética. O planejamento está em `docs/`, ignorado pelo Git.
