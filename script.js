// Lê as duas notas do usuário
let nota1 = parseFloat(prompt("Digite a primeira nota (0 a 10):"));
let nota2 = parseFloat(prompt("Digite a segunda nota (0 a 10):"));

// Valida se as notas estão no intervalo correto
if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || isNaN(nota1) || isNaN(nota2)) {
    alert("Notas inválidas! Digite valores entre 0 e 10.");
} else {
    // Calcula a média
    let media = (nota1 + nota2) / 2;

    // Situação do aluno
    let situacao;
    if (media >= 0 && media < 5) {
        situacao = "Aluno Reprovado";
    } else if (media >= 5 && media < 7) {
        situacao = "Aluno em Recuperação";
    } else if (media >= 7 && media <= 10) {
        situacao = "Aluno Aprovado";
    } else {
        situacao = "Média inválida";
    }

    // Mostra o resultado
    alert(`Média: ${media.toFixed(2)} - Situação: ${situacao}`);
}