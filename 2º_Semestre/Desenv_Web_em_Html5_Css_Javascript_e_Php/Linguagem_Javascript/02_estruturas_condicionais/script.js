const botao = document.getElementById("btnVerificar");
const painel = document.getElementById("painelResultado");

const verificarAcesso = () => {
    const idade = document.getElementById("idade").value;
    const categoria = document.getElementById("categoria").value;
    const estaAcompanhado = document.getElementById("acompanhado").checked;
    const estaBloqueado = document.getElementById("bloqueado").checked;

    if (idade <=0 || categoria == "") {
        exibirMensagem("Preencha uma idade válida e selecione o ingresso", "negado")
        return;
    }

    if (estaBloqueado) {
        exibirMensagem("Acesso negado: cadastro com bloqueio administrativo.", "negado")
        return;
    }

    let valorIngresso = 0;
    let statusEntrada = ""

    if (idade >=18 && idade < 60) {
        statusEntrada = "Entrada liberada (maior de idade)."
    } else if (idade >= 60){
        statusEntrada = "Entrada Gratuita (Maior idade recebe gratuidade!"
        exibirMensagem(`${statusEntrada} <br> Valor a pagar: <strong>R$${valorIngresso},00</strong>`, "aprovado")
        return;

    } else if (idade >=14 && estaAcompanhado) {
        statusEntrada = "Entrada liberada (menor acompanhado por responsável)."
    } else {
        exibirMensagem("Acesso negado: menores de 18 anos precisam ter 14+ e estar acompanhados.", "negado")
        return;
    }

    switch (categoria) {
        case "estudante":
            valorIngresso = 40;
            break;
        case "inteira":
            valorIngresso = 80;
            break;
        case "vip":
            valorIngresso = 150;
            break;
        default:
            valorIngresso = 0;
    }

    exibirMensagem(`${statusEntrada} <br> Valor a pagar: <strong>R$${valorIngresso},00</strong>`, "aprovado")

}

const exibirMensagem = (texto, tipo) => {
    painel.className = `resultado ${tipo}`;
    painel.innerHTML = texto; 
}

botao.addEventListener("click", verificarAcesso);