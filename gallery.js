var modal = document.getElementById("imgModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("modalCaption");
var closeBtn = document.querySelector(".img-close");

var featured = document.getElementById("featuredImg");
var featCaption = document.getElementById("featuredCaption");
var featCount = document.getElementById("featuredCount");
var thumbs = Array.from(document.querySelectorAll(".thumb"));
var current = 0;

function show(i) {
  current = (i + thumbs.length) % thumbs.length;
  var t = thumbs[current];
  featured.src = t.dataset.full;
  featured.alt = t.dataset.alt;
  featCaption.textContent = t.dataset.caption;
  featCount.textContent = (current + 1) + " / " + thumbs.length;
  thumbs.forEach(function (b) { b.classList.remove("active"); });
  t.classList.add("active");
  t.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
}

thumbs.forEach(function (t, i) {
  t.addEventListener("click", function () { show(i); });
});
document.getElementById("prevPhoto").addEventListener("click", function () { show(current - 1); });
document.getElementById("nextPhoto").addEventListener("click", function () { show(current + 1); });

featured.addEventListener("click", function () {
  modal.style.display = "block";
  modalImg.src = featured.src;
  modalImg.alt = featured.alt;
  captionText.textContent = featured.alt;
});

closeBtn.addEventListener("click", function () { modal.style.display = "none"; });
modal.addEventListener("click", function (e) {
  if (e.target === modal) modal.style.display = "none";
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") modal.style.display = "none";
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
