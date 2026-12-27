# Arquitetura — APPJUS (vitrine)

> **Vitrine pública de apresentação. O código original é privado e não está neste repositório.**

## Visão geral

Produto web vendido online: o usuário cria o acesso, paga, é liberado e passa a controlar a própria base de clientes, contratos, vencimentos e caixa. Nenhum usuário alcança a base de outro.

```text
Usuário -> Aplicação web -> Autenticação -> Base isolada por usuário
                |
                +-> Pagamento online -> Liberação de acesso
                +-> Avisos por e-mail
```

## Camadas

- **Interface:** aplicação web moderna, tela de entrada leve e área logada carregando sob demanda após o login.
- **Dados e autenticação:** banco relacional na nuvem com regras de acesso aplicadas no próprio banco, não só escondidas na tela.
- **Pagamento:** checkout especializado; valor forçado no servidor e liberação automática após aprovação, com boleto aguardando compensação e liberação manual.
- **Proteção:** captcha, confirmação de e-mail, senha forte e segundo fator disponível para a administração.
- **Publicação:** repositório privado com publicação automática; cadastro e caminho logado testados antes de qualquer entrega ser considerada pronta.

## Princípios

- Regras de cálculo fixas e iguais em todas as telas: número que muda conforme a tela destrói a confiança.
- Pagamento em um clique sem duplicar registro.
- Linguagem simples para usuário comum, sem jargão financeiro.
- Limites e pendências declarados na documentação, sem transformar meta em resultado.
