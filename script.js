// PERSONALISE YOUR FRIEND'S NAME
const friendName = "Bestie";

document.getElementById("friendName").textContent = friendName;


// OPEN SURPRISE MESSAGE
function openSurprise() {

  document.getElementById("secret").style.display = "block";

  celebrate();

}


// UNLOCK SECRET GALLERY
function unlockGallery() {

  const code = document.getElementById("couponCode").value.trim();

  const message = document.getElementById("couponMessage");

  const gallery = document.getElementById("gallery2");

  if (code === "17") {

    gallery.classList.add("unlocked");

    message.style.color = "#219653";

    message.textContent = "🎉 Correct Code! Surprise Unlocked! 💖";

    document.getElementById("couponCode").disabled = true;

    gallery.scrollIntoView({
      behavior:"smooth",
      block:"start"
    });

    celebrate();

  } else {

    message.style.color = "#e7478b";

    message.textContent = "❌ Oops! Wrong Coupon Code. Try Again!";

    gallery.classList.remove("unlocked");

  }

}


// CONFETTI ANIMATION
function celebrate() {

  const colors = [
    "#ff5c9a",
    "#8b5cf6",
    "#ffd166",
    "#65c9c2",
    "#ff8c69"
  ];

  const banner = document.createElement("div");
  banner.className = "birthday-banner";
  banner.textContent = "🎉 Happy Birthday! 🎂";
  banner.setAttribute("aria-hidden", "true");
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 3000);

  for (let i = 0; i < 120; i++) {

    const piece = document.createElement("i");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay = Math.random() * .8 + "s";

    piece.style.transform =
      `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(piece);

    setTimeout(() => piece.remove(), 4300);

  }

}


// OPEN FULL SCREEN PHOTO
function showPhoto(card) {

  const image = card.querySelector("img");

  if (!image.complete || image.naturalWidth === 0) {

    alert("This photo could not be loaded. Please check its image path.");

    return;

  }

  document.getElementById("lightbox-img").src = image.src;

  document.getElementById("lightbox").style.display = "flex";

}


// CLOSE FULL SCREEN PHOTO
function closePhoto() {

  document.getElementById("lightbox").style.display = "none";

  document.getElementById("lightbox-img").src = "";

}


// CLOSE PHOTO USING ESCAPE KEY
document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {
    closePhoto();
  }

});


// GENTLE FLOATING DECORATIONS
for (let i = 0; i < 18; i++) {

  const s = document.createElement("span");

  s.className = "sparkle";

  s.textContent = ["✦", "♡", "✧", "♥"][i % 4];

  s.style.left = Math.random() * 100 + "vw";

  s.style.fontSize = (14 + Math.random() * 22) + "px";

  s.style.animationDelay = Math.random() * 8 + "s";

  s.style.animationDuration = (7 + Math.random() * 8) + "s";

  document.body.appendChild(s);

}

window.setInterval(celebrate, 3000);

const carouselTrack = document.getElementById("memory-carousel-track");

if (carouselTrack) {
  const slides = Array.from(carouselTrack.querySelectorAll(".carousel-slide"));
  const previousButton = document.getElementById("memory-carousel-previous");
  const nextButton = document.getElementById("memory-carousel-next");
  const status = document.getElementById("memory-carousel-status");
  const carouselSection = carouselTrack.closest(".memory-carousel-section");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let carouselPaused = false;

  function getVisibleSlideCount() {
    return window.matchMedia("(max-width: 600px)").matches ? 1 : 3;
  }

  function getCurrentSlideIndex() {
    const trackLeft = carouselTrack.getBoundingClientRect().left;
    return slides.reduce((closestIndex, slide, index) => {
      const currentDistance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      const closestDistance = Math.abs(
        slides[closestIndex].getBoundingClientRect().left - trackLeft
      );
      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);
  }

  function updateCarouselControls() {
    const currentIndex = getCurrentSlideIndex();
    const visibleCount = getVisibleSlideCount();
    const lastIndex = Math.max(0, slides.length - visibleCount);

    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex >= lastIndex;
    status.textContent =
      `Showing ${currentIndex + 1}-${Math.min(currentIndex + visibleCount, slides.length)} of ${slides.length} memories`;
  }

  function moveCarousel(direction) {
    const visibleCount = getVisibleSlideCount();
    const lastIndex = Math.max(0, slides.length - visibleCount);
    const nextIndex = Math.max(
      0,
      Math.min(lastIndex, getCurrentSlideIndex() + direction * visibleCount)
    );

    carouselTrack.scrollTo({
      left: slides[nextIndex].offsetLeft,
      behavior:"smooth"
    });
  }

  previousButton.addEventListener("click", () => moveCarousel(-1));
  nextButton.addEventListener("click", () => moveCarousel(1));
  carouselTrack.addEventListener("scroll", updateCarouselControls, { passive:true });
  carouselSection.addEventListener("mouseenter", () => {
    carouselPaused = true;
  });
  carouselSection.addEventListener("mouseleave", () => {
    carouselPaused = false;
  });
  carouselSection.addEventListener("focusin", () => {
    carouselPaused = true;
  });
  carouselSection.addEventListener("focusout", (event) => {
    if (!carouselSection.contains(event.relatedTarget)) {
      carouselPaused = false;
    }
  });
  window.addEventListener("resize", () => {
    const lastIndex = Math.max(0, slides.length - getVisibleSlideCount());
    const currentIndex = Math.min(getCurrentSlideIndex(), lastIndex);
    carouselTrack.scrollTo({
      left: slides[currentIndex].offsetLeft,
      behavior:"auto"
    });
    updateCarouselControls();
  });
  updateCarouselControls();

  if (!prefersReducedMotion) {
    window.setInterval(() => {
      if (carouselPaused) {
        return;
      }

      const lastIndex = Math.max(0, slides.length - getVisibleSlideCount());
      const currentIndex = getCurrentSlideIndex();
      const nextIndex = currentIndex >= lastIndex ? 0 : currentIndex + 1;
      carouselTrack.scrollTo({
        left: slides[nextIndex].offsetLeft,
        behavior:"smooth"
      });
    }, 4000);
  }
}