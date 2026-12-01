const passportCard = document.getElementById("passportCard");
const simulateScanBtn = document.getElementById("simulateScanBtn");
const scanStatus = document.getElementById("scanStatus");

function triggerNfcScan() {
  passportCard.classList.add("scanned");
  const randomToken = Math.random().toString(36).substring(2, 10);
  scanStatus.style.color = "#ec3750";
  scanStatus.textContent = `✅ NFC Read: https://hackclub.com{randomToken}`;

  setTimeout(() => {
    passportCard.classList.remove("scanned");
  }, 1500);
}

passportCard.addEventListener("click", triggerNfcScan);
simulateScanBtn.addEventListener("click", triggerNfcScan);
