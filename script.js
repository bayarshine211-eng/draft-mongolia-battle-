
function selectBattle(category) {
    alert("You selected: " + category);

    localStorage.setItem("selectedBattle", category);

    const choice = confirm(
        category + " эхлүүлэх үү?"
    );

    if (choice) {
        startDraft(category);
    }
}

function startDraft(category) {
    const roomCode = Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();

    alert(
        "DRAFT MONGOLIA\n\n" +
        "Battle: " + category +
        "\nRoom Code: " + roomCode +
        "\n\nDraft room created!"
    );

    localStorage.setItem("roomCode", roomCode);
}

document.addEventListener("DOMContentLoaded", function() {

    console.log("DRAFT MONGOLIA is ready!");

    const startButton = document.querySelector(".start-btn");

    if (startButton) {
        startButton.addEventListener("click", function() {
            alert("Choose your battle below!");
        });
    }

});
