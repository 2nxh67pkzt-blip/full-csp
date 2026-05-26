
const burger = document.querySelector('.burger_btn')
const burgerX = document.querySelector('.burger_btn--X')
const aside = document.querySelector('.aside')

burger.addEventListener('click', () =>  {
    burger.classList.toggle("hide-burger")
    aside.classList.toggle("show-aside");
});

burgerX.addEventListener('click', () => {
    aside.classList.toggle("show-aside")
    burger.classList.toggle("hide-burger")
})

console.log('rabotaet')