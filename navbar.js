const menuBtn= document.getElementById("menuBtn");
const navLinks= document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active")
})