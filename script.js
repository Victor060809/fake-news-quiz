const perguntas = [

{
    pergunta:"O WhatsApp cobra dinheiro de quem não compartilhar uma mensagem com 20 contatos.",
    resposta:false,
    explicacao:"❌ Essa é uma corrente falsa. O WhatsApp nunca cobrou por não compartilhar mensagens."
},

{
    pergunta:"O aquecimento global está relacionado ao aumento da frequência de eventos climáticos extremos.",
    resposta:true,
    explicacao:"✅ Correto! Diversos estudos científicos comprovam essa relação."
},

{
    pergunta:"Vacinas passam por testes rigorosos antes de serem aprovadas para uso pela população.",
    resposta:true,
    explicacao:"✅ Correto! Antes de serem liberadas, as vacinas passam por várias fases de testes e análise."
},

{
    pergunta:"Beber água com limão cura qualquer gripe em poucas horas.",
    resposta:false,
    explicacao:"❌ Não existe comprovação científica de que água com limão cure gripe."
},

{
    pergunta:"Antes de compartilhar uma notícia, é importante verificar a fonte e confirmar se ela é verdadeira.",
    resposta:true,
    explicacao:"✅ Exatamente! Conferir a fonte evita a disseminação de fake news."
}

];

let indice = 0;
let pontos = 0;
let acertouPergunta = false;

const pergunta = document.getElementById("pergunta");
const mensagem = document.getElementById("mensagem");
const progresso = document.getElementById("progresso");
const pontuacao = document.getElementById("pontuacao");
const barra = document.getElementById("barraProgresso");
const proximo = document.getElementById("proximo");

const somAcerto = document.getElementById("somAcerto");
const somErro = document.getElementById("somErro");

carregarPergunta();

function carregarPergunta(){

    pergunta.innerHTML = perguntas[indice].pergunta;

    progresso.innerHTML =
    `Pergunta ${indice+1} de ${perguntas.length}`;

    pontuacao.innerHTML =
    `⭐ Acertos: ${pontos}`;

    barra.style.width =
    ((indice+1)/perguntas.length)*100 + "%";

    mensagem.innerHTML="";
    proximo.style.display="none";
    acertouPergunta=false;

}

function responder(respostaJogador){

    if(acertouPergunta){
        return;
    }

    if(respostaJogador===perguntas[indice].resposta){

        somAcerto.currentTime=0;
        somAcerto.play();

        pontos++;
        acertouPergunta=true;

        pontuacao.innerHTML=
        `⭐ Acertos: ${pontos}`;

        mensagem.innerHTML=
        `<span class="correto">
        🎉 Você acertou!<br><br>
        ${perguntas[indice].explicacao}
        </span>`;

        proximo.style.display="block";

    }

    else{

        somErro.currentTime=0;
        somErro.play();

        mensagem.innerHTML=
        `<span class="errado">
        ❌ Resposta incorreta!<br><br>
        Tente novamente.
        </span>`;

    }

}

function proximaPergunta(){

    indice++;

    if(indice<perguntas.length){

        carregarPergunta();

    }

    else{

        document.querySelector(".container").style.display="none";

        document.getElementById("final").style.display="block";

        document.getElementById("resultadoFinal").innerHTML=
        `Você acertou ${pontos} de ${perguntas.length} perguntas! 🎉`;

    }

}

function reiniciar(){

    indice=0;
    pontos=0;

    document.querySelector(".container").style.display="block";
    document.getElementById("final").style.display="none";

    carregarPergunta();

}
function iniciarJogo(){

    document.getElementById("inicio").style.display="none";

    document.querySelector(".container").style.display="block";

}
