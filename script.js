// Animación al hacer scroll

const elementos = document.querySelectorAll("section");

const mostrar = () => {

elementos.forEach(sec => {

const top = sec.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

sec.classList.add("show");

}

});

}

window.addEventListener("scroll",mostrar);

mostrar();


// Scroll suave

document.querySelectorAll("nav a").forEach(enlace=>{

enlace.addEventListener("click",e=>{

e.preventDefault();

document.querySelector(enlace.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


// Cambiar color del header

window.addEventListener("scroll",()=>{

document.querySelector("header").style.background=

window.scrollY>100?"#000":"#111";

});