(function () {
  const modalVersion = "20261201-2";
  const modalFiles = [
    "homepage",
    "tos",
    "halloffame",
    "roles",
    "boosters",
    "bughunters",
    "partnerships",
    "ourbots",
    "store",
    "collaborators",
    "contact",
    "notfound",
    "staff",
  ];

  const requiredScripts = [
    "subpages/BoostersPage/boosters-data.js",
    "subpages/BoostersPage/boosters.js",
    "subpages/BugHuntersPage/bughunters-data.js",
    "subpages/BugHuntersPage/bughunters.js",
    "staff/staff-data.js",
  ];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener(
        "error",
        () => reject(new Error(`Failed to load script: ${src}`)),
        { once: true },
      );
      document.body.appendChild(script);
    });
  }

  window.modalsReady = (async function loadModals() {
    const container = document.getElementById("modals-container");
    if (!container) {
      throw new Error('Modal container "#modals-container" was not found.');
    }

    const fragments = await Promise.all(
      modalFiles.map(async (name) => {
        const response = await fetch(`modals/${name}.html?v=${modalVersion}`, {
          cache: "no-store",
        });
        if (!response.ok) {
          throw new Error(
            `Failed to load modals/${name}.html (${response.status} ${response.statusText})`,
          );
        }
        return response.text();
      }),
    );

    container.insertAdjacentHTML("beforeend", fragments.join("\n"));

    for (const src of requiredScripts) {
      await loadScript(src);
    }

    loadScript("https://js.stripe.com/v3/buy-button.js").catch((error) => {
      console.error("Stripe buy buttons could not be loaded.", error);
    });

    return container;
  })();
})();
