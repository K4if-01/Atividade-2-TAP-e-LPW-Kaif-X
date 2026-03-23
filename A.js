function calcularPromocao() {
    let Medicamento = document.getElementById("Medicamento").value;
    let preco = parseFloat(document.getElementById("preco").value);

    let total = preco * 2;
    let desconto = total % 1;
    let valorFinal = total - desconto;

    document.getElementById("promocao").textContent = " Promoção de " + Medicamento;
    document.getElementById("desconto").textContent = " Leve 2 por apenas R$: " + valorFinal.toFixed(2);

}
let botao = document.getElementById("botao")

botao.addEventListener("click", calcularPromocao);