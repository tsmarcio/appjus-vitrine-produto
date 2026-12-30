# APPJUS — Vitrine do Produto: Caixa, Empréstimos e CRM

> **Vitrine pública de apresentação. O código original é privado e não está neste repositório.**

Sistema web de **organização de caixa, empréstimos e CRM para pessoa física**, vendido online como produto digital. Feito para quem empresta dinheiro de forma recorrente para clientes conhecidos e precisa saber, sem planilha confusa e sem depender da memória: quem deve, quanto deve, quando vence, quanto de juros já entrou, o que está atrasado e quanto ainda está “na rua”.

**Produto no ar:** https://mtsappjus.mtsappjus.workers.dev/ · **Portfólio do autor:** https://tsmarcio.github.io/powerbi-portfolio/

## O problema

Quem empresta de forma recorrente costuma controlar tudo em caderno, conversa de aplicativo, planilha improvisada ou memória. Isso quebra em pontos previsíveis: vencimento esquecido, juros calculados “de cabeça” com uma conta diferente a cada atraso, pagamento parcial sem registro do que falta, nenhuma visão do caixa no mês e no ano, e histórico perdido ao pausar ou fechar um contrato.

## A solução

Clientes, contratos, vencimentos, recebimentos e relatórios num só lugar, com regras fixas e pagamento registrado em um clique. Os indicadores falam a língua do usuário comum — “Juros que já entrou”, “Falta receber neste mês”, “Dinheiro na rua” — com frase explicativa e legenda de cores. Cada usuário enxerga apenas a própria base.

## Funcionalidades

- **Painel principal:** indicadores de caixa em linguagem simples, próximos vencimentos, atrasados e previsão dos próximos 30 dias.
- **Clientes e CRM:** ficha completa e editável por cliente, contato rápido e histórico no mesmo lugar.
- **Contratos:** valor, juros mensal, vencimento e situação — ativo, pausado, fechado e reaberto — em cartões compactos, sem rolagem horizontal no celular.
- **Pagamento em um clique:** baixa do vencimento mais antigo, opção de pagamento atrasado com juros proporcional aos dias e lançamento manual para casos fora do padrão, sem duplicar registro.
- **Caixa e relatórios:** relatório mensal com os mesmos nomes e números do painel, quitação por mês e previsão consistente entre telas.
- **Venda e liberação:** compra online com liberação automática após pagamento aprovado e liberação manual para boleto compensado.
- **Ajuda dentro do produto:** manual e treinamento clicável com dados fictícios nos exemplos.

## Tecnologias

TypeScript · aplicação web moderna com carregamento sob demanda · Cloudflare Workers · Postgres com autenticação e isolamento de dados por usuário · Mercado Pago Checkout Pro · e-mail transacional · captcha e confirmação de e-mail · design responsivo para celular e computador.

## Arquitetura

```text
Usuário
   |
   v
Aplicação web  ---->  Autenticação  ---->  Base isolada por usuário
   |                                            (clientes, contratos,
   v                                             vencimentos, caixa)
Painel, CRM e relatórios
   |
   +---->  Pagamento online  ---->  Liberação de acesso
   |
   +---->  Avisos por e-mail
```

## Telas

![APPJUS — tela de demonstração com dados tratados](imagens/01-appjus-demonstracao.png)

*Painel do APPJUS em demonstração, com valores tratados para esta vitrine.*

| Dashboard | Contratos |
|---|---|
| <img src="imagens/02-dashboard.svg" width="410" alt="Dashboard do APPJUS com indicadores de caixa"> | <img src="imagens/03-contratos.svg" width="410" alt="Lista de contratos do APPJUS"> |

| Novo contrato | Próximos contatos |
|---|---|
| <img src="imagens/04-novo-contrato.svg" width="410" alt="Cadastro de novo contrato no APPJUS"> | <img src="imagens/05-proximos-contatos.svg" width="410" alt="Próximos contatos e vencimentos no APPJUS"> |

| Relatório do mês | Calculadora |
|---|---|
| <img src="imagens/06-relatorio-do-mes.svg" width="410" alt="Relatório do mês do APPJUS"> | <img src="imagens/07-calculadora.svg" width="410" alt="Calculadora do APPJUS"> |

*Telas de demonstração do manual do produto, com clientes e números fictícios de exemplo.*

## Resultados

- Produto completo, do código à venda: regra financeira, CRM, pagamento, liberação, manual, treinamento e divulgação.
- Segurança reforçada após auditoria, com isolamento de dados aplicado no próprio banco.
- Tela de entrada leve e área logada carregando sob demanda, para abrir rápido em qualquer aparelho.
- Limites declarados com honestidade na documentação: o que ainda aguarda confirmação em uso real está dito como pendência, não como resultado.

## O que eu fiz

**Márcio Teles** — Analista de Sistemas Sênior, 17+ anos de TI. Criei o produto, defini as regras de cálculo, construí e evoluí o sistema, cuidei de segurança, pagamento, manual, treinamento e divulgação. Esta vitrine é a apresentação pública do case para recrutadores; o código e a operação seguem privados.

## Documentação

- [Arquitetura](docs/ARQUITETURA.md)
- [Funcionalidades](docs/FUNCIONALIDADES.md)
- [Boas práticas — 9 documentos](docs/boas-praticas/00-README.md)

## Autor

**Márcio Teles** · [Portfólio](https://tsmarcio.github.io/powerbi-portfolio/)
