const botao = document.getElementById("btn-calcular");

const calcularIMC = () => {
    const peso = Number(document.getElementById("peso").value);
    const resultado = document.getElementById("resultado");

    if (peso <= 18.5) {
        resultado.innerHTML = "Abaixo do peso";
    } else if (peso > 18.5 && peso <= 25) {
        resultado.innerHTML = "Peso ideal, parabéns!";
    } else if (peso > 25 && peso <= 30) {
        resultado.innerHTML = "Levemente acima do peso";
    } else if (peso > 30 && peso <= 35) {
        resultado.innerHTML = "Obesidade grau 1";
    } else if (peso > 35 && peso <= 40) {
        resultado.innerHTML = "Obesidade grau 2 (Severa)";
    } else if (peso > 40) {
        resultado.innerHTML = "Obesidade grau 3 (Mórbida)";
    } else {
        resultado.innerHTML = "Error, digite algum valor."
    }

    return;
}

botao.addEventListener("click", calcularIMC)