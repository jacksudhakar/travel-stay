// Navbar
let menuBar = document.getElementById("menubar")
let sideBar = document.getElementById("sidebar")

menuBar.addEventListener("click", ()=>{
    sidebar.classList.toggle("active");
})
// Navbar Scrolling
let navbar =
document.querySelector(".navbar")

window.addEventListener("scroll", function(){

   if(window.scrollY > 200){

      navbar.classList.add("scrolled")

   }

   else{

      navbar.classList.remove("scrolled")

   }

})