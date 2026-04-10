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
/**
 * @param {string} selector - Jekono class ba id (e.g. '.my-card-slider')
 * @param {number} breakpoint - Koto pixel er niche slider cholbe (default 576)
 */
function enableMobileSlider(selector, breakpoint = 576) {
    var $slider = $(selector);

    function initSlider() {
        if ($(window).width() < breakpoint) {
            if (!$slider.hasClass('slick-initialized')) {
                $slider.slick({
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: false,
                    variableWidth: true,
                    autoplay: false,
                    arrows: false,
                    dots: true,
                    swipeToSlide: true
                });
            }
        } else {
            if ($slider.hasClass('slick-initialized')) {
                $slider.slick('unslick');
            }
        }
    }

    // Initial check
    initSlider();

    // Resize check
    $(window).on('resize', function() {
        initSlider();
    });
}

// --- Ekhon eivabe call korun ---

// Apnar ager selector
enableMobileSlider('.how_to_work_d_flex'); 

// Notun card slider er selector (ekhane class change kore din)
enableMobileSlider('.work_mobile_step_slide');
enableMobileSlider('.how_to_card_mobile_slide');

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


// ===== Animate 
document.addEventListener("DOMContentLoaded", function () {
    const animationOptions = {
        threshold: 0.2 // Element-er 20% dekha gele animation shuru hobe
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animation class add kora
                entry.target.classList.add('animate-active');
                // Ekbar hoye gele observer bondho kore dewa
                observer.unobserve(entry.target);
            }
        });
    }, animationOptions);

    // Sob animate-on-scroll class thaka element-ke select kora
    const animatableElements = document.querySelectorAll(
        '.left_to_right, .right_to_left, .zoom_in, .zoom_out, .bottom_to_top, .top_to_bottom'
    );

    animatableElements.forEach(el => {
        el.classList.add('animate-on-scroll'); // Default transition add kora
        observer.observe(el);
    });
});