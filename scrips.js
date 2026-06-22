const links = document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

const id = link.getAttribute("href");

document.querySelector(id)

.scrollIntoView({

behavior:"smooth"

});

});

});



const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

card.style.transition=".3s";

});


card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});