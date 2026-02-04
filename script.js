let step = 0;

const img = document.getElementById("mainImage");
const sub = document.getElementById("subtext");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("click", noClicked);
yesBtn.addEventListener("click", yesClicked);

function noClicked() {
  noBtn.disabled = true;
  setTimeout(() => noBtn.disabled = false, 300);

  if (navigator.vibrate) navigator.vibrate(20);

  step++;

  if (step === 1) {
    img.src = "https://media.tenor.com/YVf9K4Ckz-0AAAAC/sponge-bob-patrick-crying.gif";
    sub.innerText = "Think Again!";
    noBtn.classList.add("shrink-1");
  }

  else if (step === 2) {
    img.src = "https://media.tenor.com/3XjRk6Z9WQAAAAAC/dudu-dragging-bubu.gif";
    sub.innerText = "Are you sure?";
    noBtn.classList.remove("shrink-1");
    noBtn.classList.add("shrink-2");
  }

  else if (step === 3) {
    img.src = "https://media.tenor.com/_R9W0jM8KqAAAAAC/kiss.gif";
    sub.innerText = "See this!";
    noBtn.classList.remove("shrink-2");
    noBtn.classList.add("shrink-3");
  }

  else if (step === 4) {
    noBtn.classList.add("hidden");
    yesBtn.classList.add("enlarge");
  }
}

function yesClicked() {
  const card = document.querySelector(".card");
  card.classList.add("success");

  card.innerHTML = `
    <img src="https://media.tenor.com/5y2R8z7ZK3EAAAAC/bear-kiss-love.gif" />
    <h2>Yaaayyy! 💖</h2>
    <p>Can’t wait to make this Valentine’s Day special with you!</p>
  `;
}
