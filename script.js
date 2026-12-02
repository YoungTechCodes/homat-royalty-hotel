
/* =========================================
   HOMAT ROYALTY HOTEL
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE HAMBURGER MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");


if (menuToggle && primaryNav) {

  // Open and close the mobile navigation
  menuToggle.addEventListener("click", () => {

    const isOpen = primaryNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

  });


  // Close menu after clicking a navigation link
  const navLinks = primaryNav.querySelectorAll("a");

  navLinks.forEach((link) => {

    link.addEventListener("click", () => {

      primaryNav.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

  });


  // Close menu when clicking outside it
  document.addEventListener("click", (event) => {

    const clickedInsideMenu = primaryNav.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

      primaryNav.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

  });


  // Close menu when pressing Escape
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      primaryNav.classList.remove("open");
      menuToggle.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

      menuToggle.focus();

    }

  });

}


/* =========================================
   2. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll("[data-reveal]");


if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          // Stop observing once the animation has appeared
          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );


  // Enable reveal styling only when the observer is available
  document.body.classList.add("js-enabled");

  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });

}


/* =========================================
   3. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("currentYear");


if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   4. VIDEO SETTINGS
========================================= */

const hotelVideos = document.querySelectorAll("video");


hotelVideos.forEach((video) => {

  // Prevent multiple hotel videos from playing together
  video.addEventListener("play", () => {

    hotelVideos.forEach((otherVideo) => {

      if (otherVideo !== video && !otherVideo.paused) {

        otherVideo.pause();

      }

    });

  });

});


/* =========================================
   5. BACK TO TOP ON PAGE RELOAD
========================================= */

if ("scrollRestoration" in history) {

  history.scrollRestoration = "manual";

}
