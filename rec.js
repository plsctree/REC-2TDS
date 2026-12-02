

//papelaria ૮ • ﻌ • ა


const loja = "Papelaria"; 
const produto = "Agenda 2027 Pompompurin"; 
const precoUnitario = 25.50; 
const quantidade = 3; 
const desconto = 6.50; 
const emEstoque = true; 


const valorTotal = (precoUnitario * quantidade) - desconto;
const listaProdutos = [
   
    "Agenda 2027 Pompompurin", 
    "Caneta Gel", 
    "Caderno Inteligente Cinnamonroll", 
    "Marca-texto Pastel", 
    "Borracha Chococat", 
    "Estojo Pochacco"
];

if (desconto > 0) {
    console.log("Ok, desconto liberado.");
} else {
    console.log("Este produto não possui desconto.");
}


if (emEstoque === true) {
    console.log("Produto disponível para envio imediato!");
} else {
    console.log("Produto esgotado no momento.");
}

console.log("Item em destaque da lista: " + listaProdutos[3]);

    console.log("=== ETIQUETA DA SUPABASE ===");
    console.log(`LOJA: ${loja}

Produto: ${produto}
Preço Unitário: R$ ${precoUnitario.toFixed(2)}
Quantidade: ${quantidade} unidades
Desconto aplicado: R$ ${desconto.toFixed(2)}
Valor Final: R$ ${valorTotal.toFixed(2)}
Disponível em estoque: ${emEstoque}`);

