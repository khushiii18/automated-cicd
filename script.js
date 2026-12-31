const deployBtn = document.getElementById("deployBtn");
const statusText = document.getElementById("status");

deployBtn.addEventListener("click", () => {
    statusText.textContent = "Deployment status: Application is running!";
    statusText.style.color = "#16a34a";
});
