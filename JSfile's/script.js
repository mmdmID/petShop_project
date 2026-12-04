
// ---------------------Variable's----------------------------------

const nav_bar = document.getElementById('nav_bar');
const nav_link = document.querySelectorAll(".nav_link");
const hamburger = document.getElementById('hamburger');
const close = document.getElementById('close');
const search_box = document.getElementById('search_box');
const inp_search = document.getElementById('inp_search');
const inp = document.getElementById('inp');

// --------------------function's------------------------------

hamburger.addEventListener('click', () => {
    nav_bar.classList.toggle('right-0');
    hamburger.classList.replace(hamburger,close);
});

search_box.addEventListener('click', () => {
    inp_search.classList.toggle('hidden');
    inp.focus(inp);
})

