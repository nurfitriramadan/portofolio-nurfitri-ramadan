var typed = new Typed(".text", {
  strings: [" Data Explorer", "Developer", "Designer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

// Inisialisasi Swiper untuk sertifikat
document.addEventListener("DOMContentLoaded", function () {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1, // Default: 1 slide per view
    spaceBetween: 30, // Jarak antar slide
    grabCursor: true, // Ubah kursor menjadi grab saat di atas slider
    loop: true, // Mengulang slider
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2, // 2 slide per view di tablet
        spaceBetween: 30,
      },
      1024: {
        slidesPerView: 3, // 3 slide per view di desktop
        spaceBetween: 40,
      },
    },
  });
});
