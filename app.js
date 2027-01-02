// Código principal do aplicativo.

if ("serviceWorker" in navigator && location.protocol === "https:") {
  // Quando o service worker assume a página, busca de novo os arquivos dela
  // para que fiquem guardados para uso offline.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    const urls = [
      location.href,
      ...[...document.querySelectorAll("link[href], script[src]")]
        .map((element) => element.href || element.src)
    ];
    for (const url of urls) {
      fetch(url, { mode: "no-cors" }).catch(() => { });
    }
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });

      // Verifica se há uma versão nova do service worker.
      await registration.update();
    } catch (error) {
      console.error("Não foi possível registrar o service worker:", error);
    }
  });
}

// Avisa quando uma versão nova for publicada com o app já aberto.
let versaoAtual;

async function verificarAtualizacao() {
  try {
    const resposta = await fetch("./version.txt", { cache: "no-store" });
    if (!resposta.ok) return;

    const versao = await resposta.text();
    versaoAtual ??= versao;

    if (versao !== versaoAtual) {
      document.getElementById("atualizacao").showModal();
    }
  } catch {
    // Sem internet e sem cópia guardada: tenta de novo na próxima vez.
  }
}

verificarAtualizacao();

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") verificarAtualizacao();
});

const taxas = [
  0.0209,
  0.0499,
  0.1086,
  0.1224,
  0.1459,
  0.1552,
  0.1622,
  0.1850,
  0.1976,
  0.2099,
  0.2199,
  0.2259,
  0.2299
];

function calcular() {
  const linhas = document.querySelectorAll("#resultados tr");
  const valor = Number(document.getElementById("valor").value);
  let total = 0;
  let parcela = 0;

  if (!(valor > 0)) {
    for (let i = 0; i < taxas.length; i++) {
      linhas[i].cells[1].textContent = "--";
      linhas[i].cells[2].textContent = "--";
    }
    return;
  }

  for (let i = 0; i < taxas.length; i++) {

    total = valor / (1 - taxas[i]);

    if (i < 2) {
      parcela = total;
    } else {
      parcela = total / i;
    }
    total = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    parcela = parcela.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    linhas[i].cells[1].textContent = total;
    linhas[i].cells[2].textContent = parcela;

  }
}

function ocultarTeclado(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    event.target.blur();
  }
}
