var modal = document.getElementById("imgModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("modalCaption");
var closeBtn = document.querySelector(".img-close");


var images = document.querySelectorAll(".gallery img");

images.forEach(function (img) {
  img.onclick = function () {
    modal.style.display = "block";
    modalImg.src = this.src;
    modalImg.alt = this.alt;
    captionText.textContent = this.alt; 
  };
});


closeBtn.onclick = function () {
  modal.style.display = "none";
};
