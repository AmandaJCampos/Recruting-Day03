function desafio01() {
    let valorInicial = parseFloat(prompt('Digite o valor inicial do investimento: '));
    let taxa = parseFloat(prompt('Digite a taxa de juros (em %): ')) / 100;
    let tempo = parseInt(prompt('Digite o período (em anos): '));

    let valorFinal = valorInicial * Math.pow((1 + taxa), tempo);

    alert('O valor final do investimento é: R$ ' + valorFinal.toFixed(2)); 
}

function desafio02() {
    let qtd = parseInt(prompt('Digite a quantidade de transações: '));
    let transacoes = [];

    for (let i = 0; i < qtd; i++) {
        let endereco = prompt('Digite o endereço da carteira (ex: 0x123abc...): ');
        let valor = parseFloat(prompt('Digite o valor da transação: '));

        if (endereco.startsWith('0x') && endereco.length >= 10) {
            transacoes.push({ endereco: endereco, valor: valor });
        } else {
            alert('Endereço inválido, transação ignorada.');
        }
    }

    transacoes.sort((a, b) => b.valor - a.valor);

    let resultado = "Transações ordenadas: \n";
    for (let t of transacoes) {
        resultado += `${t.endereco} - R$ ${t.valor.toFixed(2)} \n`;
    }

    alert(resultado);
}

function desafio03() {
    let senha = prompt('Digite sua senha: ');

    let temMaiuscula = /[A-Z]/.test(senha);
    let temMinuscula = /[a-z]/.test(senha);
    let temNumero = /[0-9]/.test(senha);
    let temEspecial = /[!@#$%^&(),.?":{}|<>]/.test(senha);
    let tamanho = senha.length >= 8;

    if (temMaiuscula && temMinuscula && temNumero && temEspecial && tamanho) {
        alert('Senha Forte.');
    } else {
        alert('Senha Fraca.');
    }
}


