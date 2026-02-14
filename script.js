let clickCount = 0;
let heartSize = 80; // initial font-size in px

function clickHeart() {
  clickCount++;
  const heart = document.querySelector(".big-heart");
  const miniHeartsContainer = document.querySelector(".floating-mini-hearts");

  // grow the heart slightly
  heartSize += 50;
  heart.style.fontSize = heartSize + "px";

  // create mini hearts
  for (let i = 0; i < 5; i++) {
    const miniHeart = document.createElement("div");
    miniHeart.innerText = "❤️";
    miniHeart.style.position = "absolute";
    miniHeart.style.fontSize = (10 + Math.random() * 15) + "px";
    miniHeart.style.left = Math.random() * 100 + "%";
    miniHeart.style.top = "50%";
    miniHeart.style.opacity = 0.8;
    miniHeart.style.transform = "translateY(0)";
    miniHeart.style.transition = "transform 2s ease-out, opacity 2s ease-out";
    miniHeartsContainer.appendChild(miniHeart);

    setTimeout(() => {
      miniHeart.style.transform = "translateY(-300px) scale(1.2)";
      miniHeart.style.opacity = 0;
    }, 50*i);
  }

  // After 5 clicks, go to main screen
  if (clickCount >= 5) {
    setTimeout(() => {
      document.getElementById("unlock-screen").style.display = "none";
      document.getElementById("main-screen").style.display = "block";
    }, 500);
  }
}

/* ======= MAIN VALENTINE ======= */
function yesClicked() {
  document.getElementById("response").innerText =
    "love u baby";
}

function moveNo() {
  const btn = document.getElementById("noBtn");
  btn.innerText = "nope";
  btn.style.position = "absolute";
  btn.style.top = Math.random()*400 + "px";
  btn.style.left = Math.random()*400 + "px";
  btn.style.transform = "scale(0.8)";
}
