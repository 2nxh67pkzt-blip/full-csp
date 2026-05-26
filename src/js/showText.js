const ShowTxt = document.querySelector ('.see-more_btn__text');
const hideTxt = document.querySelector('.see-more_btn__text--hidden');
const button = document.querySelector('.see-more_btn');
const object = document.querySelectorAll('.text__container__paragraph');
const arrowIcon = document.querySelector('.arrow-icon');

button.addEventListener('click', () => {
  arrowIcon.classList.toggle('arrow-reverse')

  textShow.classList.toggle('see-more_btn__text--hidden')
  textHide.classList.toggle('see-more_btn__text--hidden')

});