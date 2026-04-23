let corMatrix = "#00ff00"; // Cor padrão do Matrix

let numeroSecreto;
let tentativasRestantes;
let historico = [];


// ELEMENTOS DO HTML
const barra = document.getElementById("barraProgresso");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");
const inputPalpite = document.getElementById("palpite");
const botao = document.getElementById("btnChutar");
const botaoReiniciar = document.getElementById("btnReiniciar");
const listaTentativas = document.getElementById("listaTentativas");
const container = document.querySelector(".container");

// INICIAR / REINICIAR JOGO

function iniciarJogo() {

    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = 10;
    historico = [];

    mensagem.textContent = "";
    tentativas.textContent = "Tentativas restantes: " + tentativasRestantes;

    listaTentativas.innerHTML = "";

    inputPalpite.disabled = false;
    botao.disabled = false;

    container.classList.remove("vitoria", "derrota");

    // 🔥 RESET DA COR DO MATRIX
    corMatrix = "#00ff00";

    atualizarBarra();
}

// FUNÇÃO PRINCIPAL

function chutar() {

    let palpite = parseInt(inputPalpite.value);

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    tentativasRestantes--;
    historico.push(palpite);
    atualizarHistorico();

    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        container.classList.add("vitoria");
        corMatrix = "#00ffff"; // Azul vitória
        finalizarJogo();
        return;
    }

    if (palpite < numeroSecreto) {
        mensagem.textContent = "O número secreto é maior!";
    } else {
        mensagem.textContent = "O número secreto é menor!";
    }
        container.classList.add("shake");


        setTimeout(() => {
            container.classList.remove("shake");
        }, 300);

    if (tentativasRestantes === 0) {
        mensagem.textContent = "❌ Você perdeu! O número era " + numeroSecreto;
        container.classList.add("derrota");
        corMatrix = "#ff0000"; // Vermelho derrota
        finalizarJogo();
    }

    tentativas.textContent = "Tentativas restantes: " + tentativasRestantes;
    inputPalpite.value = "";
   
    
    atualizarBarra();
}

//FUNÇÃO BARRA
function atualizarBarra() {

    let porcentagem = (tentativasRestantes / 10) * 100;

    barra.style.width = porcentagem + "%";

    // Muda cor conforme nível
    if (porcentagem > 60) {
        barra.style.background = "#00ff00"; // verde
    } 
    else if (porcentagem > 30) {
        barra.style.background = "#ffff00"; // amarelo
    } 
    else {
        barra.style.background = "#ff0000"; // vermelho
    }
}

// ATUALIZA HISTÓRICO

function atualizarHistorico() {

    listaTentativas.innerHTML = "";

    historico.forEach(function(numero, index) {
        let item = document.createElement("li");
        item.textContent = "Tentativa " + (index + 1) + ": " + numero;
        listaTentativas.appendChild(item);
    });
}

// =============================
// FINALIZA JOGO
// =============================
function finalizarJogo() {
    inputPalpite.disabled = true;
    botao.disabled = true;
}

// =============================
// EVENTOS
// =============================
botao.addEventListener("click", chutar);

inputPalpite.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        chutar();
    }
});

botaoReiniciar.addEventListener("click", iniciarJogo);

iniciarJogo();

// =============================
// MATRIX EFFECT
// =============================
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letras = "アァカサタナハマヤャラワン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasArray = letras.split("");

const tamanhoFonte = 14;
const colunas = canvas.width / tamanhoFonte;

const gotas = [];

for (let x = 0; x < colunas; x++) {
    gotas[x] = 1;
}

function desenharMatrix() {

    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.shadowColor = corMatrix;
    ctx.shadowBlur = 8;

    ctx.fillStyle = corMatrix;
    ctx.font = tamanhoFonte + "px monospace";

    for (let i = 0; i < gotas.length; i++) {

        const texto = letrasArray[Math.floor(Math.random() * letrasArray.length)];

        ctx.fillText(texto, i * tamanhoFonte, gotas[i] * tamanhoFonte);

        if (gotas[i] * tamanhoFonte > canvas.height && Math.random() > 0.975) {
            gotas[i] = 0;
        }

        gotas[i]++;
    }
}

setInterval(desenharMatrix, 35);

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});