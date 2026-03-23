function CalcularValor(){
    let Valor_Uso = document.getElementById("Valor_Uso").value;
    let Tempo = parseFloat(document.getElementById("Tempo").value);
    let parcelas = (Tempo / 5) - 4;
    let resultado = parcelas * Valor_Uso;

    document.getElementById("resultado").textContent = "Valor a Pagar R$: " + resultado.toFixed(2);

}
let botao = document.getElementById("botao");

botao.addEventListener("click", CalcularValor);