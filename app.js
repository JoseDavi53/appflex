/**
 * @author José Davi
 */

function calcular() {
    // variavel etanol recebe o conteudo da caixa input
    let etanol = frmflex.inputetanol.value
    console.log(etanol) //teste e apoio a logica

    let gasolina = frmflex.inputgasolina.value
    console.log(gasolina)

    //Processamento
    //se valor do litro da etanol custar até 70% do valor da gasolina abastecer com Etanol
    
    if (etanol < 0.7 * gasolina) {
        console.log("abasteça com etanol")
        // torca a imagem no html
        document.getElementById("status").src="./img/etanol.png"
    } else {
        console.log("abasteça com gasolina")
        document.getElementById("status").src="./img/gasolina.png"
        
    }
}

function Limpar() {
     document.getElementById("status").src = "./img/neutro.png"
}