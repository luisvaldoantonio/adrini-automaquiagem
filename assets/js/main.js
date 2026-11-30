/* Adrini Paz — Automaquiagem • main.js */
(() => {
  const S = window.SITE || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const icon = (id) => `<svg><use href="#${id}"/></svg>`;

  /* ---------- 1. Conteúdo vindo do config ---------- */
  $$("[data-checkout]").forEach((a) => { a.href = S.checkout; a.rel = "noopener"; });
  $$("[data-instagram]").forEach((a) => (a.href = S.instagram));
  if (S.price) {
    $$("[data-price-inst]").forEach((e) => (e.textContent = S.price.installments));
    $$("[data-price-note]").forEach((e) => (e.textContent = S.price.note));
  }

  const track = $(".learn__track");
  (S.modules || []).forEach((m) => {
    track.insertAdjacentHTML("beforeend", `
      <article class="mod">
        <img src="${m.img}" alt="" loading="lazy">
        <span class="mod__n">${m.n}</span>
        <div class="mod__body">
          <div class="mod__tags">${m.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <h3>${m.title}</h3><p>${m.text}</p>
        </div>
      </article>`);
  });

  $(".includes").innerHTML = (S.includes || []).map((i) => `<li><span>${icon(i.icon)}</span>${i.text}</li>`).join("");

  const stars = `<div class="tcard__stars">${icon("i-star").repeat(5)}</div>`;
  const slides = (S.testimonials || []).map((t) => `
    <div class="swiper-slide tcard">
      <svg class="tcard__q"><use href="#i-quote"/></svg>${stars}
      <p>“${t.text}”</p>
      <div class="tcard__who"><span class="tcard__av">${t.initial}</span><span><b>${t.name}</b><small>Aluna do curso</small></span></div>
    </div>`);
  const print = `<div class="swiper-slide tcard tcard--print"><div class="phone"><i></i><i></i><i></i><i></i><i></i></div><small>Espaço para print real de aluna</small></div>`;
  $(".proof .swiper-wrapper").innerHTML = [slides[0], print, slides[1], print, print].filter(Boolean).join("");

  $(".faq__list").innerHTML = (S.faq || []).map((f) => `
    <div class="qa"><button class="qa__q" type="button" aria-expanded="false">${f.q}<span class="qa__ic">${icon("i-plus")}</span></button>
    <div class="qa__a"><p>${f.a}</p></div></div>`).join("");

  /* ---------- 2. Marquees: duplica conteúdo para loop contínuo ---------- */
  $$(".marquee__track").forEach((t) => {
    const html = t.innerHTML;
    t.innerHTML = html.repeat(3);
    t.innerHTML += t.innerHTML; // metade exata = loop sem emenda
  });
  $$(".reel__track").forEach((t) => (t.innerHTML += t.innerHTML));

  /* ---------- 3. Interações ---------- */
  // Dor: cards marcáveis
  const painCards = $$(".pain__card");
  const msgs = [
    "Marque o que você sente",
    "Já é um sinal. Continue…",
    "Você não está sozinha nisso.",
    "Isso tem nome: falta de método.",
    "Esse curso foi feito pra você.",
    "Esse curso foi feito pra você."
  ];
  painCards.forEach((c) => c.addEventListener("click", () => {
    c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
    const n = painCards.filter((x) => x.getAttribute("aria-pressed") === "true").length;
    $(".pain__bar").style.width = (n / painCards.length) * 100 + "%";
    const msg = $(".pain__msg");
    msg.innerHTML = `${msgs[n]} <b class="pain__count">${n}/${painCards.length}</b>` +
      (n >= 3 ? `<br><a class="btn btn--primary" href="${S.checkout}" rel="noopener">Quero resolver isso ${icon("i-arrow")}</a>` : "");
  }));

  // Subtom
  const TONES = {
    frio: { hint: "Veias azuladas e prata te favorece? Tons rosados e frios são seus aliados.", skin: "#EBC7B9", blush: "#D9879A", lip: "#A3536B", lid: "#9E8C8F", glow: "#F4EEF6",
      sw: [["#D9879A", "Blush", "rosa frio"], ["#A3536B", "Batom", "malva"], ["#9E8C8F", "Sombra", "taupe"], ["#EDE6EE", "Luz", "perolado"]] },
    neutro: { hint: "Prata e dourado combinam com você? Você transita bem entre os dois mundos.", skin: "#E6BFA4", blush: "#D99A8E", lip: "#B87068", lid: "#C9A98A", glow: "#F3E6D2",
      sw: [["#D99A8E", "Blush", "nude rosado"], ["#B87068", "Batom", "nude"], ["#C9A98A", "Sombra", "champagne"], ["#EBD9C0", "Luz", "champagne"]] },
    quente: { hint: "Veias esverdeadas e dourado te ilumina? Pêssego, terracota e bronze são a sua cara.", skin: "#DDB089", blush: "#E79A72", lip: "#B5553A", lid: "#A86B3C", glow: "#F2D9A2",
      sw: [["#E79A72", "Blush", "pêssego"], ["#B5553A", "Batom", "terracota"], ["#A86B3C", "Sombra", "bronze"], ["#E8C98A", "Luz", "dourado"]] }
  };
  const face = $(".tone__face svg");
  const setTone = (k) => {
    const t = TONES[k];
    $$(".tone__tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.tone === k));
    ["skin", "blush", "lip", "lid", "glow"].forEach((p) => face.style.setProperty("--" + p, t[p]));
    $(".tone__hint").textContent = t.hint;
    $(".tone__swatches").innerHTML = t.sw.map((s, i) => `<span class="sw"><i style="--c:${s[0]};animation-delay:${i * 70}ms"></i>${s[1]}<small>${s[2]}</small></span>`).join("");
  };
  $$(".tone__tabs button").forEach((b) => b.addEventListener("click", () => setTone(b.dataset.tone)));
  setTone("neutro");

  // FAQ
  $$(".qa").forEach((qa) => {
    const btn = $(".qa__q", qa), body = $(".qa__a", qa);
    btn.addEventListener("click", () => {
      const open = !qa.classList.contains("is-open");
      $$(".qa.is-open").forEach((o) => { if (o !== qa) { o.classList.remove("is-open"); $(".qa__a", o).style.height = 0; $(".qa__q", o).setAttribute("aria-expanded", false); } });
      qa.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
      body.style.height = open ? body.scrollHeight + "px" : 0;
      setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 520);
    });
  });

  // Toast
  const toast = (txt) => {
    const t = $(".toast"); t.textContent = txt; t.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("is-on"), 3200);
  };

  // VSL
  $(".vsl__play").addEventListener("click", () => {
    const v = S.vsl, box = $(".vsl__media");
    if (!v) { toast("✦ O vídeo de apresentação da Adrini entra aqui"); return; }
    $(".vsl").classList.add("is-playing");
    box.insertAdjacentHTML("beforeend", /\.mp4($|\?)/.test(v)
      ? `<video src="${v}" controls autoplay playsinline></video>`
      : `<iframe src="${v}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Vídeo de apresentação"></iframe>`);
  });

  // Swiper
  if (window.Swiper) {
    new Swiper(".proof__swiper", {
      slidesPerView: 1.08, spaceBetween: 16, grabCursor: true, loop: true, speed: 700,
      autoplay: reduce ? false : { delay: 4200, disableOnInteraction: false },
      navigation: { prevEl: ".proof__prev", nextEl: ".proof__next" },
      pagination: { el: ".proof__pag", clickable: true },
      breakpoints: { 700: { slidesPerView: 2.1, spaceBetween: 22 }, 1100: { slidesPerView: 3.05, spaceBetween: 26 } }
    });
  }

  // Sticky CTA (mobile) + nav hide on scroll down
  const sticky = $(".sticky-cta"), nav = $(".nav");
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    const offer = $("#investimento").getBoundingClientRect();
    const inOffer = offer.top < innerHeight && offer.bottom > 0;
    sticky.classList.toggle("is-on", y > innerHeight * 0.9 && !inOffer);
    nav.classList.toggle("is-hidden", y > 400 && y > lastY + 4);
    if (y < lastY - 4 || y < 400) nav.classList.remove("is-hidden");
    lastY = y;
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 4. Efeitos de ponteiro (desktop) ---------- */
  if (fine && !reduce) {
    // cursor
    const cur = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring");
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => cur.classList.toggle("is-hover", !!e.target.closest("a,button,.mod,.reel img")));

    // magnetic
    $$("[data-magnetic]").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });

    // tilt
    $$("[data-tilt]").forEach((el) => {
      const base = el.classList.contains("pillar--up") ? "translateY(-26px) " : "";
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `${base}perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transition = "transform .6s cubic-bezier(.2,.7,.1,1)"; el.style.transform = base; setTimeout(() => (el.style.transition = ""), 600); });
    });

    // glow no card da oferta
    const card = $("[data-glow]");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });

    // floaters do hero seguem o mouse
    const floaters = $$(".floater");
    $(".hero").addEventListener("mousemove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      floaters.forEach((f) => { const k = parseFloat(f.dataset.float) / 2; f.style.transform = `translate(${x * k}px,${y * k}px)`; });
    });
  }

  /* ---------- 5. Scroll: Lenis + GSAP ---------- */
  if (reduce || !window.gsap) {
    $$("[data-count]").forEach((e) => (e.textContent = e.dataset.count));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const id = a.getAttribute("href"); if (id.length < 2) return;
      const target = $(id); if (!target) return;
      e.preventDefault(); lenis.scrollTo(target, { offset: -60 });
    }));
  }

  // faixas cruzadas deslizam com o scroll
  $$("[data-band]").forEach((b) => {
    gsap.fromTo(b, { xPercent: -4 * b.dataset.band }, { xPercent: 4 * b.dataset.band, ease: "none",
      scrollTrigger: { trigger: ".bands", start: "top bottom", end: "bottom top", scrub: true } });
  });

  // hero: vídeo afunda levemente ao rolar
  gsap.to(".vsl", { scale: 0.94, yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__title", { yPercent: -30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "60% top", scrub: true } });

  // parallax genérico
  $$("[data-parallax]").forEach((el) => {
    gsap.fromTo(el, { y: -parseFloat(el.dataset.parallax) / 2 }, { y: parseFloat(el.dataset.parallax) / 2, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
  $$("[data-parallax-img]").forEach((img) => {
    gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // revelação de imagens por clip-path
  $$("[data-clip]").forEach((el) => {
    gsap.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
      scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true } });
  });

  // palavras gigantes das seções "folder"
  $$(".folder__word").forEach((w) => {
    gsap.fromTo(w, { yPercent: 45, scale: 0.9 }, { yPercent: 0, scale: 1, ease: "none",
      scrollTrigger: { trigger: w.parentElement, start: "top bottom", end: "top 30%", scrub: true } });
  });

  // manifesto: palavra por palavra
  const mt = $("[data-words]");
  const wrapWords = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p));
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = p; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else wrapWords(n);
    });
  };
  wrapWords(mt);
  const mtl = gsap.timeline({ scrollTrigger: { trigger: ".manifesto", start: "top top", end: "+=120%", scrub: true, pin: ".manifesto__sticky", pinSpacing: true } });
  mtl.to($$(".w", mt), { opacity: 1, stagger: 0.1, ease: "none" }, 0);
  $$("[data-mf]").forEach((f) => mtl.fromTo(f, { y: -f.dataset.mf / 2, scale: 0.85 }, { y: +f.dataset.mf, scale: 1.05, ease: "none", duration: mtl.duration() || 2 }, 0));

  // cards da dor, pilares, bento, includes: leve subida ao entrar (sem intro de página)
  [".pain__list li", ".pillar", ".bento__item", ".includes li", ".qa", ".stat"].forEach((sel) => {
    ScrollTrigger.batch(sel, {
      start: "top 90%", once: true,
      onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", clearProps: "opacity,y" })
    });
  });

  // contadores
  $$("[data-count]").forEach((el) => {
    const obj = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true,
      onEnter: () => gsap.to(obj, { v: +el.dataset.count, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(obj.v)) }) });
  });

  // módulos: scroll horizontal fixado (desktop)
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".learn", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    gsap.to(".learn__progress span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".learn", start: "top top", end: () => "+=" + dist(), scrub: true } });
    $$(".mod img").forEach((img) => gsap.fromTo(img, { xPercent: -8, scale: 1.15 }, { xPercent: 8, ease: "none",
      scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }));
    return () => gsap.set(track, { x: 0 });
  });

  // comparação: lado vencedor pulsa ao entrar
  gsap.from(".compare__side--win", { scale: 0.85, rotate: -3, duration: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: ".compare", start: "top 80%", once: true } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
