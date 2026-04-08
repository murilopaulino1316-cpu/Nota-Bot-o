const table = document.querySelector("table");
const nomes = document.getElementById("Nomes");
const definicao = ["Nome", "N1", "N2", "N3", "N4", "Opções"];
let posicaoX = 6,
    posicaoY = 6,
    colunaInf = 5;

let nome,
    nota = [];
let media = 0,
    Status;

function criarTabela() {
    let letra = "";

    for (let i = 0; i <= posicaoY; i++) {
        letra += `<tr>`;
        for (let j = 0; j < posicaoX; j++) {

            if (i == 0) {
                letra += `<td class="definicao">${definicao[j]}</td>`;
            }
            else if (j == colunaInf) {
                letra += `<td>
                                    <button onclick="verificar(${i - 1})" class="verificacao">Verificar</button>
                                    <button onclick="excluir(${i - 1})" class="excluir-botao">Excluir</button>
                                </td>`;
            } else {
                letra += `<td class="armazen">-</td>`
            }
        }
        letra += "</tr>";
    }
    table.innerHTML = letra;
}
criarTabela();

const armazen = document.getElementsByClassName('armazen');

function DigitandoNome() {

    for (let i = 0; i < armazen.length; i++) {
        if (i % colunaInf == 0 || i == 0) {
            armazen[i].innerHTML = `
            <form>
                <input class="nomes" type="text">
            </form>`;
        } else {
            armazen[i].innerHTML = `
            <form>
                <input class="notas" type="number">
            </form>`;
        }
    }

}
DigitandoNome();

function confirmacao() {
    let numero = 0;
    const nomes = document.getElementsByClassName('nomes');
    const notas = document.getElementsByClassName('notas');

    for (let i = 0; i < armazen.length; i++) {
        if (i % colunaInf == 0 || i == 0) {
            armazen[i].innerHTML = `<p class="nomeTotal">${nomes[numero].value}</p>`;

        } else {
            numero = 0;
            armazen[i].innerHTML = `<p class="notaTotal">${notas[numero].value}</p>`;

        }
    }
}

const nomeTotal = document.getElementsByClassName('nomeTotal');
const notaTotal = document.getElementsByClassName('notaTotal');
function verificar(num) {
    let indice, conteudo;

    nome = nomeTotal[num].textContent;

    for (let i = 0; i <= posicaoY; i++) {
        for (let j = 0; j < notaTotal.length / posicaoX; j++) {
            if (i == num) {
                indice = num * 4;
                nota[j] = parseFloat(notaTotal[indice + j].textContent);
            }
        }
    }
    for (let i = 0; i < nota.length; i++) {
        media += nota[i];
    }

    media = media / nota.length;
    status = media < 6 ? "Reprovado" : "Aprovado";

    conteudo = `<table border="1" style="width: 800px; border-collapse: collapse; text-align: center;"><tr>
        <td>Nome</td><td>N1</td><td>N2</td><td>N3</td><td>N4</td><td>Média</td><td>Status</td>
    </tr>
    <tr><td style="height: 50px;">${nome}</td>`;
    for (let x = 0; x < nota.length; x++) {
        conteudo += `<td style="height: 50px;" >${nota[x]}</td>`;
    }
    conteudo += `<td style="height: 50px;">${media}</td><td style="height: 50px;">${status}</td></tr></table>`;

    window.open("", "_blank").document.write(conteudo);
    media = 0;

}

function excluir(num) {
    let indice = num*5;
    for (let i = 0; i <= posicaoY; i++) {
        for(let j = 0; j < posicaoX -1; j++){
            if(j > 0){
                armazen[indice + j].innerHTML = `<td><p class="notaTotal">-</p></td>`;
            }else{
                armazen[indice + j].innerHTML = `<td><p class="nomeTotal">-</p></td>`;
            }
        }
    }
}
function listar(){
    let numero = -1, numero2 = 0;
    let conteudo = `<table border="1" style="width: 800px; border-collapse: collapse; text-align: center;">`;
     conteudo += `<tr>
        <td>Nome</td><td>N1</td><td>N2</td><td>N3</td><td>N4</td>
    </tr>`;
    for(let i = 0; i <= posicaoY -1; i++){
        conteudo += "<tr>";
        numero++;
        conteudo += `<td>${nomeTotal[numero].textContent}</td>`;
        
        for(let j = 0; j < posicaoX -2; j++){
            conteudo += `<td>${notaTotal[numero2++].textContent}</td>`;        
        }        
    }
        conteudo +="</tr></table>";
        window.open("", "_blank").document.write(conteudo);
}