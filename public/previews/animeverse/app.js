let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function () {
  let items = document.querySelectorAll('.item')
  document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function () {
  let items = document.querySelectorAll('.item')
  document.querySelector('.slide').prepend(items[items.length - 1]) // Here the lenght of items = 6
})

var popularSwiper = new Swiper(".popular-anime-slider", {
  slidesPerView: 5,
  spaceBetween: 20,
  centeredSlides: true,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop: true,
  breakpoints: {
    1800: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1700: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1650: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1600: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1400: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    1000: {
      slidesPerView: 3,
      spaceBetween: 20,
    },

    900: {
      slidesPerView: 3,
    },
    800: {
      slidesPerView: 3,
    },
    700: {
      slidesPerView: 2,
    },
    450: {
      slidesPerView: 1,
    },
    400: {
      slidesPerView: 1,
    }
  },
});

var classicSwiper = new Swiper(".classic-anime-slider", {
  slidesPerView: 5,
  spaceBetween: 20,
  centeredSlides: true,
  autoplay: {
    delay: 5500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  loop: true,
  breakpoints: {
    1800: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1700: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1650: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1600: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1400: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

    1000: {
      slidesPerView: 3,
      spaceBetween: 20,
    },

    900: {
      slidesPerView: 3,
    },
    800: {
      slidesPerView: 3,
    },
    700: {
      slidesPerView: 2,
    },
    450: {
      slidesPerView: 1,
    },
    400: {
      slidesPerView: 1,
    }
  },
});