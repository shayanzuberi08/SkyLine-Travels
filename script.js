const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Toggle icon change (bars ↔ close)
  if (navLinks.classList.contains("active")) {
    toggle.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    toggle.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

// Smooth Scroll
function scrollToSection() {
  document.getElementById("highlights").scrollIntoView({ behavior: "smooth" });
}

// Fade-in on scroll
window.addEventListener("scroll", function () {
  let elements = document.querySelectorAll(".fade-in");
  let windowHeight = window.innerHeight;

  elements.forEach((el) => {
    let position = el.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      el.classList.add("show");
    }
  });
});

let slideIndex = 0;
let slideTimer;

function showSlides() {
  let slides = document.getElementsByClassName("slides");
  let dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active-dot");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active-dot");

  slideTimer = setTimeout(showSlides, 5000); // auto change every 5 sec
}

function plusSlides(n) {
  clearTimeout(slideTimer); // reset auto timer
  slideIndex += n - 1;
  showSlides();
}

function currentSlide(n) {
  clearTimeout(slideTimer);
  slideIndex = n - 1;
  showSlides();
}

// start slider on load
document.addEventListener("DOMContentLoaded", showSlides);


// Booking form (if present)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const destination = document.getElementById("destination").value;
      const date = document.getElementById("date").value;
      alert(`✅ Thank you ${name}! Your trip to ${destination} is booked for ${date}.`);
      form.reset();
    });
  }
});
