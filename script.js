// ====== CONFIGURAÇÃO ======
const CONFIG = {
  whatsapp: "",   // ex.: "5519999999999"
  instagram: ""   // ex.: "https://www.instagram.com/perfil_oficial"
};
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  window.lucide && lucide.createIcons();
  document.getElementById("ano").textContent = new Date().getFullYear();

  const waUrl = (msg) => CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : "#contato";
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waUrl("Olá! Vim pelo site da Vini Veículos e gostaria de falar com um consultor.");
    if (!CONFIG.whatsapp) a.removeAttribute("target");
  });
  document.querySelectorAll("[data-ig]").forEach(a => {
    if (CONFIG.instagram) a.href = CONFIG.instagram; else { a.removeAttribute("target"); a.href = "#contato"; }
  });
  document.querySelectorAll("[data-car]").forEach(a => {
    if (CONFIG.whatsapp) { a.href = waUrl(`Olá! Gostaria de consultar a disponibilidade do ${a.dataset.car}.`); a.target = "_blank"; a.rel = "noopener"; }
  });

  // Menu
  const nav = document.getElementById("nav"), menu = document.getElementById("menu"), burger = document.getElementById("burger");
  const setMenu = (o) => { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));
  const onScroll = () => nav.classList.toggle("sc", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Imagens ausentes: mantém o fundo grafite
  document.querySelectorAll(".ph img").forEach(i => i.addEventListener("error", () => i.style.opacity = 0));

  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);

  // Momento principal: abertura do hero
  gsap.timeline({ defaults: { ease: "power4.out" } })
    .from(".hero h1 i", { yPercent: 110, duration: 1.1, stagger: .12 })
    .from(".hero-img", { scale: 1.12, duration: 1.8, ease: "power2.out" }, 0)
    .from(".hero .lead, .hero .sub, .hero .btns, .hero-side", { y: 24, opacity: 0, duration: .8, stagger: .1 }, "-=.6");
  gsap.to(".hero-img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Estoque: imagens reveladas por máscara
  gsap.utils.toArray(".car").forEach(c => {
    gsap.from(c.querySelector(".ph"), { clipPath: "inset(0 100% 0 0)", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: c, start: "top 80%" } });
    gsap.from(c.querySelectorAll(".info, .buy"), { opacity: 0, y: 20, duration: .7, stagger: .1, scrollTrigger: { trigger: c, start: "top 75%" } });
  });

  // Sobre
  gsap.from(".sobre h2", { yPercent: 20, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".sobre", start: "top 70%" } });
  gsap.from(".cols p", { opacity: 0, y: 20, stagger: .15, scrollTrigger: { trigger: ".cols", start: "top 85%" } });

  // Diferenciais: linha azul que se desenha
  gsap.from(".dif ul", { "--w": 0, borderTopColor: "transparent", duration: 1, scrollTrigger: { trigger: ".dif", start: "top 75%" } });
  gsap.from(".dif li", { opacity: 0, y: 24, stagger: .1, duration: .7, scrollTrigger: { trigger: ".dif", start: "top 75%" } });

  // Nota do Google
  const n = { v: 0 }, el = document.querySelector(".nota b");
  gsap.to(n, { v: 4.5, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: ".aval", start: "top 70%" }, onUpdate: () => el.textContent = n.v.toFixed(1).replace(".", ",") });
  gsap.from(".aval-txt", { opacity: 0, x: 30, duration: .9, scrollTrigger: { trigger: ".aval", start: "top 70%" } });

  gsap.from(".c-info > *", { opacity: 0, y: 20, stagger: .08, scrollTrigger: { trigger: ".contato", start: "top 70%" } });
});