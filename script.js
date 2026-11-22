
function myFunction() {
  document.body.classList.toggle("dark-mode");
  const mode = document.body.classList.contains("dark-mode") ? "dark" : "light";
  localStorage.setItem("theme", mode);  
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}

const services = [
  { name: "Pony trekking",    cat: "Activities",    price: "M550 per day",   img: "images/ponytrekk1.webp", text: "Ride through highland villages with a guide. No experience needed." },
  { name: "Lodge stay",       cat: "Accommodation", price: "M950 per night", img: "images/lodge.jpg",       text: "Comfortable mountain lodges with sweeping views." },
  { name: "Homestay",         cat: "Accommodation", price: "M450 per night", img: "images/rider.webp",      text: "Stay with a local family and experience Basotho hospitality." },
  { name: "Waterfall tour",   cat: "Destinations",  price: "M80 per person", img: "images/malealea.webp",   text: "Visit the falls with a local guide." },
  { name: "Thaba-Bosiu tour", cat: "Destinations",  price: "M60 per person", img: "images/thaba-bosiu.jpg", text: "Walk the mountain stronghold of King Moshoeshoe I." }
];

const grid= document.getElementById("serviceGrid");

if (grid) {
  const searchBox = document.getElementById("search");
  const buttons = document.querySelectorAll("[data-cat]");
  let activeCat = "All";

  function showServices() {
    const query = searchBox.value.toLowerCase().trim();

    const results = services.filter(s =>
      (activeCat === "All" || s.cat === activeCat) &&
      (s.name + " " + s.text + " " + s.cat).toLowerCase().includes(query)
    );

    if (results.length === 0) {
      grid.innerHTML = '<div class="col-12"><div class="alert alert-warning">No services match your search.</div></div>';
      return;
    }

    grid.innerHTML = results.map(s => `
      <div class="col-md-6 col-lg-4">
        <div class="card service-card h-100">
          <img src="${s.img}" class="card-img-top" alt="${s.name}">
          <div class="card-body">
            <span class="badge bg-warning text-dark mb-2">${s.cat}</span>
            <h3 class="h5 card-title">${s.name}</h3>
            <p class="card-text">${s.text}</p>
            <p class="fw-bold mb-0">${s.price}</p>
          </div>
        </div>
      </div>`).join("");
  }

  searchBox.addEventListener("input", showServices);

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      showServices();
    });
  });

  showServices();
}

let slideIndex = 1;

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("dot");
  if (slides.length ===0)return;


  if (n > slides.length) {slideIndex = 1}
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

showSlides(slideIndex);