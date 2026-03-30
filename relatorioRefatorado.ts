function gerarRelatorioGastosRefatorado(usuarios: Usuario[], transacoes: Transacao[]) {
  // O .map percorre a lista de usuários e cria uma nova lista baseada neles
  return usuarios.map(usuario => {
    
    
    const totalGasto = transacoes
      .filter(t => t.usuarioId === usuario.id && t.status === 'PAGO')// O .filter cria uma sub-lista só com as transações que pertencem a este usuário E estão pagas
      .reduce((soma, t) => soma + t.valor, 0);// O .reduce soma os valores dessas transações filtradas

    return {
      nome: usuario.nome,
      totalGasto: totalGasto
    };
  }).filter(item => item.totalGasto > 0); // Só retorna quem gastou algo
}