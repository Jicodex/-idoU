// Review Slider 
$('.review_slider_main').slick({
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: false,
  dots: true,

  responsive: [
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1
      }
    }
  ]
});

document.addEventListener("DOMContentLoaded", function() {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("navbarSupportedContent");
    const navLinks = document.querySelectorAll(".nav-link");

    // Toggle Menu and Icon
    hamburgerBtn.addEventListener("click", function() {
        this.classList.toggle("btn-active");
        navMenu.classList.toggle("show-menu");
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            hamburgerBtn.classList.remove("btn-active");
            navMenu.classList.remove("show-menu");
        });
    });

    // Optional: Close menu when clicking outside the menu
    document.addEventListener("click", function(event) {
        if (!navMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
            hamburgerBtn.classList.remove("btn-active");
            navMenu.classList.remove("show-menu");
        }
    });
});