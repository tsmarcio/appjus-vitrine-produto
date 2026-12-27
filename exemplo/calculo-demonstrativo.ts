/**
 * Exemplo demonstrativo com dados fictícios — não é o código original (privado).
 *
 * Mostra, de forma genérica, como um cálculo simples de juros mensais pode
 * ser escrito em TypeScript com tipos. Nenhuma regra interna do produto real
 * está aqui: é só a matemática básica de juros simples, igual à de qualquer
 * calculadora financeira.
 */

/** Um contrato fictício, só para a demonstração. */
interface ContratoExemplo {
  /** Nome fictício do cliente. */
  cliente: string;
  /** Valor emprestado, em reais. */
  valorEmprestado: number;
  /** Taxa de juros ao mês, em porcentagem (ex.: 10 = 10% ao mês). */
  taxaMensalPercentual: number;
  /** Quantos meses o contrato ficou em aberto. */
  mesesEmAberto: number;
}

/** Resultado do cálculo demonstrativo. */
interface ResultadoExemplo {
  cliente: string;
  valorEmprestado: number;
  jurosDoPeriodo: number;
  totalDevido: number;
}

/**
 * Juros simples genérico: juros = valor × taxa mensal × meses.
 * Função pura: recebe os dados e devolve o resultado, sem tocar em banco,
 * tela ou qualquer dado real.
 */
function calcularJurosSimples(contrato: ContratoExemplo): ResultadoExemplo {
  const taxa = contrato.taxaMensalPercentual / 100;
  const jurosDoPeriodo =
    contrato.valorEmprestado * taxa * contrato.mesesEmAberto;

  return {
    cliente: contrato.cliente,
    valorEmprestado: contrato.valorEmprestado,
    jurosDoPeriodo: arredondar(jurosDoPeriodo),
    totalDevido: arredondar(contrato.valorEmprestado + jurosDoPeriodo),
  };
}

/** Arredonda para centavos (2 casas decimais). */
function arredondar(valor: number): number {
  return Math.round(valor * 100) / 100;
}

/** Formata um número como moeda brasileira: 1234.5 -> "R$ 1.234,50". */
function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// ---------------------------------------------------------------------------
// Exemplo de uso, com clientes totalmente fictícios.
// ---------------------------------------------------------------------------

const contratosFicticios: ContratoExemplo[] = [
  {
    cliente: "Cliente Exemplo A",
    valorEmprestado: 1000,
    taxaMensalPercentual: 10,
    mesesEmAberto: 3,
  },
  {
    cliente: "Cliente Exemplo B",
    valorEmprestado: 500,
    taxaMensalPercentual: 5,
    mesesEmAberto: 2,
  },
];

for (const contrato of contratosFicticios) {
  const resultado = calcularJurosSimples(contrato);
  console.log(
    `${resultado.cliente}: emprestou ${formatarMoeda(resultado.valorEmprestado)}, ` +
      `juros do período ${formatarMoeda(resultado.jurosDoPeriodo)}, ` +
      `total devido ${formatarMoeda(resultado.totalDevido)}.`,
  );
}

// Saída esperada:
// Cliente Exemplo A: emprestou R$ 1.000,00, juros do período R$ 300,00, total devido R$ 1.300,00.
// Cliente Exemplo B: emprestou R$ 500,00, juros do período R$ 50,00, total devido R$ 550,00.
