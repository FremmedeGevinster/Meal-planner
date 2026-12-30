let hamburgerIcon = document.querySelector(".hamburger");

let body = document.body;

hamburgerIcon.addEventListener("click", function() {
    body.classList.toggle("active");
});