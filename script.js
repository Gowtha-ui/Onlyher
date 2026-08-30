const tapButton = document.getElementById("tapButton");

if (tapButton) {
    tapButton.addEventListener("click", openThanksPage);
}

function openThanksPage() {
    document.body.innerHTML = `
        <div class="thanks-page">

            <h1>THANKS FOR BEING</h1>

            <p>
                Thank you for being a part of my memories.
            </p>

            <button class="back-button" id="backButton">
                GO BACK
            </button>

        </div>
    `;

    const backButton = document.getElementById("backButton");
    if (backButton) {
        backButton.addEventListener("click", goBack);
    }
}

function goBack() {
    window.location.reload();
}