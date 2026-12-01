/* ==========================================================
   CONFIG — tudo que muda com frequência fica aqui.
   Itens marcados com "DEMO" são propostas para a demonstração
   e precisam ser validados com a Adrini antes da publicação.
   ========================================================== */
window.SITE = {
  checkout: "https://pay.kiwify.com.br/SerKnA2",
  instagram: "https://www.instagram.com/adrinipaz_/",

  price: {
    installments: "12x de R$ 15,20",
    cash: "R$ 147",
    note: "ou R$ 147 à vista no Pix ou cartão · parcelamento com acréscimo"
  },

  /* VSL: cole aqui o link do vídeo.
     YouTube: "https://www.youtube.com/embed/ID?autoplay=1&rel=0"
     Vimeo:   "https://player.vimeo.com/video/ID?autoplay=1"
     MP4:     "assets/video/vsl.mp4" */
  vsl: "",

  /* DEMO — programa proposto (validar ementa real) */
  modules: [
    { n: "01", title: "Preparação da pele", text: "Skincare pré-make e primer: a base de uma pele que dura o dia inteiro.", img: "assets/img/compact.webp", tags: ["Pele", "Durabilidade"] },
    { n: "02", title: "Base & corretivo", text: "O tom certo, a cobertura certa e um acabamento que parece a sua pele.", img: "assets/img/products.webp", tags: ["Pele impecável"] },
    { n: "03", title: "Cores a seu favor", text: "Subtom, contraste e as cores que iluminam o seu rosto.", img: "assets/img/palette-neutral.webp", tags: ["Colorimetria"] },
    { n: "04", title: "Olhos sem medo", text: "Sombra esfumada, delineado e máscara de cílios passo a passo.", img: "assets/img/eyeshadow.webp", tags: ["Olhos"] },
    { n: "05", title: "Blush, contorno & luz", text: "Onde aplicar cada produto para valorizar o seu formato de rosto.", img: "assets/img/powder-coral.webp", tags: ["Rosto"] },
    { n: "06", title: "Boca perfeita", text: "Contorno, preenchimento e o truque para o batom não sair.", img: "assets/img/lips.webp", tags: ["Boca"] },
    { n: "07", title: "Do dia à noite", text: "Do natural ao glam com os mesmos produtos que você já tem.", img: "assets/img/lipstick-pink.webp", tags: ["Make completa"] }
  ],

  /* DEMO — validar o que realmente está incluído */
  includes: [
    { icon: "i-video", text: "Aulas em vídeo, passo a passo" },
    { icon: "i-palette", text: "Colorimetria aplicada ao seu rosto" },
    { icon: "i-list", text: "Guia de produtos essenciais" },
    { icon: "i-phone", text: "Assista pelo celular, no seu ritmo" },
    { icon: "i-lock", text: "Acesso pela área de membros Kiwify" }
  ],

  /* Depoimentos reais exibidos no checkout (confirmar autorização) */
  testimonials: [
    { name: "Agnes Dal'toé", text: "Graças a esse curso, hoje eu sei me maquiar!", initial: "A" },
    { name: "Rithele Albuquerque", text: "Aprendi a fazer uma pele impecável e usar as cores ao meu favor.", initial: "R" }
  ],

  /* DEMO — revisar respostas com a Adrini */
  faq: [
    { q: "Preciso saber alguma coisa de maquiagem?", a: "Não. O curso começa pelo básico: preparação da pele e escolha dos produtos, e evolui passo a passo até a make completa." },
    { q: "Preciso comprar muitos produtos?", a: "Não. Você aprende a aproveitar o que já tem e a escolher só o essencial, sem gastar com o que não combina com você." },
    { q: "Como eu acesso as aulas?", a: "Logo após a confirmação do pagamento você recebe o acesso por e-mail e assiste pela área de membros da Kiwify, no celular ou no computador." },
    { q: "Quais são as formas de pagamento?", a: "Pix, boleto, cartão de crédito em até 12x (com acréscimo), dois cartões ou cartão + Pix, direto no checkout seguro da Kiwify." },
    { q: "Serve para o meu tom de pele?", a: "Sim. Você aprende a identificar o seu subtom e a escolher as cores e a base que valorizam o seu rosto." },
    { q: "Tem garantia?", a: "Sim. Você tem 7 dias de garantia: se sentir que o curso não é pra você, pede o reembolso pela Kiwify e recebe 100% do valor de volta." },
    { q: "E se eu tiver dúvidas durante o curso?", a: "Você pode falar com a Adrini pelo Instagram @adrinipaz_." }
  ]
};
