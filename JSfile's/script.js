
// ---------------------Variable's----------------------------------

const nav_bar = document.getElementById('nav_bar');
const nav_link = document.querySelectorAll(".nav_link");
let hamburger = document.querySelector('#hamburger');
let btn_close = document.querySelector('#btn_close');
const search_box = document.getElementById('search_box');
const inp_search = document.getElementById('inp_search');
const inp = document.getElementById('inp');


// --------------------function's------------------------------

hamburger.addEventListener('click', () => {
    nav_bar.classList.toggle('right-0');
    hamburger.classList.toggle("hidden");
    btn_close.classList.remove("hidden");
})

btn_close.addEventListener('click', () => {
    nav_bar.classList.toggle("right-0")
    btn_close.classList.toggle("hidden");
    hamburger.classList.remove("hidden");
})
console.log(hamburger.classList)

search_box.addEventListener('click', () => {
    inp_search.classList.toggle('hidden');
    inp.focus(inp);
})

