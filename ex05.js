// alert("Importei")

let idade = Number(prompt("Informe sua idade: "))

if (idade <= 12) {
    console.log("O preço do ingresso é de R$10")
} else if (idade >= 12 && idade <= 17) {
    console.log("O preço do ingresso é de R$15")
} else if (idade >= 18 && idade <= 59) {
    console.log("O preço do ingresso é de R$30")
} else if (idade >= 60) {
    console.log("O preço do ingresso é de R$20")
}