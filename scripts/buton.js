const hamburgerBtn = document.getElementById("hamburgerBtn");

const seccion1 = document.querySelector(".seccion-1");

hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active");
  
  seccion1.classList.toggle("collapsed");
});