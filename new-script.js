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
