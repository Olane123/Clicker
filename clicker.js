const clickButton = document.getElementById("game-button");
const clicksText = document.getElementById("clicks-text");


let clicksValue = 0;
clickButton.addEventListener("click", (e) => {
    e.preventDefault()
    clicksValue += 1;
    clicksText.textContent = "Clicks: " + clicksValue;
})