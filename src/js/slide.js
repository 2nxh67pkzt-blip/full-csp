import Swiper from 'swiper/bundle'

const container = document.querySelector('.swiper_main')
const textHide = container.querySelector('.button-text--hidden')
const button = container.querySelector('.show-button')
const arrowIcon = container.querySelector('.arrow')
const textShow = container.querySelector('.button-text')
const listItems = container.querySelectorAll('.swiper-slide')

let swiper = null
const mediaQuery = window.matchMedia('(max-width: 767px)')
const largeQuery = window.matchMedia('(min-width: 768px)')

button.addEventListener('click', () => {
  arrowIcon.classList.toggle('arrow-reverse')

  textShow.classList.toggle('button-text--hidden')
  textHide.classList.toggle('button-text--hidden')

  if (!mediaQuery.matches) {
    const threshold = largeQuery.matches ? 8 : 6
    listItems.forEach((item, i) => {
      if (i >= threshold) {
        item.classList.toggle('hidden')
      }
    })
  }
})

function initSwiper() {
  swiper = new Swiper('.swiperBrands', {
    slidesPerView: 1.2,
    spaceBetween: 10,
    pagination: {
      el: '.swiperBrands .swiper-pagination',
      clickable: true
    }
  })
}

function destroySwiper() {
  if (swiper) {
    swiper.destroy(true, true)
    swiper = null
  }
}

function handleMode(e) {
  if (e.matches) {
    initSwiper()
  } else {
    destroySwiper()
  }
}

mediaQuery.addEventListener('change', handleMode)

window.addEventListener('load', () => {
  if (mediaQuery.matches) {
    initSwiper()
  }
})
