const artistsSwiper = new Swiper(".artists-carousel", {
  slidesPerView: 1.15,
  spaceBetween: 20,
  speed: 600,
  navigation: {
    nextEl: ".artists-nav .swiper-button-next",
    prevEl: ".artists-nav .swiper-button-prev",
  },
  breakpoints: {
    768: { slidesPerView: 2.2 },
    1024: { slidesPerView: 3.2 },
    1280: { slidesPerView: 4 },
  },
});

const processSwiper = new Swiper(".process-carousel", {
  slidesPerView: 1.15,
  spaceBetween: 20,
  speed: 600,
  navigation: {
    nextEl: ".process-nav .swiper-button-next",
    prevEl: ".process-nav .swiper-button-prev",
  },
  breakpoints: {
    768: { slidesPerView: 1.5 },
    1024: { slidesPerView: 2.6 }, // 2 full + half
  },
});

const gallerySwiper = new Swiper(".gallery-carousel", {
  slidesPerView: 4.8,
  spaceBetween: 20,
  loop: true,
  speed: 4000, // slow crossing = drift feel
  autoplay: {
    delay: 0, // no pause between moves
    disableOnInteraction: false,
    pauseOnMouseEnter: false, // hover pauses it
  },
});

document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-answer").style.maxHeight = "0px";
      other
        .querySelector(".faq-question")
        .setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});
