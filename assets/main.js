const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const galleryList = document.querySelector(".gallery-list");

if (galleryList) {
  let isDraggingCarousel = false;
  let carouselStartX = 0;
  let carouselStartScrollLeft = 0;
  let suppressNextClick = false;

  galleryList.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    isDraggingCarousel = true;
    carouselStartX = event.clientX;
    carouselStartScrollLeft = galleryList.scrollLeft;
    galleryList.classList.add("is-dragging");
  });

  galleryList.addEventListener("pointermove", (event) => {
    if (!isDraggingCarousel) return;
    const deltaX = event.clientX - carouselStartX;
    if (Math.abs(deltaX) > 6) {
      suppressNextClick = true;
    }
    galleryList.scrollLeft = carouselStartScrollLeft - deltaX;
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
    galleryList.addEventListener(eventName, () => {
      isDraggingCarousel = false;
      galleryList.classList.remove("is-dragging");
      if (suppressNextClick) {
        window.setTimeout(() => {
          suppressNextClick = false;
        }, 160);
      }
    });
  });

  galleryList.addEventListener("click", (event) => {
    if (!suppressNextClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressNextClick = false;
  }, true);
}

let ticking = false;
function updateMotion() {
  const shift = Math.min(window.scrollY, 900);
  document.documentElement.style.setProperty("--scroll-shift", `${shift}px`);
  ticking = false;
}

function onScroll() {
  if (prefersReducedMotion.matches || ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateMotion);
}

if (!prefersReducedMotion.matches) {
  updateMotion();
  window.addEventListener("scroll", onScroll, { passive: true });
}


