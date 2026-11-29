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

  for (let i = 0; i < 90; i++) {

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