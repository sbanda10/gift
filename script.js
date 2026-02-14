const robotCard = document.getElementById("robotCard");
const stage = document.querySelector(".stage");
const robotCheck = document.getElementById("robotCheck");
const captchaScreen = document.getElementById("captchaScreen");
const captchaGrid = document.getElementById("captchaGrid");
const verifyBtn = document.getElementById("verifyBtn");
const result = document.getElementById("result");
const gawkBtn = document.getElementById("gawkBtn");
const noBtnFinal = document.getElementById("noBtnFinal");
const spicyBubble = document.getElementById("spicyBubble");
const gawkyBubble1 = document.getElementById("gawkyBubble1");
const gawkyBubble2 = document.getElementById("gawkyBubble2");
const gawkyBubble3 = document.getElementById("gawkyBubble3");
const fifaBubble = document.getElementById("fifaBubble");

const stickerFiles = [
  "26266f5d-9bf4-4fd1-8581-ac987c672a63.webp",
  "a1dddbf9-af33-4d70-895e-a5699314dd7e.webp",
  "cutooooo.webp",
  "ugly.webp",
  "ugly2.webp",
  "weird2.webp",
  "weird3.webp",
];

function buildCaptchaTiles() {
  const tilesNeeded = 9;
  const files = [...stickerFiles];
  for (let i = files.length; i < tilesNeeded; i += 1) {
    files.push(stickerFiles[i % stickerFiles.length]);
  }

  captchaGrid.innerHTML = files
    .slice(0, tilesNeeded)
    .map(
      (file, idx) =>
        `<button class="tile" data-index="${idx}"><img src="assets/stickers/${file}" alt="sticker ${idx + 1}" /></button>`
    )
    .join("");
}

buildCaptchaTiles();

robotCheck.addEventListener("change", () => {
  if (!robotCheck.checked) {
    return;
  }
  robotCard.hidden = true;
  captchaScreen.hidden = false;
});

captchaGrid.addEventListener("click", (event) => {
  const tile = event.target.closest(".tile");
  if (!tile) {
    return;
  }
  tile.classList.toggle("selected");
});

verifyBtn.addEventListener("click", () => {
  captchaScreen.hidden = true;
  result.hidden = false;
  stage.classList.add("show-result");
});

function showSpicyBubble() {
  spicyBubble.hidden = false;
  spicyBubble.classList.remove("show");
  // Restart animation so repeat clicks still pop.
  void spicyBubble.offsetWidth;
  spicyBubble.classList.add("show");

  [gawkyBubble1, gawkyBubble2, gawkyBubble3, fifaBubble].forEach((bubble) => {
    bubble.hidden = false;
    bubble.classList.remove("show");
    void bubble.offsetWidth;
    bubble.classList.add("show");
  });
}

gawkBtn.addEventListener("click", () => {
  showSpicyBubble();
});

noBtnFinal.addEventListener("click", () => {
  noBtnFinal.textContent = "gawk gawk gawk";
  showSpicyBubble();
});
