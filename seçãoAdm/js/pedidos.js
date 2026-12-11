function mostrarDetalhes(botao) {

    const pedido = botao.closest('.pedido');

    const detalhes = pedido.querySelector('.detalhes-pedido');

    if (detalhes.style.display === 'none') {

        detalhes.style.display = 'block';
        botao.textContent = 'Ocultar detalhes';

    } else {

        detalhes.style.display = 'none';
        botao.textContent = 'Detalhes';

    }

}