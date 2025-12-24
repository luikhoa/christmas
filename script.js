document.addEventListener("DOMContentLoaded", () => {
    const noBtn = document.getElementById("noBtn");
    const container = document.querySelector(".buttons");
    const music = document.getElementById("bgMusic");

    const texts = [
        "ko t ko đi vs m",
        "m là chó ăn cứt",
        "đéo",
        "vồ duyến",
        "sao t p đi vs m"
    ];

    let index = 1;
    let musicPlayed = false;

    function moveButton(e) {
        e.preventDefault();

        if (!musicPlayed) {
            music.play().catch(() => {});
            musicPlayed = true;
        }

        noBtn.textContent = texts[index];
        index = (index + 1) % texts.length;

        const maxX = container.clientWidth - noBtn.offsetWidth;
        const maxY = container.clientHeight - noBtn.offsetHeight;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    }

    noBtn.addEventListener("click", moveButton);
    noBtn.addEventListener("touchstart", moveButton);
});

function handleIkkkClick() {
    document.querySelector(".container").innerHTML = `
        <h1>Yeeeee, tối nay bé i làm về rùi mình nói chuyện tâm chự, rùi mình lựa quàaaa, sau đó là mình coi phim chung nháaaaa</h1>
        <div class="gif_container">
            <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHVrNXhzZ28xYTNseGtqdjJnZmpiNzR3NXBxNzR6anQ2d2t5YmhsMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xR5cPyPoL5HVXSphqA/giphy.gif">
        </div>
        <p>anh yêu em lắm, em bé nhỏ của anh.</p>
    `;
}
