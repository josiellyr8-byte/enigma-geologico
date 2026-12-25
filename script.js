const RESPOSTAS_ETAPA_1 = [
  "joao gilberto - solidao",
  "joao gilberto solidao",
  "solidao",
  "solidao - joao gilberto"
];
const RESPOSTA_ETAPA_2 = "102026";
const RESPOSTA_ETAPA_3 = "obsidiana99";

const DICAS_POR_ETAPA = {
  1: "Dica do geólogo: é um clássico da bossa nova/MPB com o nome de um estado de quem está sozinho.",
  2: "Dica do geólogo: mês 10 do ano de 2026, tudo junto (MMAAAA).",
  3: "Dica do geólogo: arraste o cursor/dedo na área pontilhada logo acima do campo de resposta.",
  5: "Dica do geólogo: o mineral mais duro da natureza, muito usado em brocas de perfuração e joias."
};

// Posição do cristal raro no minigame (0 a 8)
const POSICAO_CRISTAL = 4;
let cristalEncontrado = false;

// ==========================================
// FUNÇÕES DE NAVEGAÇÃO E NORMALIZAÇÃO
// ==========================================
function normalizarTexto(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function irParaEtapa(numeroEtapa) {
  document.querySelectorAll(".etapa").forEach((secao) => {
    secao.classList.remove("ativa");
  });

  const indicador = document.getElementById("nivel-indicador");

  if (numeroEtapa === "final") {
    document.getElementById("tela-final").classList.add("ativa");
    indicador.textContent = "STATUS: DESBLOQUEADO";
    const video = document.getElementById("video-surpresa");
    video.play().catch(() => {
      // Alguns navegadores exigem clique manual no play se houver som
    });
    return;
  }

  document.getElementById(`etapa-${numeroEtapa}`).classList.add("ativa");
  indicador.textContent = `CAMADA: ${numeroEtapa} / 5`;

  if (numeroEtapa === 4) {
    montarMinigameRochas();
  }
}

function mostrarDica(numeroEtapa) {
  const elementoDica = document.getElementById(`dica-${numeroEtapa}`);
  if (!elementoDica) return;

  elementoDica.textContent =
    DICAS_POR_ETAPA[numeroEtapa] || "Sem dica extra disponível para esta camada.";
}

// ==========================================
// VALIDAÇÃO DAS ETAPAS
// ==========================================
function verificarEtapa1() {
  const valor = normalizarTexto(document.getElementById("resp-1").value);
  const erro = document.getElementById("erro-1");

  const respostasValidas = RESPOSTAS_ETAPA_1.map(normalizarTexto);

  if (respostasValidas.includes(valor)) {
    erro.textContent = "";
    irParaEtapa(2);
  } else {
    erro.textContent = "Falha na leitura sísmica! Tente outra resposta.";
  }
}

function verificarEtapa2() {
  const valor = document.getElementById("resp-2").value.trim();
  const erro = document.getElementById("erro-2");

  if (valor === RESPOSTA_ETAPA_2) {
    erro.textContent = "";
    irParaEtapa(3);
  } else {
    erro.textContent = "Data incompatível com os registros geológicos!";
  }
}

function verificarEtapa3() {
  const valor = normalizarTexto(document.getElementById("resp-3").value);
  const erro = document.getElementById("erro-3");

  if (valor === normalizarTexto(RESPOSTA_ETAPA_3)) {
    erro.textContent = "";
    irParaEtapa(4);
  } else {
    erro.textContent = "Código não detectado! Dica: passe o mouse/dedo sobre o bloco vazio ou veja o código da página.";
  }
}

// ==========================================
// ETAPA 4: MINIGAME DE ESCAVAÇÃO
// ==========================================
function montarMinigameRochas() {
  const grid = document.getElementById("grid-rochas");
  const status = document.getElementById("status-minigame");
  grid.innerHTML = "";
  cristalEncontrado = false;

  for (let i = 0; i < 9; i++) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "rocha-btn";
    botao.innerHTML = `🪨<span>ROCHA #0${i + 1}</span>`;

    botao.addEventListener("click", () => {
      if (cristalEncontrado || botao.classList.contains("escavada")) return;

      botao.classList.add("escavada");

      if (i === POSICAO_CRISTAL) {
        cristalEncontrado = true;
        botao.classList.remove("escavada");
        botao.classList.add("cristal-achado");
        botao.innerHTML = `💎<span>CRISTAL RARO!</span>`;
        status.textContent = "Mineral raro extraído! Avançando para o núcleo...";

        setTimeout(() => {
          irParaEtapa(5);
        }, 1100);
      } else {
        botao.innerHTML = `💨<span>VAZIO</span>`;
        status.textContent = `Rocha #0${i + 1} só tinha poeira e cascalho. Continue escavando!`;
      }
    });

    grid.appendChild(botao);
  }
}

function verificarEtapa5() {
  const valor = normalizarTexto(document.getElementById("resp-5").value);
  const erro = document.getElementById("erro-5");

  if (valor === "diamante") {
    erro.textContent = "";
    irParaEtapa("final");
  } else {
    erro.textContent = "Não é esse mineral! Dica: é o mais duro (escala 10).";
  }
}

// ==========================================
// SUPORTE À TECLA ENTER NOS INPUTS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const mapaEnter = [
    { inputId: "resp-1", acao: verificarEtapa1 },
    { inputId: "resp-2", acao: verificarEtapa2 },
    { inputId: "resp-3", acao: verificarEtapa3 },
    { inputId: "resp-5", acao: verificarEtapa5 }
  ];

  mapaEnter.forEach(({ inputId, acao }) => {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        acao();
      }
    });
  });
});
