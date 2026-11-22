document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formResponse").innerHTML =
    '<div class="alert alert-success alert-dismissible fade show">' +
    '<strong>Success!</strong> Thank you, we will reply within 24 hours.' +
    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>';
  this.reset();
});