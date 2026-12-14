gsap.registerPlugin(ScrollTrigger);

const morphOK = typeof MorphSVGPlugin !== "undefined";
if (morphOK) gsap.registerPlugin(MorphSVGPlugin);

document.documentElement.classList.add("js");

const PX_PAR_SECONDE = 900;

const FORMES = {
  paf: "M465.67,263.89c-16.42-3.24-32-10.35-44.93-21.02-6.4-5.28-12.4-11.03-16.68-18.12-4.67-7.72-8.65-16.39-15.48-22.51-14.19-12.72-34.25-7.83-34.25-7.83-6.36-18.59-22.51-14.68-22.51-14.68-4.4-3.43-1.96-6.85,4.4-9.3,32.3-10.27,20.56-68.99,4.41-82.21-9.93-8.12-23.18-19.57-31.92-27.18-2.61-2.27-5.84-3.4-9.08-3.43-3.23.03-6.46,1.16-9.07,3.43-8.74,7.61-21.99,19.06-31.92,27.18-16.15,13.22-27.89,71.94,4.41,82.21,6.36,2.45,8.8,5.87,4.4,9.3,0,0-16.15-3.91-22.51,14.68,0,0-20.06-4.89-34.25,7.83-6.83,6.12-10.82,14.79-15.48,22.51-4.29,7.09-10.28,12.84-16.68,18.12-12.93,10.67-28.51,17.78-44.93,21.02-13.23,2.61-42.31,10.46-42.31,28.02,0,25.69,22.75,30.1,36.7,30.1,14.73,0,37.65-5.34,47.43,8.44,3.88,5.48,5.49,12.32,5.7,19.03.31,10.2-1.96,20.41-2.3,30.64q-.37,11.25-.31,22.51c.1,19.36,1.13,38.76,3.66,57.97,4.67,35.36,14.35,81.01,47.24,101.24,3.24,1.99,6.64,3.51,10.15,4.96,4.16,1.71,3.67,11.99,1.22,13.94-4.98,3.99-16.6-.44-20.82,4.2-.87.97-1.17,2.31-1.32,3.6-.6,5.16.71,10.51,3.63,14.81,5.48,8.04,16.29,9.62,23.59,16.01,7.09,6.2,14.95,15.66,11.31,25.73-6.36,17.62-16.63,60.68-65.57,70.47v29.05h216.07v-29.05c-48.94-9.79-59.21-52.85-65.57-70.47-3.64-10.07,4.22-19.53,11.31-25.73,7.3-6.39,18.11-7.97,23.59-16.01,2.92-4.3,4.23-9.65,3.63-14.81-.15-1.29-.45-2.63-1.32-3.6-4.22-4.64-15.84-.21-20.82-4.2-2.45-1.95-2.94-12.23,1.22-13.94,3.51-1.45,6.91-2.97,10.15-4.96,32.89-20.23,42.57-65.88,47.24-101.24,2.53-19.21,3.56-38.61,3.66-57.97q.06-11.26-.31-22.51c-.34-10.23-2.61-20.44-2.3-30.64.21-6.71,1.82-13.55,5.7-19.03,9.77-13.78,32.7-8.44,47.43-8.44,13.95,0,36.7-4.41,36.7-30.1C507.98,274.35,478.9,266.5,465.67,263.89Z",
  tree: "M398.01,54.9h-200.74c-13.07,0-23.66,10.59-23.66,23.65v411.16c0,13.06,10.59,23.65,23.66,23.65h78.58c-1.8,58.26-5.64,130.43-8.2,152.19-3.44,29.28-23.25,63.73-43.06,69.44-10.07,2.9-14.91,13.24-14.91,13.24h175.92s-4.84-10.34-14.91-13.24c-19.81-5.71-39.62-40.16-43.07-69.44-2.56-21.76-6.39-93.93-8.2-152.19h78.59c13.06,0,23.65-10.59,23.65-23.65V78.55C421.66,65.49,411.07,54.9,398.01,54.9Z",
  o: "M297.64,187.15C426.76,187.15,531.43,291.82,531.43,420.94C531.43,550.06,426.76,654.73,297.64,654.73C168.52,654.73,63.85,550.06,63.85,420.94C63.85,291.82,168.52,187.15,297.64,187.15Z",
  bas: "M74.32,639.04h450.18c5.77,0,11.09-3.11,13.87-8.16,3.19-5.81,6.39-14.25,6.29-24.72-.09-10.06-3.21-18.17-6.31-23.8-2.77-5.03-8.09-8.12-13.84-8.12H74.58c-3.81,0-7.5,1.36-10.37,3.87-5.39,4.71-13.05,13.7-13.57,27.07-.46,11.81,4.8,23.08,13.92,30.5C67.3,637.91,70.78,639.04,74.32,639.04Z",
  bush: "M320.71,148.93l168.5,355.94c44.41,93.79,43.99,205.44-115.21,205.44h-152.4c-161.08,0-158.78-109.79-116.14-203.46l162.73-357.47C278.9,125.86,309.66,125.59,320.71,148.93Z",
};

const messageEl = document.querySelector("#message-text");
messageEl.setAttribute("aria-label", messageEl.textContent.trim().replace(/\s+/g, " "));
messageEl.querySelectorAll(".ligne").forEach((ligne) => {
  ligne.innerHTML = ligne.textContent
    .trim()
    .split(" ")
    .map((mot) => `<span class="word" aria-hidden="true">${mot}</span>`)
    .join(" ");
});
const mots = messageEl.querySelectorAll(".word");

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {

  const FORME = ["#paf", "#mask-shape"];
  const LIGNE_HAUT = ".n-2a, .n-0";
  const LIGNE_BAS  = ".n-2b, .n-7";

  gsap.timeline({ defaults: { duration: 1.4, ease: "power3.out" } })
    .from(".n-2a", { x: -500 }, 0)
    .from(".n-0",  { x:  500 }, 0.15)
    .from(".n-2b", { x: -500 }, 0.3)
    .from(".n-7",  { x:  500 }, 0.45);

  const scroll = gsap.timeline({ defaults: { ease: "none" } });
  const PAUSE = "+=0.25";

  const morph = (nom, position, duree = 1) => {
    if (!morphOK) return;
    scroll.to(FORME, { morphSVG: FORMES[nom], duration: duree, ease: "power1.inOut" }, position);
  };

  const VAGUES = [
    { jets: ".j1",       decalage: 0   },
    { jets: ".j2, .j4",  decalage: 0.3 },
    { jets: ".j3, .j5",  decalage: 0.6 },
  ];

  scroll.to(".scroll-hint", { opacity: 0, duration: 0.3 }, 0);

  morph("tree", 0);
  morph("o", PAUSE);
  morph("bas", PAUSE);

  scroll.addLabel("fontaine", PAUSE);
  VAGUES.forEach(({ jets, decalage }) => {
    scroll.to(jets, { attr: { "stroke-dashoffset": 0 }, duration: 1, ease: "power1.out" }, "fontaine+=" + decalage);
  });

  scroll.addLabel("buisson", PAUSE);
  VAGUES.forEach(({ jets, decalage }) => {
    scroll.to(jets, { attr: { "stroke-dashoffset": -1 }, duration: 0.8, ease: "power1.in" }, "buisson+=" + decalage / 2);
  });
  morph("bush", "buisson+=1.15");
  morph("paf", PAUSE);

  const SORTIE = 520;
  scroll.fromTo(".n-2a, .n-2b", { x: 0 }, { x: -SORTIE, duration: 1, ease: "power2.in", immediateRender: false }, 0);
  scroll.fromTo(".n-0, .n-7",   { x: 0 }, { x:  SORTIE, duration: 1, ease: "power2.in", immediateRender: false }, 0);

  scroll.addLabel("retour", PAUSE);
  scroll.to(LIGNE_HAUT, { x:  80, duration: 1.4, ease: "power2.out" }, "retour");
  scroll.to(LIGNE_BAS,  { x: -80, duration: 1.4, ease: "power2.out" }, "retour");

  scroll.to(LIGNE_HAUT, { x: 0, duration: 1.2, ease: "power2.inOut" }, ">0.2");
  scroll.to(LIGNE_BAS,  { x: 0, duration: 1.2, ease: "power2.inOut" }, "<");

  scroll.to("#artwork", {
    opacity: 0.18,
    scale: 1.05,
    svgOrigin: "297.64 420.94",
    duration: 1,
  }, PAUSE);

  scroll.from(mots, { opacity: 0, y: 40, stagger: 0.18, duration: 0.6 }, "<0.5");

  ScrollTrigger.create({
    animation: scroll,
    trigger: "#stage",
    start: "top top",
    end: () => "+=" + Math.round(scroll.duration() * PX_PAR_SECONDE),
    pin: true,
    scrub: 1,
    invalidateOnRefresh: true,
  });
});
