// 👋 Uma função que exiba uma mensagem de boas-vindas


// 🛒 Uma função que calcule o subtotal de itens (receba preço e quantidade)

// 🎁 Uma função que calcule desconto (receba valor e percentual de desconto)

// 🚚 Uma função que calcule a taxa de entrega baseada na distância
function calcularTaxaEntrega(distancia){
    if(distancia <= 5){
        console.log("A sua entrega é gratuita")
    }else if(distancia <= 10){
        console.log("Sua entrega custa R$:15,00")
    }else{
        console.log("Sua taxa de entrega é de R$: 20,00")
    }
}



//çççç
calcularTaxaEntrega(20);

// função tradicional
function calcularPreco(preco, produto){
    return preco * produto;
}

// arrow function () => {}
const calcularPrecos = (preco, produto) => preco * produto;

