let listaNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumero();
let tentativas = 1;

// função para receber parametros tag e texto, tag define qual elemento html será selecionado, e texto define qual conteúdo será inserido.
function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    //responsiveVoice.speak(parametro, 'nome da voz, existem varias no responsiveVoice na internet', {velocidade}), só é possivel esse código para uma voz ler o texto por conta da linha 7 no html, existe um script que trás alguns códigos em js que é capaz de falar
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2}); 
}
// chama a função exibirTextoNaTela e passa os parâmetros
function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

// nessa função verificamos o chute, e quando acerta muda os parâmetros da funnção exibirTextoNaTela
function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas)
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número é menor')
        }else {
            exibirTextoNaTela('p', 'O número é maior')
        }
        tentativas++;
        limparCampo();
    }
}
// gera um numero usando math.radom que gera um numero aleatorio entre 0 e 1, por isso multiplicamos e colocamos mais 1 para ele gerar numero inteiro
function gerarNumero() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite +1);
    let quantElementoLista = listaNumerosSorteados.length;

    // nessa condição analisamos os numeros sorteados para eles não se repetir, e quando usar todos numeros entra na primeira condição que limpa a lista.
    if(quantElementoLista == numeroLimite){
        listaNumerosSorteados = [];
    }
    if (listaNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumero();
    } else {
        listaNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

// função para limpar o campo, pegamos chute e quando clicla nesse botão ele recebe um valor de string nulo
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

