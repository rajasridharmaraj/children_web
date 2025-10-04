
    let slideIndex = 0;
    let slides = document.getElementsByClassName("slides");

    function showSlides() {
      for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }
      slideIndex++;
      if (slideIndex > slides.length) {slideIndex = 1}
      slides[slideIndex-1].style.display = "block";
      setTimeout(showSlides, 5000); // auto change every 5s
    }

    function plusSlides(n) {
      slideIndex += n - 1;
      if (slideIndex < 0) slideIndex = slides.length - 1;
      showSlides();
    }

    showSlides();






let currentIndex = 0;
const wrapper = document.querySelector('.testimonial-wrapper');
const testimonials = document.querySelectorAll('.testimonial-box');
const total = testimonials.length;

function showSlide(index) {
  wrapper.style.transform = `translateX(-${index * 100}%)`;
}

// Next
document.querySelector('.next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % total;
  showSlide(currentIndex);
});

// Prev
document.querySelector('.prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + total) % total;
  showSlide(currentIndex);
});

// Auto-slide every 5s
setInterval(() => {
  currentIndex = (currentIndex + 1) % total;
  showSlide(currentIndex);
}, 5000);

  function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
  }


    function toggleMenu() {
      const navLinks = document.querySelector('.nav-links');
      navLinks.classList.toggle('active');
    }

