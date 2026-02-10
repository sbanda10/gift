const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const resultText = document.getElementById("resultText");
const page = document.querySelector(".page");

let noCount = 0;
const noResponses = [
  "nooo.",
  "nooo? try again.",
  "still no? the universe says nooo.",
  "nope. the only option left is yes.",
];

function showResult(message, mode) {
  resultText.textContent = message;
  result.hidden = false;
  page.classList.remove("mode-yes", "mode-no");
  if (mode) {
    page.classList.add(mode);
  }
}

function handleYes() {
  showResult(
    "Yes accepted. Weird stickers activated. Valentine status: locked in.",
    "mode-yes"
  );
  yesBtn.textContent = "Yes (obviously)";
  noBtn.textContent = "nooo";
  noBtn.classList.add("btn-nooo");
}

function handleNo() {
  noCount += 1;
  const message = noResponses[Math.min(noCount - 1, noResponses.length - 1)];
  showResult(`"${message}" Funniest stickers deployed.`, "mode-no");

  noBtn.textContent = "nooo";
  noBtn.style.transform = `translate(${Math.random() * 40 - 20}px, ${Math.random() * 20 - 10}px)`;
  yesBtn.style.transform = `scale(${1 + Math.min(noCount * 0.05, 0.25)})`;

  if (noCount >= 3) {
    setTimeout(handleYes, 800);
  }
}

yesBtn.addEventListener("click", handleYes);
noBtn.addEventListener("click", handleNo);
