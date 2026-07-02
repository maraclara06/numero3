function calcularViagem() {
var distancia = parseFloat(document.getElementById("distancia").value);
var consumo = parseFloat(document.getElementById("consumo").value);
var preco = parseFloat(document.getElementById("preco").value);
var resultadoDiv = document.getElementById("resultado3");

if (isNaN(distancia) || isNaN(consumo) || isNaN(preco) || consumo === 0) {
resultadoDiv.innerText = "Preencha todos os campos corretamente (consumo não pode ser 0).";
return;
}

var quantidadeCombustivel = distancia / consumo;
var custoViagem = quantidadeCombustivel * preco;

resultadoDiv.innerText =
"Combustível: " + quantidadeCombustivel.toFixed(2) + " L | " +
"Custo: R$ " + custoViagem.toFixed(2);
}