function filtrarPedidos(status) {

    const pedidos = document.querySelectorAll('.pedido');

    pedidos.forEach(pedido => {

        const statusPedido = pedido.dataset.status;

        if (status === 'todos' || statusPedido === status) {

            pedido.style.display = 'block';

        } else {

            pedido.style.display = 'none';

        }

    });

}

function mostrarDetalhes(botao) {

    const detalhes = botao.nextElementSibling;

    detalhes.classList.toggle("aberto");

    if (detalhes.classList.contains("aberto")) {
        botao.textContent = "Ocultar detalhes";
    } else {
        botao.textContent = "Detalhes";
    }

}