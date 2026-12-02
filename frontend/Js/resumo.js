
const nomeMotoristaElemento = document.getElementById("nomeMotorista");
const totalAlertasElemento = document.getElementById("totalAlertas");
const totalSonolenciaElemento = document.getElementById("totalSonolencia");
const indiceSegurancaElemento = document.getElementById("indiceSeguranca");

const ultimoAlertaElemento = document.getElementById("ultimoAlerta");
const horarioUltimoAlertaElemento = document.getElementById("horarioUltimoAlerta");
const estadoAtencaoElemento = document.getElementById("estadoAtencao");

let totalAlertas = 0;
let totalSonolencia = 0;

function carregarNomeMotorista() {
    const usuarioSalvo = localStorage.getItem("usuarioLogado");

    if (!usuarioSalvo) {
        nomeMotoristaElemento.textContent = "Motorista de teste";
        return;
    }

    try {
        const usuario = JSON.parse(usuarioSalvo);

        nomeMotoristaElemento.textContent =
            usuario.nome ||
            usuario.nomeMotorista ||
            usuario.usuario ||
            usuario.login ||
            "Motorista de teste";

    } catch {
        nomeMotoristaElemento.textContent = usuarioSalvo;
    }
}

function atualizarContadores() {
    totalAlertasElemento.textContent = totalAlertas;
    totalSonolenciaElemento.textContent = totalSonolencia;

    const indice = Math.max(0, 100 - totalAlertas * 2);

    indiceSegurancaElemento.textContent = indice + "%";
}

function atualizarSituacao(sonolencia) {
    if (sonolencia) {
        estadoAtencaoElemento.textContent = "Sonolência detectada";
        estadoAtencaoElemento.style.color = "#ffb454";
    } else {
        estadoAtencaoElemento.textContent = "Motorista atento";
        estadoAtencaoElemento.style.color = "#50c878";
    }
}

function atualizarUltimoAlerta(alerta) {
    ultimoAlertaElemento.textContent = alerta.mensagem;

    horarioUltimoAlertaElemento.textContent =
        new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

    atualizarSituacao(alerta.sonolencia);
}

const alertasSimulados = [
    {
        mensagem: "Sonolência detectada",
        sonolencia: true
    },
    {
        mensagem: "Motorista atento",
        sonolencia: false
    },
    {
        mensagem: "Olhos fechados por mais de 5 segundos",
        sonolencia: true
    },
    {
        mensagem: "Monitoramento normal",
        sonolencia: false
    },
    {
        mensagem: "Sinal de sonolência identificado",
        sonolencia: true
    }
];

let indiceAlerta = 0;

function simularMonitoramento() {
    const alerta = alertasSimulados[indiceAlerta];

    totalAlertas++;

    if (alerta.sonolencia) {
        totalSonolencia++;
    }

    atualizarContadores();
    atualizarUltimoAlerta(alerta);

    indiceAlerta++;

    if (indiceAlerta >= alertasSimulados.length) {
        indiceAlerta = 0;
    }
}

carregarNomeMotorista();

atualizarContadores();

ultimoAlertaElemento.textContent = "Aguardando detecção...";
horarioUltimoAlertaElemento.textContent = "--:--";
estadoAtencaoElemento.textContent = "Iniciando monitoramento...";

simularMonitoramento();

setInterval(simularMonitoramento, 5000);
