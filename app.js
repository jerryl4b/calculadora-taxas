// Código principal do aplicativo.

if ("serviceWorker" in navigator && location.protocol === "https:") {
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
