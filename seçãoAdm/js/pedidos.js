// Filtra os pedidos exibidos de acordo com o status selecionado.
function filtrarPedidos(status) {
    // Seleciona todos os elementos que representam pedidos.
    const pedidos = document.querySelectorAll('.pedido');

    pedidos.forEach(pedido => {
        // Obtém o status do pedido a partir do atributo data-status.
        const statusPedido = pedido.dataset.status;

        if (status === 'todos' || statusPedido === status) {
            // Exibe pedidos que correspondem ao filtro.
            pedido.style.display = 'block';
        } else {
            // Oculta pedidos que não correspondem ao filtro.
            pedido.style.display = 'none';
        }
    });
}

// Alterna a apresentação dos detalhes de um pedido.
function mostrarDetalhes(botao) {
    // O bloco de detalhes fica imediatamente depois do botão no HTML.
    const detalhes = botao.nextElementSibling;

    // Abre ou fecha o bloco de detalhes.
    detalhes.classList.toggle("aberto");

    if (detalhes.classList.contains("aberto")) {
        // Altera o texto enquanto os detalhes estiverem visíveis.
        botao.textContent = "Ocultar detalhes";
    } else {
        // Restaura o texto quando os detalhes forem ocultados.
        botao.textContent = "Detalhes";
    }
}