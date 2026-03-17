
const nomeCafeteria = "Cofee & Code Express";
let nomeCliente = "Fernanda";
let produto = "Frapuccino";
let precoUnitario = 14.50;
let quantidade = 2;


let valorTotal = precoUnitario * quantidade;


console.log(`      ${nomeCafeteria}      `);
console.log("===============================");
console.log(`Cliente: ${nomeCliente}`);
console.log(`Produto: ${produto}`);
console.log(`Preço Unitário: R$ ${precoUnitario.toFixed(2)}`);
console.log(`Quantidade: ${quantidade}`);
console.log("-------------------------------");
console.log(`TOTAL DA COMPRA: R$ ${valorTotal.toFixed(2)}`);
console.log("-------------------------------");
console.log("Pedido enviado para a cozinha!");
console.log("Obrigado e volte sempre!");