const coinCountEl = document.getElementById("coinCount");
const heartCountEl = document.getElementById("heartCount");
const copyCountEl = document.getElementById("copyCount");
const callHistoryEl = document.querySelector(
  ".bg-white.rounded-2xl.shadow-md.p-6"
);

function addCallHistory(serviceName, serviceNumber) {
  const entry = document.createElement("div");
  entry.classList.add(
    "flex",
    "justify-between",
    "items-center",
    "mb-2",
    "border-b",
    "pb-1",
    "text-gray-700"
  );
  const now = new Date();
  const timeStr = now.toLocaleTimeString();

  entry.innerHTML = `
    <span>${serviceName}</span>
    <span>${serviceNumber} | ${timeStr}</span>
  `;
  const clearButton = callHistoryEl.querySelector("button");
  callHistoryEl.insertBefore(entry, clearButton.parentElement.nextSibling);
}
function handleCallClick(event) {
  const card = event.target.closest(".bg-white.rounded-2xl.shadow-md.p-5");
  if (!card) return;

  const serviceName = card.querySelector("h3").innerText;
  const serviceNumber = card.querySelector("p.text-2xl").innerText;

  let coins = parseInt(coinCountEl.innerText);

  if (coins < 20) {
    alert("Not enough coins to make a call!");
    return;
  }
  coins -= 20;
  coinCountEl.innerText = coins;
  alert(`Calling ${serviceName} at ${serviceNumber}...`);
  addCallHistory(serviceName, serviceNumber);
}
function handleCopyClick(event) {
  const card = event.target.closest(".bg-white.rounded-2xl.shadow-md.p-5");
  if (!card) return;

  const serviceNumber = card.querySelector("p.text-2xl").innerText;
  navigator.clipboard
    .writeText(serviceNumber)
    .then(() => {
      alert(`Number ${serviceNumber} copied to clipboard!`);
      let copyCount = parseInt(copyCountEl.innerText);
      copyCount++;
      copyCountEl.innerText = copyCount;
    })
    .catch((err) => {
      alert("Failed to copy number");
    });
}
function handleHeartClick(event) {
  let heartCount = parseInt(heartCountEl.innerText);
  heartCount++;
  heartCountEl.innerText = heartCount;
}
const callButtons = document.querySelectorAll(".fa-phone");
callButtons.forEach((btn) => {
  btn.closest("button").addEventListener("click", handleCallClick);
});
const copyButtons = document.querySelectorAll(".fa-copy");
copyButtons.forEach((btn) => {
  btn.closest("button").addEventListener("click", handleCopyClick);
});

const heartButtons = document.querySelectorAll(".fa-heart");
heartButtons.forEach((btn) => {
  btn.closest("button").addEventListener("click", handleHeartClick);
});
const clearBtn = callHistoryEl.querySelector("button");
clearBtn.addEventListener("click", () => {
  const entries = callHistoryEl.querySelectorAll("div");
  entries.forEach((entry) => {
    if (!entry.querySelector("h3") && !entry.contains(clearBtn)) {
      entry.remove();
    }
  });
});
