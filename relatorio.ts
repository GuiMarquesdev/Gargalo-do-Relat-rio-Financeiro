interface Usuario {
  id: string;
  nome: string;
  email: string;
}

interface Transacao {
  idTransacao: string;
  usuarioId: string;
  valor: number;
  status: 'PAGO' | 'PENDENTE' | 'CANCELADO';
}

// ⚠️ CÓDIGO LEGADO (O problema está aqui)
function gerarRelatorioGastos(usuarios: Usuario[], transacoes: Transacao[]) {
  const relatorio = [];

  // Laço externo: Percorre todos os usuários
  for (let i = 0; i < usuarios.length; i++) {
    let totalGasto = 0;

    // Laço interno: Percorre TODAS as transações para CADA usuário
    for (let j = 0; j < transacoes.length; j++) {
      if (
        transacoes[j].usuarioId === usuarios[i].id && 
        transacoes[j].status === 'PAGO'
      ) {
        totalGasto += transacoes[j].valor;
      }
    }

    if (totalGasto > 0) {
      relatorio.push({
        nome: usuarios[i].nome,
        totalGasto: totalGasto
      });
    }
  }

  return relatorio;
}