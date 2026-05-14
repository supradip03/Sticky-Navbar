const navEl=document.querySelector(".nav-container");
const bottomEl=document.querySelector(".bottom-container");

window.addEventListener("scroll",()=>{
    if(window.scrollY > bottomEl.offsetTop - 50 - navEl.offsetHeight){
        navEl.classList.add("active");
    }
    else{
        navEl.classList.remove("active");
    }
});