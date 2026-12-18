const emailLink = document.querySelector(".email");
const copyButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    copyStatus.textContent = "Email көшірілді.";
  } catch {
    copyStatus.textContent = "Мекенжайды белгілеп, қолмен көшіріңіз.";
  }
});
