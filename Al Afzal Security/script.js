var swiper = new Swiper(".ReviewCard", {
  autoHeight: false,
  loop: true,
  slidesPerView: 7,
  spaceBetween: 10,
  freeMode: {
    enabled: true,
    momentum: false,
  },

  // speed: 3500,

  // autoplay: {
  //   delay: 0,
  //   disableOnInteraction: false,
  //   pauseOnMouseEnter: true,
  // },

  breakpoints: {
    0: { slidesPerView: 1 },
    525: { slidesPerView: 2, spaceBetween: 20 },
    768: { slidesPerView: 3, spaceBetween: 8 },
    992: { slidesPerView: 4, spaceBetween: 11 },
    1200: { slidesPerView: 5, spaceBetween: 10 },
    1400: { slidesPerView: 6, spaceBetween: 15 },
  },

  navigation: {
    nextEl: ".my-swiper-next-button",
    prevEl: ".my-swiper-prev-button",
  },
});
