const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", () => {
    surprise.classList.remove("hidden");
    surprise.innerHTML = "🎂 Happy Birthday Rafiza! 🎉<br>✨ Stay Happy & Keep Smiling ✨";
});