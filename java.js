const perguntas = [
    {
        texto: "1) Quem é o co-fundador da Microsoft?",
        opcoes: ['Bill Gates','John Biden','Elon Musk','Christopher Alan'],
        correta: 0
    },
    {
        texto: "2) Qual a versão mais atual do Windows?",
        opcoes: ['Windows 98 ','Windows ME','Windows 11','Windows NT 4.0'],
        correta: 2
    },
    {
        texto: "3) Qual a versão com mais bugs do Windows?",
        opcoes: ['Windows 2000 ','Windows 8.1','Windows XP','Window Me'],
        correta: 3
    },
        {
        texto: "4) Em qual ano o Windows XP lançou? ",
        opcoes: ['2004','2001','2000','2006'],
        correta: 1
    }

]

let pontos = 0;
let indice = 0;

function mostrarPergunta(){
    const perguntaAtual = perguntas[indice];
    document.getElementById("texto-pergunta").textContent = perguntaAtual.texto;
    document.getElementById("opcao0").textContent = " " + perguntaAtual.opcoes[0];
    document.getElementById("opcao1").textContent = " " + perguntaAtual.opcoes[1];
    document.getElementById("opcao2").textContent = " " + perguntaAtual.opcoes[2];
    document.getElementById("opcao3").textContent = " " + perguntaAtual.opcoes[3];

    document.getElementById('progresso').textContent = "Pergunta" + (indice + 1) + " de " + perguntas.length;
    const radios = document.querySelectorAll('input[name="opcao"]');
    radios.forEach(function (r) {
        r.checked = false;
    });

    document.getElementById("aviso").textContent = "";

}

    function iniciarQuiz(){
        document.getElementById("tela-inicial").classList.remove("ativa");
        document.getElementById("tela-quiz").classList.add("ativa");
        indice = 0;
        pontos = 0;
        mostrarPergunta();

    }

    function proximaPergunta() {
        const selecionada = document.querySelector('input[name="opcao"]:checked');

        if (!selecionada) {
            document.getElementById("aviso").textContent = "Escolha uma opção antes de continuar."
            return;
        }

        const resposta = Number(selecionada.value);
        if (resposta === perguntas[indice].correta) {
            pontos++;
        }

        indice++;

        if (indice < perguntas.length) {
            mostrarPergunta();
        } else {
            mostrarResultado()
        }
    }

        function mostrarResultado() {
            document.getElementById('tela-quiz').classList.remove('ativa');
            document.getElementById('tela-final').classList.add('ativa');

            document.getElementById('resultado').textContent =
                'Você acertou' + pontos + " de " + perguntas.length + "perguntas."
        }

        function reiniciar() {
            location.reload();
        }

    


