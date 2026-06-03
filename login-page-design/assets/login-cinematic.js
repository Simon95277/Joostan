(() => {
  const ensureCinematicStyles = () => {
    if (document.querySelector('link[href*="login-cinematic.css"]')) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/assets/login-cinematic.css";
    document.head.appendChild(link);
  };

  const enhanceLogin = () => {
    ensureCinematicStyles();

    const page = document.querySelector(".auth-page");
    if (!page) return;
    page.dataset.gaAuthMode = window.location.pathname.includes("register") ? "register" : "login";

    const existingScene = page.querySelector(".ga-scene");
    if (existingScene && existingScene.querySelector(".ga-carrier-image") && existingScene.querySelector(".ga-dreadnaught-image")) return;
    existingScene?.remove();

    const scene = document.createElement("div");
    scene.className = "ga-scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `
      <div class="ga-nebula"></div>
      <div class="ga-star-layer"></div>
      <div class="ga-battle-layer">
        <img class="ga-carrier-image" src="/images/Carrier.png" alt="">
        <img class="ga-dreadnaught-image" src="/images/Dreadnaught.png" alt="">
        <div class="ga-laser ga-laser-1"></div>
        <div class="ga-laser ga-laser-2"></div>
        <div class="ga-laser ga-laser-3"></div>
        <div class="ga-drone ga-drone-1"></div>
        <div class="ga-drone ga-drone-2"></div>
        <div class="ga-drone ga-drone-3"></div>
        <div class="ga-drone ga-drone-4"></div>
      </div>
      <img class="ga-bluehaven-image" src="/assets/bluehaven-login.png?v=softedge-1" alt="">
      <div class="ga-planet-wrap">
        <img class="ga-saturn-image" src="/assets/saturn-login.png" alt="">
      </div>
      <div class="ga-ship"></div>
      <div class="ga-headline">ASCEND<br>BEYOND<br>ORBIT</div>
      <div class="ga-command-headline">COMMAND<br>YOUR<br>EMPIRE</div>
    `;
    page.insertBefore(scene, page.firstChild);
  };

  enhanceLogin();
  const observer = new MutationObserver(enhanceLogin);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
