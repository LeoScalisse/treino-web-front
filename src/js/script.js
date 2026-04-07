let saudacao = prompt("Olá! (diga olá para proseguir.)")

if ((saudacao == "olá") || (saudacao == "Olá") || (saudacao == "ola") || (saudacao == Ola)) {
    console.log(`Seu acesso foi liberado após seu ${saudacao}!`)
}

let numeroUm = Number(prompt("Digite o número 1:"))
let numeroDois = Number(prompt("Digite o número 2"))
let somaNumeros = (numeroUm + numeroDois)

if (numeroUm > 1000 && numeroDois > 1000) {
    alert("Tanto o número 1 quanto  o número 2 são válidos")
    console.log (`A soma de ${numeroUm} + ${numeroDois} é = ${somaNumeros}`)
}
else if (numeroUm > 1000 && numeroDois < 1000) {
    alert("O número 2 é inválido, por favor tente novamente!")
    console.log(`A soma de ${numeroUm} + ${numeroDois} = ${somaNumeros}`)
}
else if (numeroUm < 1000 && numeroDois > 1000) {
    alert("O número 1 é inválido, por favor tente novamente!")
    console.log(`A soma de ${numeroUm} + ${numeroDois} = ${somaNumeros}`)
} else {
    alert("Ambos os números são menores que 1000.")
    console.log(`A soma de ${numeroUm} + ${numeroDois} = ${somaNumeros}`)
}


if (somaNumeros > 2500){
    alert(`Soma números é maior que 2500, logo válida!`)
}