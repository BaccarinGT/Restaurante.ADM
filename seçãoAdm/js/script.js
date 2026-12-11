// Busca o controle usado para ativar ou desativar o tema.
const botaoTema = document.getElementById("tema");

// Executa o código somente quando o controle estiver presente na página.
if (botaoTema) {
    botaoTema.addEventListener("change", function () {
        // Adiciona ou remove a classe de tema escuro no corpo da página.
        document.body.classList.toggle("dark", botaoTema.checked);
    });
}