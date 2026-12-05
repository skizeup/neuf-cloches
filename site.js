// La loupe : un clic agrandit, les flèches passent d'une image à l'autre du même groupe.
const loupe = document.getElementById("loupe");
const grande = loupe.querySelector("img");
const legende = loupe.querySelector("p");
let groupe = [];
let rang = 0;

function montrer(i) {
  rang = (i + groupe.length) % groupe.length;
  const b = groupe[rang];
  grande.src = b.dataset.full;
  grande.alt = b.querySelector("img").alt;
  legende.textContent = b.dataset.legende;
  const seule = groupe.length < 2;
  loupe.querySelector(".avant").hidden = seule;
  loupe.querySelector(".apres").hidden = seule;
}

document.querySelectorAll(".voir").forEach((b) => {
  b.addEventListener("click", () => {
    groupe = [...document.querySelectorAll(`.voir[data-groupe="${b.dataset.groupe}"]`)];
    montrer(groupe.indexOf(b));
    loupe.showModal();
  });
});
loupe.querySelector(".fermer").addEventListener("click", () => loupe.close());
loupe.querySelector(".avant").addEventListener("click", () => montrer(rang - 1));
loupe.querySelector(".apres").addEventListener("click", () => montrer(rang + 1));
loupe.addEventListener("click", (e) => { if (e.target === loupe) loupe.close(); });
loupe.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") montrer(rang - 1);
  if (e.key === "ArrowRight") montrer(rang + 1);
});

// Un peu de neige sur le col, sauf si le visiteur préfère le calme.
const toile = document.getElementById("neige");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = toile.getContext("2d");
  let l = 0, h = 0, flocons = [], visible = true, avant = 0;

  const semer = () => {
    l = toile.width = toile.clientWidth;
    h = toile.height = toile.clientHeight;
    flocons = Array.from({ length: Math.min(170, Math.round(l / 8)) }, () => ({
      x: Math.random() * l, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.4, v: Math.random() * 26 + 14, p: Math.random() * 6.3,
    }));
  };

  const tomber = (t) => {
    if (!visible) return;
    const dt = Math.min((t - avant) / 1000, 0.05);
    avant = t;
    ctx.clearRect(0, 0, l, h);
    ctx.fillStyle = "rgba(225, 230, 240, .6)";
    for (const f of flocons) {
      f.y += f.v * dt;
      f.x -= (18 + Math.sin(t / 900 + f.p) * 14) * dt;
      if (f.y > h) { f.y = -4; f.x = Math.random() * l; }
      if (f.x < -4) f.x = l + 4;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.3);
      ctx.fill();
    }
    requestAnimationFrame(tomber);
  };

  semer();
  addEventListener("resize", semer);
  // On ne dessine que tant que le col est à l'écran
  new IntersectionObserver(([e]) => {
    const etait = visible;
    visible = e.isIntersecting;
    if (visible && !etait) requestAnimationFrame(tomber);
  }).observe(toile);
  requestAnimationFrame(tomber);
}
