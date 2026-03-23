function calcularPromocao() {
    let produto = document.getElementById("Produto").value;
    let preco = parseFloat(document.getElementById("Preco").value);

    let total = preco * 2.5;
    let terceiro = preco / 2;

    document.getElementById("promocao").textContent = produto + " - Promoção: Leve 3 por R$: " + total.toFixed(2);

    document.getElementById("desconto").textContent = "O 3º produto custa R$: " + terceiro.toFixed(2);
}

let botao = document.getElementById("botao");
botao.addEventListener("click", calcularPromocao);