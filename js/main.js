const NUMERO_WHATSAPP_CLINICA = "5511999999999";

// Atualiza o ano no rodapé se o elemento existir na página
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Inicialização segura do Carrossel 1 (Hero)
if (typeof Swiper !== "undefined") {
  if (document.querySelector(".myDentalSwiper")) {
    new Swiper(".myDentalSwiper", {
      loop: true,
      effect: "fade",
      pagination: {
        el: ".myDentalSwiper .swiper-pagination",
        clickable: true,
      },
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
    });
  }

  // Inicialização segura do Carrossel 2 (Depoimentos / Prints do Google)
  if (document.querySelector(".reviewsSwiper")) {
    new Swiper(".reviewsSwiper", {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        el: ".reviewsSwiper .swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".reviewsSwiper .swiper-button-next",
        prevEl: ".reviewsSwiper .swiper-button-prev",
      },
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
    });
  }
}

// Lógica do Formulário para o WhatsApp (apenas nas páginas que têm #scheduleForm)
const form = document.getElementById("scheduleForm");
const feedback = document.getElementById("formFeedback");

if (form && feedback) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nomeInput = document.getElementById("nome");
    const procedimentoInput = document.getElementById("procedimento");
    const nome = nomeInput ? nomeInput.value.trim() : "";
    const procedimento = procedimentoInput ? procedimentoInput.value : "";

    if (!nome || !procedimento) {
      feedback.textContent = "Por favor, preencha todos os campos antes de continuar.";
      feedback.className = "form-feedback error";
      return;
    }

    const mensagem = `Olá! Meu nome é ${nome}, gostaria de agendar uma consulta para o procedimento: ${procedimento}.`;
    const linkWhatsApp = `https://wa.me/${NUMERO_WHATSAPP_CLINICA}?text=${encodeURIComponent(mensagem)}`;

    feedback.textContent = "Tudo certo! Abrindo o WhatsApp...";
    feedback.className = "form-feedback success";

    window.open(linkWhatsApp, "_blank", "noopener");
    form.reset();
  });
}

// Menu hambúrguer mobile da vitrine (index.html)
const menuToggle = document.getElementById("menuToggle");
const headerNav = document.getElementById("headerNav");

if (menuToggle && headerNav) {
  const closeMenu = () => {
    menuToggle.classList.remove("is-open");
    headerNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = headerNav.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  headerNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!headerNav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}