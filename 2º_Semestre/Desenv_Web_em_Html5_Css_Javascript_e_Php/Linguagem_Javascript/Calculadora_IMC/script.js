const peso = document.getElementById("peso").value;
const resultado = document.getElementById("resultado");
const botao = document.getElementById("btn-calcular");

const calcularIMC = () => {

    if (peso < 18.5) {
        resultado.innerHTML = "Abaixo do peso"
    }

}

botao.addEventListener("click", calcularIMC)